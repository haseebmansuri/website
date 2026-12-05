import * as THREE from "three";

function rng(seed) {
  let t = seed >>> 0;
  return () => {
    t |= 0;
    t = (t + 0x6d2b79f5) | 0;
    let n = Math.imul(t ^ (t >>> 15), 1 | t);
    n = (n + Math.imul(n ^ (n >>> 7), 61 | n)) ^ n;
    return ((n ^ (n >>> 14)) >>> 0) / 4294967296;
  };
}

function toTexture(canvas) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

// White broken-tile mosaic with two black wavy stripes, like the Gufa's real domes.
export function domeTexture(seed = 5) {
  const S = 1024;
  const cell = 34;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = S;
  const ctx = canvas.getContext("2d");
  const rand = rng(seed);

  ctx.fillStyle = "#e9ece8";
  ctx.fillRect(0, 0, S, S);

  const n = Math.ceil(S / cell) + 2;
  const pts = [];
  for (let y = 0; y <= n; y++) {
    pts[y] = [];
    for (let x = 0; x <= n; x++) {
      pts[y][x] = [(x - 0.5) * cell + (rand() - 0.5) * cell * 0.8, (y - 0.5) * cell + (rand() - 0.5) * cell * 0.8];
    }
  }
  ctx.lineJoin = "round";
  ctx.lineWidth = 1.3;
  ctx.strokeStyle = "#c2c8c2";
  const tri = (a, b, c) => {
    ctx.fillStyle = `hsl(${40 + rand() * 20} ${4 + rand() * 8}% ${84 + rand() * 13}%)`;
    ctx.beginPath();
    ctx.moveTo(a[0], a[1]);
    ctx.lineTo(b[0], b[1]);
    ctx.lineTo(c[0], c[1]);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  };
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const tl = pts[y][x], tr = pts[y][x + 1], bl = pts[y + 1][x], br = pts[y + 1][x + 1];
      if (rand() > 0.5) { tri(tl, tr, br); tri(tl, br, bl); } else { tri(tl, tr, bl); tri(tr, br, bl); }
    }
  }

  ctx.strokeStyle = "#1a1d1b";
  ctx.lineCap = "round";
  ctx.lineWidth = 74;
  [0.3, 0.68].forEach((k, i) => {
    ctx.beginPath();
    for (let x = -20; x <= S + 20; x += 8) {
      const y = S * k + Math.sin(x / 95 + i * 2.4) * 62;
      if (x === -20) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  });

  return toTexture(canvas);
}

// Green cane with a darker joint at the bottom of each repeat.
export function bambooTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  const g = ctx.createLinearGradient(0, 0, 64, 0);
  g.addColorStop(0, "#3f7a3f");
  g.addColorStop(0.45, "#94c97c");
  g.addColorStop(1, "#3b6f3b");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 256);
  ctx.fillStyle = "#274d29";
  ctx.fillRect(0, 238, 64, 18);
  ctx.fillStyle = "rgba(255,255,255,0.22)";
  ctx.fillRect(0, 232, 64, 4);
  const tex = toTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 5);
  return tex;
}

// Soft round glow for fireflies and the lantern.
export function glowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext("2d");
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.25, "rgba(255,255,255,0.55)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  return toTexture(canvas);
}

// Rough concrete painted with big colour patches and black line drawings, like the Gufa's walls.
export function paintedTexture(seed = 3) {
  const W = 1024;
  const H = 512;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  const rand = rng(seed);

  ctx.fillStyle = "#8b857a";
  ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 6000; i++) {
    ctx.fillStyle = rand() > 0.5 ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.06)";
    ctx.fillRect(rand() * W, rand() * H, 2 + rand() * 3, 2 + rand() * 3);
  }

  const colors = ["#e0a232", "#b53a2c", "#2f62ad", "#2f8a4c", "#d9d2c0"];
  for (let i = 0; i < 16; i++) {
    ctx.save();
    ctx.translate(rand() * W, rand() * H);
    ctx.rotate(rand() * Math.PI);
    ctx.globalAlpha = 0.88;
    ctx.fillStyle = colors[Math.floor(rand() * colors.length)];
    ctx.beginPath();
    ctx.ellipse(0, 0, 60 + rand() * 130, 30 + rand() * 70, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  ctx.globalAlpha = 1;
  ctx.strokeStyle = "#15130f";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  for (let i = 0; i < 24; i++) {
    const x = rand() * W;
    const y = rand() * H;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + rand() * 220 - 110, y + rand() * 160 - 80, x + rand() * 220 - 110, y + rand() * 160 - 80, x + rand() * 240 - 120, y + rand() * 200 - 100);
    ctx.stroke();
  }

  const tex = toTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

// Red-brown brick laid in running bond. Tile it across the floor.
export function brickTexture() {
  const S = 512;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = S;
  const ctx = canvas.getContext("2d");
  const rand = rng(17);
  ctx.fillStyle = "#a99a88";
  ctx.fillRect(0, 0, S, S);
  const bw = 64;
  const bh = 32;
  for (let row = 0; row < S / bh; row++) {
    const off = row % 2 ? bw / 2 : 0;
    for (let x = -bw; x < S + bw; x += bw) {
      ctx.fillStyle = `hsl(${9 + rand() * 9} ${34 + rand() * 12}% ${40 + rand() * 12}%)`;
      ctx.fillRect(x + off + 2, row * bh + 2, bw - 4, bh - 4);
    }
  }
  for (let i = 0; i < 2500; i++) {
    ctx.fillStyle = rand() > 0.5 ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.07)";
    ctx.fillRect(rand() * S, rand() * S, 2, 2);
  }
  const tex = toTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

// Smooth off-white plaster with two dark grey wavy bands, like the Gufa's rooftop domes.
export function plasterTexture(seed = 4) {
  const W = 1024;
  const H = 512;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  const rand = rng(seed);
  ctx.fillStyle = "#f0efe9";
  ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 7000; i++) {
    ctx.fillStyle = rand() > 0.5 ? "rgba(255,255,255,0.35)" : "rgba(120,115,105,0.08)";
    ctx.fillRect(rand() * W, rand() * H, 2 + rand() * 4, 2 + rand() * 4);
  }
  ctx.strokeStyle = "#6a6965";
  ctx.lineCap = "round";
  ctx.lineWidth = 70;
  [0.3, 0.72].forEach((k, i) => {
    ctx.beginPath();
    for (let x = -20; x <= W + 20; x += 8) {
      const y = H * k + Math.sin(x / 80 + i * 2.1) * 46;
      if (x === -20) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  });
  return toTexture(canvas);
}

// Wooden slats. tone shifts the colour (0 dark chair wood, 1 lighter tabletop).
export function woodTexture(tone = 0, seed = 2) {
  const S = 256;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = S;
  const ctx = canvas.getContext("2d");
  const rand = rng(seed);
  const slats = 6;
  for (let i = 0; i < slats; i++) {
    const y = (i * S) / slats;
    ctx.fillStyle = `hsl(${24 + rand() * 6} ${48 + rand() * 10}% ${(tone ? 34 : 27) + rand() * 7}%)`;
    ctx.fillRect(0, y, S, S / slats);
    for (let g = 0; g < 7; g++) {
      ctx.strokeStyle = "rgba(0,0,0,0.12)";
      ctx.lineWidth = 1;
      const gy = y + rand() * (S / slats);
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(S, gy + (rand() - 0.5) * 3);
      ctx.stroke();
    }
    ctx.fillStyle = "rgba(0,0,0,0.45)";
    ctx.fillRect(0, y, S, 2);
  }
  const tex = toTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

export { rng };

export function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}
