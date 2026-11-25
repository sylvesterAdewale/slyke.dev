// Generates favicon.svg, apple-touch-icon.png and og.png into /public.
// Run: node scripts/brand-assets.mjs
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';

const ACCENT = '#0a5cfe';
const cells = [[1, 0], [2, 0], [3, 0], [4, 0], [0, 1], [1, 2], [2, 2], [3, 2], [4, 3], [0, 4], [1, 4], [2, 4], [3, 4]];
const mark = (x0, y0, s, ink = '#fbfbfa') =>
  cells.map(([x, y], i) => `<rect x="${x0 + x * s + s * 0.08}" y="${y0 + y * s + s * 0.08}" width="${s * 0.84}" height="${s * 0.84}" fill="${i === 0 || i === 12 ? ACCENT : ink}"/>`).join('');

await mkdir('public', { recursive: true });
const fav = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#121212"/>${mark(3.5, 3.5, 5)}</svg>`;
await writeFile('public/favicon.svg', fav);
await sharp(Buffer.from(fav)).resize(180, 180).png().toFile('public/apple-touch-icon.png');

// OG: dark canvas, pixel skyline, headline
let px = '';
const cols = Math.ceil(1200 / 14);
const pal = [[4, 40, 140], [10, 92, 254], [77, 141, 255], [160, 196, 255]];
const col = (t) => { const x = Math.min(0.999, Math.max(0, t)) * 3, i = Math.floor(x), f = x - i; return `rgb(${pal[i].map((v, k) => Math.round(v + (pal[i + 1][k] - v) * f)).join(',')})`; };
let h = Array.from({ length: cols }, () => Math.random());
for (let p = 0; p < 3; p++) for (let i = 1; i < cols - 1; i++) h[i] = (h[i - 1] + h[i] * 2 + h[i + 1]) / 4;
for (let c = 0; c < cols; c++) {
  const height = Math.round((4 + h[c] * 10 + Math.max(0, c / cols - 0.4) * 18));
  for (let r = 0; r < height; r++) {
    if (Math.random() < 0.06) continue;
    const y = 630 - (r + 1) * 14;
    px += `<rect x="${c * 14 + 0.7}" y="${y + 0.7}" width="12.6" height="12.6" fill="${col(1 - r / 30)}"/>`;
  }
}
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#121212"/>${px}
<g font-family="Helvetica, Arial, sans-serif" fill="#fbfbfa">
  ${mark(72, 70, 8)}
  <text x="128" y="105" font-size="34" font-weight="700" letter-spacing="-1.5">Slyke</text>
  <text x="72" y="238" font-size="74" font-weight="600" letter-spacing="-4">Design &amp; engineering</text>
  <text x="72" y="318" font-size="74" font-weight="600" letter-spacing="-4" fill="#7a7a7a">for products built to scale.</text>
  <text x="74" y="380" font-size="20" font-family="Menlo, monospace" letter-spacing="2" fill="#a0a0a0">PRODUCT UI/UX · WEBSITES · ENGINEERING · BRANDING</text>
</g></svg>`;
await sharp(Buffer.from(og)).png({ compressionLevel: 9, palette: true }).toFile('public/og.png');
console.log('✓ favicon.svg, apple-touch-icon.png, og.png');
