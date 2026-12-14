// Generates optimised, untouched-proportion copies of the official logo.
// Source: brand-source/livett-logo-master.png (the supplied master asset). Only the
// surrounding white margin is trimmed; the artwork itself is never altered.
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const src = new URL('../brand-source/livett-logo-master.png', import.meta.url).pathname;
const outDir = new URL('../public/brand/', import.meta.url).pathname;
await mkdir(outDir, { recursive: true });

const trimmed = await sharp(src).trim({ background: '#ffffff', threshold: 12 }).toBuffer({ resolveWithObject: true });
console.log('trimmed size', trimmed.info.width, trimmed.info.height);

for (const w of [360, 720, 1440]) {
  await sharp(trimmed.data).resize({ width: w }).webp({ quality: 90, effort: 6 }).toFile(`${outDir}livett-logo-${w}.webp`);
  await sharp(trimmed.data).resize({ width: w }).avif({ quality: 70, effort: 6 }).toFile(`${outDir}livett-logo-${w}.avif`);
}
await sharp(trimmed.data).resize({ width: 1200 }).png({ compressionLevel: 9, palette: false }).toFile(`${outDir}livett-logo.png`);
const meta = await sharp(`${outDir}livett-logo-720.webp`).metadata();
console.log('ratio', (meta.width / meta.height).toFixed(4), meta.width, meta.height);
