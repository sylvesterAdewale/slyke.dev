/**
 * Footer heat map. The canvas sits under the wordmark; the wordmark block is painted
 * in --bg with `mix-blend-mode: darken`, so the canvas only shows through the white
 * letters. At rest the letters show BASE (≈30% white). Moving the pointer heats up
 * 14px cells in the accent palette, which then cool back down.
 */
import { mix, reducedMotion } from './pixels';

const CELL = 14;
const REACH = 110;
// Resting tone of the letters comes from --heat-base (≈30% ink), so it follows the theme.
const base = (el: HTMLElement) => getComputedStyle(el).getPropertyValue('--heat-base').trim() || 'rgb(89,89,89)';

export function initFootHeat(host: HTMLElement, canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  let w = 0, h = 0, cols = 0, rows = 0, running = false;
  let heat = new Float32Array(), seed = new Float32Array();
  const ptr = { x: 0, y: 0, on: false };
  let BASE = base(host);
  addEventListener('themechange', () => { BASE = base(host); paint(); });

  const paint = () => {
    ctx.fillStyle = BASE;
    ctx.fillRect(0, 0, w, h);
    let hot = false;
    for (let r = 0; r < rows; r++) {
      const [R, G, B] = mix(r / rows);
      for (let c = 0; c < cols; c++) {
        const v = heat[r * cols + c];
        if (v <= 0.02) continue;
        hot = true;
        const a = Math.min(1, v * 1.6), s = 13.9 * (0.5 + 0.5 * a), o = (CELL - s) / 2;
        ctx.fillStyle = `rgba(${R},${G},${B},${a})`;
        ctx.fillRect(c * CELL + o, r * CELL + o, s, s);
      }
    }
    return hot;
  };

  const tick = () => {
    if (ptr.on) {
      const c0 = Math.max(0, Math.floor((ptr.x - REACH) / CELL)), c1 = Math.min(cols - 1, Math.ceil((ptr.x + REACH) / CELL));
      const r0 = Math.max(0, Math.floor((ptr.y - REACH) / CELL)), r1 = Math.min(rows - 1, Math.ceil((ptr.y + REACH) / CELL));
      for (let r = r0; r <= r1; r++)
        for (let c = c0; c <= c1; c++) {
          const i = r * cols + c;
          const f = 1 - Math.hypot(ptr.x - (c * CELL + 7), ptr.y - (r * CELL + 7)) / (REACH * (0.55 + 0.45 * seed[i]));
          if (f > 0) heat[i] = Math.min(1, heat[i] + f * 0.22);
        }
    }
    for (let i = 0; i < heat.length; i++) if (heat[i] > 0) heat[i] = Math.max(0, heat[i] - (0.012 + seed[i] * 0.02));
    if (paint() || ptr.on) requestAnimationFrame(tick);
    else running = false;
  };
  const go = () => { if (!running) { running = true; requestAnimationFrame(tick); } };

  new ResizeObserver(() => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = host.clientWidth; h = host.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.ceil(w / CELL); rows = Math.ceil(h / CELL);
    heat = new Float32Array(cols * rows);
    seed = Float32Array.from({ length: cols * rows }, () => Math.random());
    paint();
  }).observe(host);

  if (reducedMotion()) return;
  host.addEventListener('pointermove', (e) => {
    const b = host.getBoundingClientRect();
    ptr.x = e.clientX - b.left; ptr.y = e.clientY - b.top; ptr.on = true; go();
  }, { passive: true });
  host.addEventListener('pointerleave', () => { ptr.on = false; go(); });
}
