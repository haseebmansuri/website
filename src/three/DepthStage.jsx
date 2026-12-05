import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

// Real photos with real depth. Each photo has a depth map (near = bright). A fragment shader moves
// each pixel by how near it is, so pushing the camera in makes near things sweep past while far
// things barely move. That parallax is what makes a flat photo feel like a place you walk through.
//
// getState(time, dt) is called every frame and returns what to show:
//   a, b       scene indices (b is mixed in by `mix`, for dissolves)
//   kA, kB     dolly amount for each (0 = the photo as it is, 1 = pushed far in)
//   focA, focB the photo point (0..1) the camera pushes toward
//   sit        0..1, extra push toward sitFoc (used when you sit at a table)
//   shift      [x, y] small sideways camera offset (mouse and sway)

const VERT = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

const FRAG = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uPhotoA; uniform sampler2D uDepthA;
uniform sampler2D uPhotoB; uniform sampler2D uDepthB;
uniform vec2 uImgA; uniform vec2 uImgB;
uniform float uAspect;
uniform float uKA; uniform float uKB; uniform float uMix; uniform float uSit;
uniform vec2 uFocA; uniform vec2 uFocB; uniform vec2 uSitFoc; uniform vec2 uShift;
uniform float uTime; uniform float uAlign;

vec2 cover(vec2 uv, vec2 img) {
  float ir = img.x / img.y;
  vec2 s = uAspect > ir ? vec2(1.0, ir / uAspect) : vec2(uAspect / ir, 1.0);
  vec2 q = (uv - 0.5) * s + 0.5;
  q.y -= uAlign * (1.0 - s.y) * 0.5;
  return q;
}

// Depth, lightly blurred. A sharp depth map has hard cliffs where a chair meets the table behind it;
// when the camera pushes in, those cliffs tear. Softening them keeps the near things in one piece.
float dep(sampler2D depth, vec2 p, float r) {
  p = clamp(p, 0.0, 1.0);
  float d = texture2D(depth, p).r * 2.0;
  d += texture2D(depth, clamp(p + vec2(r, 0.0), 0.0, 1.0)).r;
  d += texture2D(depth, clamp(p - vec2(r, 0.0), 0.0, 1.0)).r;
  d += texture2D(depth, clamp(p + vec2(0.0, r), 0.0, 1.0)).r;
  d += texture2D(depth, clamp(p - vec2(0.0, r), 0.0, 1.0)).r;
  return d / 6.0;
}

vec3 shot(sampler2D photo, sampler2D depth, vec2 img, float k, vec2 foc, float sit) {
  vec2 q = cover(vUv, img);
  vec2 F = mix(foc, uSitFoc, sit);
  // sitting pushes in gently: a big push on near chairs would stretch them
  float kk = k + sit * 0.5;
  // as the push grows, flatten the near/far difference so nothing is dragged too far
  float spread = mix(0.95, 0.6, clamp(kk / 1.2, 0.0, 1.0));
  // while seated, move almost like one flat plane (a smooth push toward the table) and blur the depth more
  spread *= 1.0 - 0.72 * sit;
  float rad = mix(0.0045, 0.014, sit);
  vec2 p = q;
  float d = dep(depth, p, rad);
  for (int i = 0; i < 5; i++) {
    float z = 1.0 + kk * (0.25 + spread * d);
    p = F + (q - F) / z + uShift * (d - 0.45);
    d = dep(depth, p, rad);
  }
  vec3 c = texture2D(photo, clamp(p, 0.0, 1.0)).rgb;
  // a little haze on far things helps the sense of distance
  c = mix(c, c * 0.92 + vec3(0.05, 0.045, 0.035), (1.0 - d) * 0.25);
  return c;
}

