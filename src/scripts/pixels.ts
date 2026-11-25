/** Shared pixel palette (dark → light). Keep in sync with --accent in global.css. */
export const PALETTE: [number, number, number][] = [
  [4, 40, 140],
  [10, 92, 254],
  [77, 141, 255],
  [160, 196, 255],
];

export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** t in 0..1 → [r,g,b] along the palette */
export function mix(t: number, pal = PALETTE): [number, number, number] {
  const x = Math.min(0.999, Math.max(0, t)) * (pal.length - 1);
  const i = Math.floor(x);
  const f = x - i;
  const a = pal[i], b = pal[i + 1];
  return [0, 1, 2].map((k) => Math.round(a[k] + (b[k] - a[k]) * f)) as [number, number, number];
}
export const rgb = (t: number) => `rgb(${mix(t).join(',')})`;

/** Size a canvas to its CSS box at device pixel ratio. */
export function fit(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const w = canvas.clientWidth, h = canvas.clientHeight;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { w, h };
}

/** Cheap 1-D smooth value noise for skyline profiles. */
export function profile(cols: number, base: number, amp: number) {
  const raw = Array.from({ length: cols }, () => Math.random());
  for (let pass = 0; pass < 3; pass++)
    for (let i = 1; i < cols - 1; i++) raw[i] = (raw[i - 1] + raw[i] * 2 + raw[i + 1]) / 4;
  return raw.map((v) => base + v * amp);
}
