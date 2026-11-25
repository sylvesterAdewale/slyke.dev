// Cuts tall full-page screenshots into section images for case studies.
// Usage: npm run slice            (all projects)
//        npm run slice -- vela    (one project)
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import config from './slices.config.mjs';

const RAW = path.resolve('raw');
const OUT = path.resolve('src/content/work');
const MAX_W = 2000; // slices never need to be wider than this (2x a ~1000px column)
const only = process.argv[2];

const open = (file) => sharp(path.join(RAW, file), { limitInputPixels: false });
const webp = (img) => img.webp({ quality: 88, effort: 5 });

for (const p of config) {
  if (only && p.slug !== only) continue;
  const dir = path.join(OUT, p.slug);
  await mkdir(dir, { recursive: true });
  const meta = await open(p.source).metadata();
  const k = 1; // config coords are in source pixels
  const outW = Math.min(meta.width, MAX_W);

  // cover thumbnail, matched to the work-card ratio
  const c = p.cover;
  await webp(
    open(p.source)
      .extract({ left: 0, top: Math.round(c.y * k), width: meta.width, height: Math.round(c.h * k) })
      .resize(1600, 1150, { fit: 'cover', position: c.position ?? 'top' }),
  ).toFile(path.join(dir, 'cover.webp'));

  for (const [name, y0, y1] of p.slices) {
    const top = Math.round(y0 * k);
    const height = Math.min(Math.round(y1 * k), meta.height) - top;
    await webp(open(p.source).extract({ left: 0, top, width: meta.width, height }).resize({ width: outW })).toFile(
      path.join(dir, `${name}.webp`),
    );
  }
  for (const [name, file] of p.full ?? []) {
    await webp(open(file).resize({ width: MAX_W, withoutEnlargement: true })).toFile(path.join(dir, `${name}.webp`));
  }
  console.log(`✓ ${p.slug}: cover + ${p.slices.length} slices${p.full ? ` + ${p.full.length} full` : ''}`);
}
