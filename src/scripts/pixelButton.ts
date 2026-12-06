/**
 * Pixel-flood buttons: on hover, 5px cells flood out from the pointer entry point,
 * and the label letters roll up one by one. On leave, cells drain away.
 */
import { reducedMotion } from './pixels';

const CELL = 5;
type RGB = [number, number, number];
/** ghost buttons flood in Slyke blue; solid (already blue) buttons flood deeper, toward indigo */
const PAL: RGB[] = [[6, 62, 190], [8, 76, 224], [10, 92, 254], [52, 124, 255]];
const DEEP: RGB[] = [[3, 22, 92], [5, 38, 150], [7, 56, 196], [30, 60, 214]];
const col = (t: number, pal: RGB[]) => {
  const x = Math.min(0.999, Math.max(0, t)) * 3, i = Math.floor(x), f = x - i;
  return pal[i].map((v, k) => Math.round(v + (pal[i + 1][k] - v) * f)).join(',');
};

function label(text: string) {
  const wrap = document.createElement('span');
  wrap.className = 'btn-label';
  wrap.setAttribute('aria-hidden', 'true');
  [...text].forEach((ch, i) => {
    const c = ch === ' ' ? ' ' : ch;
    const l = document.createElement('span');
    l.className = 'btn-letter';
    l.style.setProperty('--i', String(i));
    const roll = document.createElement('span');
    roll.append(Object.assign(document.createElement('span'), { textContent: c }), Object.assign(document.createElement('span'), { textContent: c }));
    l.append(roll);
    wrap.append(l);
  });
  return wrap;
}

export function armButton(btn: HTMLElement) {
  if (btn.classList.contains('btn-armed') || reducedMotion() || matchMedia('(hover: none)').matches) return;
  const text = btn.textContent?.trim() ?? '';
  if (!btn.getAttribute('aria-label')) btn.setAttribute('aria-label', text);
  btn.classList.add('btn-armed');
  const canvas = document.createElement('canvas');
  canvas.className = 'btn-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  btn.append(canvas, label(text));
  const ctx = canvas.getContext('2d')!;
  const pal = btn.classList.contains('btn-solid') ? DEEP : PAL;
  let w = 0, h = 0, cols = 0, rows = 0;
  let fill = new Float32Array(), seed = new Float32Array();
  let hot = false, px = 0, py = 0, t0 = 0, running = false;

  const size = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = btn.offsetWidth; h = btn.offsetHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.ceil(w / CELL); rows = Math.ceil(h / CELL);
    fill = new Float32Array(cols * rows);
    seed = Float32Array.from({ length: cols * rows }, () => Math.random());
  };
  const frame = (t: number) => {
    const el = (t - t0) / 1000;
    const reach = el * Math.max(w, 120) * 1.8;
    ctx.clearRect(0, 0, w, h);
    let any = false;
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++) {
        const i = r * cols + c, s = seed[i];
        const d = Math.hypot(c * CELL + CELL / 2 - px, r * CELL + CELL / 2 - py);
        const target = hot ? +(d < reach - s * 18) : el > s * 0.22 ? 0 : fill[i];
        fill[i] += (target - fill[i]) * (hot ? 0.22 : 0.16);
        if (fill[i] < 0.02) { fill[i] = 0; continue; }
        any = true;
        const sz = CELL * (0.35 + 0.65 * fill[i]) + 0.2, o = (CELL - sz) / 2;
        ctx.fillStyle = `rgba(${col(c / cols * 0.6 + r / rows * 0.4, pal)},${fill[i]})`;
        ctx.fillRect(c * CELL + o, r * CELL + o, sz, sz);
      }
    if (any || hot) requestAnimationFrame(frame); else running = false;
  };
  const go = () => { if (!running) { running = true; requestAnimationFrame(frame); } };
  const at = (e: PointerEvent) => { const b = btn.getBoundingClientRect(); px = e.clientX - b.left; py = e.clientY - b.top; };
  btn.addEventListener('pointerenter', (e) => {
    if (!fill.length || w !== btn.offsetWidth) size();
    at(e); hot = true; t0 = performance.now(); btn.classList.add('is-hot'); go();
  });
  btn.addEventListener('pointerleave', (e) => { at(e); hot = false; t0 = performance.now(); btn.classList.remove('is-hot'); go(); });
}
