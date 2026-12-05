import { useEffect, useRef } from "react";

// [hue, saturation, lightness] swatches for the tiled-dome look.
const PALETTE = [
  [172, 45, 33],
  [38, 66, 56],
  [12, 52, 46],
  [226, 40, 34],
  [118, 28, 62],
  [46, 38, 84],
];

// Small seeded random generator so each mosaic is stable between renders.
function seeded(seed) {
  let t = seed >>> 0;
  return () => {
    t |= 0;
    t = (t + 0x6d2b79f5) | 0;
    let n = Math.imul(t ^ (t >>> 15), 1 | t);
    n = (n + Math.imul(n ^ (n >>> 7), 61 | n)) ^ n;
    return ((n ^ (n >>> 14)) >>> 0) / 4294967296;
  };
}

function draw(canvas, width, height, seed, cell) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const rand = seeded(seed);

  const cols = Math.ceil(width / cell) + 2;
  const rows = Math.ceil(height / cell) + 2;
  const points = [];
  for (let y = 0; y <= rows; y++) {
    points[y] = [];
    for (let x = 0; x <= cols; x++) {
      points[y][x] = [
        (x - 0.5) * cell + (rand() - 0.5) * cell * 0.7,
        (y - 0.5) * cell + (rand() - 0.5) * cell * 0.7,
      ];
    }
  }

  ctx.fillStyle = "#0c1410";
  ctx.fillRect(0, 0, width, height);
  ctx.lineJoin = "round";
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = "#0a110d";

  const triangle = (a, b, c) => {
    const [h, s, l] = PALETTE[Math.floor(rand() * PALETTE.length)];
    ctx.fillStyle = `hsl(${h + (rand() - 0.5) * 10} ${s}% ${l + (rand() - 0.5) * 12}%)`;
    ctx.beginPath();
    ctx.moveTo(a[0], a[1]);
    ctx.lineTo(b[0], b[1]);
    ctx.lineTo(c[0], c[1]);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  };

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const tl = points[y][x];
      const tr = points[y][x + 1];
      const bl = points[y + 1][x];
      const br = points[y + 1][x + 1];
      if (rand() > 0.5) {
        triangle(tl, tr, br);
        triangle(tl, br, bl);
      } else {
        triangle(tl, tr, bl);
        triangle(tr, br, bl);
      }
    }
  }
}

// Fills its parent and redraws when the parent resizes.
export default function Mosaic({ seed = 7, cell = 44, className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    let frame = 0;
    const render = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const { width, height } = parent.getBoundingClientRect();
        if (width > 0 && height > 0) draw(canvas, width, height, seed, cell);
      });
    };
    render();
    const observer = new ResizeObserver(render);
    observer.observe(parent);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [seed, cell]);

  return <canvas ref={ref} className={`mosaic ${className}`} aria-hidden="true" />;
}