void main() {
  vec3 col = shot(uPhotoA, uDepthA, uImgA, uKA, uFocA, uSit);
  if (uMix > 0.001) {
    col = mix(col, shot(uPhotoB, uDepthB, uImgB, uKB, uFocB, 0.0), uMix);
  }
  // grade: a little more contrast and colour, warm light, soft vignette
  col = (col - 0.5) * 1.1 + 0.5;
  float lum = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(vec3(lum), col, 1.14);
  float vig = smoothstep(1.25, 0.35, length(vUv - 0.5));
  col *= mix(0.78, 1.0, vig);
  col *= vec3(1.05, 1.0, 0.93);
  col *= 0.985 + 0.015 * sin(uTime * 1.3);
  gl_FragColor = vec4(col, 1.0);
}
`;

function Stage({ scenes, getState }) {
  const { size } = useThree();
  const sizes = useRef(scenes.map(() => [3, 2]));
  const textures = useMemo(
    () =>
      scenes.map((s, i) => {
        const loader = new THREE.TextureLoader();
        const photo = loader.load(s.photo, (t) => {
          sizes.current[i] = [t.image.width, t.image.height];
        });
        const depth = loader.load(s.depth);
        [photo, depth].forEach((t) => {
          t.minFilter = THREE.LinearFilter;
          t.magFilter = THREE.LinearFilter;
          t.generateMipmaps = false;
          t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
        });
        return { photo, depth };
      }),
    [scenes]
  );

  const uniforms = useMemo(
    () => ({
      uPhotoA: { value: textures[0].photo },
      uDepthA: { value: textures[0].depth },
      uPhotoB: { value: textures[0].photo },
      uDepthB: { value: textures[0].depth },
      uImgA: { value: new THREE.Vector2(3, 2) },
      uImgB: { value: new THREE.Vector2(3, 2) },
      uAspect: { value: 1.6 },
      uKA: { value: 0 },
      uKB: { value: 0 },
      uMix: { value: 0 },
      uSit: { value: 0 },
      uFocA: { value: new THREE.Vector2(0.5, 0.5) },
      uFocB: { value: new THREE.Vector2(0.5, 0.5) },
      uSitFoc: { value: new THREE.Vector2(0.5, 0.5) },
      uShift: { value: new THREE.Vector2(0, 0) },
      uTime: { value: 0 },
      uAlign: { value: 0 },
    }),
    [textures]
  );

  useEffect(() => {
    uniforms.uAspect.value = size.width / size.height;
  }, [size, uniforms]);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const s = getState(t, dt);
    const a = scenes[s.a];
    const b = scenes[s.b ?? s.a];
    void a;
    void b;
    uniforms.uPhotoA.value = textures[s.a].photo;
    uniforms.uDepthA.value = textures[s.a].depth;
    uniforms.uImgA.value.set(...sizes.current[s.a]);
    const bi = s.b ?? s.a;
    uniforms.uPhotoB.value = textures[bi].photo;
    uniforms.uDepthB.value = textures[bi].depth;
    uniforms.uImgB.value.set(...sizes.current[bi]);
    uniforms.uKA.value = s.kA;
    uniforms.uKB.value = s.kB ?? 0;
    uniforms.uMix.value = s.mix ?? 0;
    uniforms.uSit.value = s.sit ?? 0;
    uniforms.uFocA.value.set(...s.focA);
    uniforms.uFocB.value.set(...(s.focB ?? s.focA));
    uniforms.uSitFoc.value.set(...(s.sitFoc ?? s.focA));
    uniforms.uShift.value.set(...(s.shift ?? [0, 0]));
    uniforms.uTime.value = t;
    uniforms.uAlign.value = s.align ?? 0;
  });

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial vertexShader={VERT} fragmentShader={FRAG} uniforms={uniforms} depthTest={false} depthWrite={false} />
    </mesh>
  );
}

export default function DepthStage({ scenes, getState, active = true }) {
  const stateRef = useRef(getState);
  stateRef.current = getState;
  return (
    <Canvas
      className="scene3d"
      dpr={[1, 1.6]}
      gl={{ antialias: false, powerPreference: "high-performance" }}
      frameloop={active ? "always" : "never"}
      flat
    >
      <Stage scenes={scenes} getState={(t, dt) => stateRef.current(t, dt)} />
    </Canvas>
  );
}
