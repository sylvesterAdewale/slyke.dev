/**
 * Hero pixel field.
 * A grid of 14px cells rises from the bottom of the hero on load, then reacts to the
 * pointer: cells inside a wobbling radius are pushed away (spring-damped) and shrink,
 * and get dragged slightly in the direction the cursor is travelling.
 * Edge cells twinkle. Rendering pauses when the hero is off-screen or idle.
 */
import { fit, mix, profile, reducedMotion } from './pixels';

const CELL = 14;
const SIZE = 12.6;
const RADIUS = 96;
const PUSH = 58;
const INTRO_MS = 1700;

export function initHeroGrid(canvas: HTMLCanvasElement, stage: HTMLElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const still = reducedMotion();
  let w = 0, h = 0, cols = 0, rows = 0;
  let seed = new Float32Array(), level = new Float32Array();
  let dx = new Float32Array(), dy = new Float32Array(), vx = new Float32Array(), vy = new Float32Array();
  let squash = new Float32Array(), twinkle = new Float32Array();
  let colors: string[] = [];
  const ptr = { x: -9999, y: -9999, on: false, mx: 0, my: 0, vx: 0, vy: 0 };
  let start: number | null = still ? -1e9 : null;
  let raf = 0, visible = true, lastTw = 0;

  const resize = () => {
    ({ w, h } = fit(canvas, ctx));
    cols = Math.ceil(w / CELL);
    rows = Math.ceil(h / CELL);
    const n = cols * rows;
    seed = Float32Array.from({ length: n }, () => Math.random());
    dx = new Float32Array(n); dy = new Float32Array(n); vx = new Float32Array(n); vy = new Float32Array(n);
    squash = new Float32Array(n); twinkle = new Float32Array(n).fill(-1e9);
    // skyline: low on the left (behind copy), taller toward the right
    const sky = profile(cols, 0.14, 0.3);
    level = new Float32Array(n);
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++) {
        const i = r * cols + c;
        const fromBottom = (rows - 1 - r) / rows;
        const rightBias = Math.max(0, c / cols - 0.38) * 0.55;
        // a cell "exists" when its level <= 1
        level[i] = fromBottom / (sky[c] + rightBias) + seed[i] * 0.28;
      }
    colors = Array.from({ length: rows }, (_, r) => `rgb(${mix(r / rows * 0.85 - 0.22).join(',')})`);
    if (still) draw(performance.now());
  };

  const physics = (t: number) => {
    ptr.vx += (ptr.mx - ptr.vx) * 0.35; ptr.vy += (ptr.my - ptr.vy) * 0.35;
    ptr.mx = 0; ptr.my = 0;
    if (!ptr.on) { ptr.vx *= 0.8; ptr.vy *= 0.8; }
    const speed = Math.hypot(ptr.vx, ptr.vy);
    const drag = Math.min(1, speed / 18) * 0.55;
    let moving = false;
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++) {
        const i = r * cols + c;
        if (level[i] > 1.02) continue;
        let tx = 0, ty = 0, sq = 0;
        if (ptr.on) {
          const ox = ptr.x - (c * CELL + CELL / 2), oy = ptr.y - (r * CELL + CELL / 2);
          const d = Math.hypot(ox, oy);
          const s = seed[i];
          // organic, rotating edge so the hole isn't a perfect circle
          const wob = 0.8 + 0.2 * Math.sin(Math.atan2(oy, ox) * 3 + s * 6.28 + t * 0.002);
          const R = RADIUS * (0.55 + 0.8 * ((s * 7.13) % 1)) * wob * (0.85 + drag);
          if (d < R && d > 0.01) {
            sq = (1 - d / R) ** 1.2 * (0.45 + 0.55 * ((s * 13.7) % 1));
            const f = sq * PUSH * (0.6 + 0.8 * s);
            const sp = speed || 1;
            tx = (-ox / d * (1 - drag) + ptr.vx / sp * drag) * f;
            ty = (-oy / d * (1 - drag) + ptr.vy / sp * drag) * f;
          }
        }
        squash[i] += (sq - squash[i]) * 0.2;
        vx[i] = (vx[i] + (tx - dx[i]) * 0.12) * 0.72; dx[i] += vx[i];
        vy[i] = (vy[i] + (ty - dy[i]) * 0.12) * 0.72; dy[i] += vy[i];
        if (Math.abs(vx[i]) + Math.abs(vy[i]) > 0.01 || squash[i] > 0.002) moving = true;
      }
    return moving;
  };

  const draw = (t: number) => {
    if (start === null) start = t;
    const grow = Math.min(1.25, (t - start) / INTRO_MS);
    const done = grow >= 1.25;
    if (!still && done && t - lastTw > 160) {
      lastTw = t;
      const k = Math.max(2, cols * rows * 0.004);
      for (let n = 0; n < k; n++) twinkle[(Math.random() * cols * rows) | 0] = t;
    }
    ctx.clearRect(0, 0, w, h);
    for (let r = 0; r < rows; r++) {
      ctx.fillStyle = colors[r];
      for (let c = 0; c < cols; c++) {
        const i = r * cols + c;
        const lv = level[i];
        const tw = (t - twinkle[i]) / 1300;
        const pulse = done && tw >= 0 && tw < 1 ? Math.sin(tw * Math.PI) : 0;
        // only edge cells beyond the shape twinkle in; inside cells twinkle out
        if (lv > 1 && !(pulse && lv < 1.18)) continue;
        if (lv > grow * 1.0 && lv <= 1) continue;
        const a = lv > 1 ? pulse * 0.8 : Math.min(1, (grow - lv) / 0.12) * (1 - pulse * 0.7);
        if (a < 0.02) continue;
        const s = SIZE * (a < 1 ? 0.4 + 0.6 * a : 1) * (1 - 0.6 * squash[i]);
        const off = (CELL - s) / 2;
        ctx.globalAlpha = a;
        ctx.fillRect(c * CELL + off + dx[i], r * CELL + off + dy[i], s, s);
      }
    }
    ctx.globalAlpha = 1;
    return done;
  };

  let lastDraw = 0;
  const loop = (t: number) => {
    raf = 0;
    const moving = physics(t);
    const intro = start === null || t - start < INTRO_MS * 1.25;
    // twinkles only need ~20fps; interaction/intro run full rate
    if (moving || intro || ptr.on || t - lastDraw > 50) { draw(t); lastDraw = t; }
    if (visible) raf = requestAnimationFrame(loop);
  };

  new ResizeObserver(() => { resize(); }).observe(canvas);
  if (still) return;

  stage.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    const b = canvas.getBoundingClientRect();
    const x = e.clientX - b.left, y = e.clientY - b.top;
    if (ptr.on) { ptr.mx += x - ptr.x; ptr.my += y - ptr.y; }
    ptr.x = x; ptr.y = y; ptr.on = true;
  }, { passive: true });
  stage.addEventListener('pointerleave', () => { ptr.on = false; });
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !raf) raf = requestAnimationFrame(loop);
  }).observe(canvas);
  document.addEventListener('visibilitychange', () => {
    visible = !document.hidden;
    if (visible && !raf) raf = requestAnimationFrame(loop);
  });
}
