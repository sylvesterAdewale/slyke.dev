/**
 * Ambient pixel fields for cards / CTA. <canvas data-pixels="rise|bars|wave|stack">
 * Builds up once when scrolled into view, then edge cells shimmer softly.
 */
import { fit, profile, reducedMotion, rgb } from './pixels';

const CELL = 14;
const SIZE = 12.6; // 1.4px gutters between cells, matching the hero grid
type Shape = (c: number, r: number, up: number, s: number) => boolean;

function shape(mode: string, cols: number, rows: number): Shape {
  if (mode === 'bars') {
    const n = 7, bw = Math.max(1, Math.floor(cols / n));
    const hs = Array.from({ length: n }, (_, i) => 0.2 + (i / (n - 1)) * 0.62 + (Math.random() - 0.5) * 0.12);
    return (c, _r, up, s) => { const b = Math.floor(c / bw); return b < n && c % bw !== bw - 1 && up < hs[b] - s * 0.03; };
  }
  if (mode === 'wave') {
    const ph = Math.random() * 6.28;
    return (c, _r, up, s) => { const x = c / cols; return up < 0.48 + 0.2 * Math.sin(x * 6.28 + ph) + 0.08 * Math.sin(x * 15.7 + ph * 2) - s * 0.04; };
  }
  if (mode === 'stack') {
    const blocks: number[][] = [];
    let y = rows;
    while (y > rows * 0.22) {
      const bh = 2 + Math.floor(Math.random() * 4), bw = Math.max(3, Math.floor(cols * (0.35 + Math.random() * 0.6)));
      blocks.push([Math.floor(Math.random() * (cols - bw + 1)), y - bh, bw, bh]);
      y -= bh;
    }
    return (c, r, _up, s) => blocks.some(([bx, by, bw, bh]) => c >= bx && c < bx + bw && r >= by && r < by + bh) ? s > 0.04 : s > 0.985;
  }
  const sky = profile(cols, 0.5, 0.42);
  return (c, _r, up, s) => up <= sky[c] - s * 0.18;
}

export function initPixelField(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const mode = canvas.dataset.pixels || 'rise';
  const still = reducedMotion();
  let w = 0, h = 0, cols = 0, rows = 0, on: Uint8Array | null = null, edges: number[] = [];
  let seed = new Float32Array(), tw = new Float32Array(), start = 0, raf = 0, visible = false, lastTw = 0, lastFrame = 0;
  let test: Shape = () => false;

  const build = () => {
    ({ w, h } = fit(canvas, ctx));
    cols = Math.ceil(w / CELL); rows = Math.ceil(h / CELL);
    seed = Float32Array.from({ length: cols * rows }, () => Math.random());
    tw = new Float32Array(cols * rows).fill(-1e9);
    test = shape(mode, cols, rows);
    on = new Uint8Array(cols * rows);
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) on[r * cols + c] = +test(c, r, (rows - 1 - r) / rows, seed[r * cols + c]);
    edges = [];
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const i = r * cols + c;
      if (on[i] ? r === 0 || !on[i - cols] : r < rows - 1 && on[i + cols]) edges.push(i);
    }
    start = still ? -1e9 : performance.now();
  };

  const draw = (t: number) => {
    const grow = Math.min(1.3, (t - start) / 1000 / 1.3);
    const done = grow >= 1;
    if (done && !still && edges.length && t - lastTw > 160) {
      lastTw = t;
      for (let k = 0; k < Math.max(1, edges.length * 0.03); k++) tw[edges[(Math.random() * edges.length) | 0]] = t;
    }
    ctx.clearRect(0, 0, w, h);
    for (let r = 0; r < rows; r++) {
      const up = (rows - 1 - r) / rows;
      const row = rgb(r / rows * 0.9 - 0.12);
      ctx.fillStyle = row;
      for (let c = 0; c < cols; c++) {
        const i = r * cols + c;
        if (done) {
          const p = (t - tw[i]) / 1300, pulse = p >= 0 && p < 1 ? Math.sin(p * Math.PI) : 0;
          const a = on![i] ? 1 - pulse : pulse;
          if (a < 0.02) continue;
          ctx.globalAlpha = a; ctx.fillRect(c * CELL + 0.7, r * CELL + 0.7, SIZE, SIZE);
          continue;
        }
        const lv = up + seed[i] * 0.25;
        if (!on![i] || lv > grow) continue;
        const a = Math.min(1, (grow - lv) / 0.12), s = SIZE * (0.4 + 0.6 * a), o = (CELL - s) / 2;
        ctx.globalAlpha = a; ctx.fillRect(c * CELL + o, r * CELL + o, s, s);
      }
    }
    ctx.globalAlpha = 1;
    return done;
  };

  const loop = (t: number) => {
    raf = 0;
    if (t - lastFrame >= 33) { lastFrame = t; const done = draw(t); if (still && done) return; }
    if (visible) raf = requestAnimationFrame(loop);
  };

  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !on) build();
    visible = e.isIntersecting;
    if (visible && !raf) raf = requestAnimationFrame(loop);
  }, { threshold: 0.25 });
  io.observe(canvas);
  new ResizeObserver(() => { if (on && canvas.clientWidth !== w) { build(); start = -1e9; } }).observe(canvas);
}
