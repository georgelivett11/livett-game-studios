/**
 * Optimises THE BENCH portfolio pack into web assets under
 * public/games/the-bench/.
 *
 *   node scripts/build-bench-assets.mjs <path-to-unzipped>/THE-BENCH-PORTFOLIO-PACK
 *
 * The pack's PNG originals (≈21 MB) are not kept in the repository. Re-run
 * this script against the pack if any image changes. Images are resized,
 * cropped to a frame and re-encoded only. Nothing is retouched, and the
 * official artwork is never redrawn or recoloured.
 */
import { mkdir, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const pkg = process.argv[2];
if (!pkg) {
  console.error('Usage: node scripts/build-bench-assets.mjs <path-to>/THE-BENCH-PORTFOLIO-PACK');
  process.exit(1);
}
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'public', 'games', 'the-bench');
const shotsOut = path.join(out, 'shots');
await mkdir(shotsOut, { recursive: true });

const webp = (quality = 80) => ({ quality, effort: 6, smartSubsample: true });

let total = 0;
async function report(file) {
  const { size } = await stat(file);
  total += size;
  console.log(`  ${path.relative(root, file).padEnd(60)} ${(size / 1024).toFixed(0).padStart(5)} KB`);
}
async function write(pipeline, file) {
  await pipeline.toFile(file);
  await report(file);
}

// Screenshots are native 1440×900 captures: a 960w version for the page and the
// native 1440w version for full-screen viewing (never upscaled).
const shots = path.join(pkg, 'screenshots');
for (const file of (await readdir(shots)).filter((f) => f.endsWith('.png')).sort()) {
  const name = file.replace(/\.png$/, '');
  const src = path.join(shots, file);
  await write(sharp(src).resize({ width: 960 }).webp(webp(80)), path.join(shotsOut, `${name}-960.webp`));
  await write(sharp(src).webp(webp(84)), path.join(shotsOut, `${name}-1440.webp`));
}

// Share image (1200×630): the courtroom mid-hearing, cropped to the social-card
// ratio. (The title screen is not used here: its logo artwork reads "THE JUDGE",
// and a link preview would show it without the page's own title.)
await write(
  sharp(path.join(shots, '10-courtroom-objection.png'))
    .extract({ left: 0, top: 40, width: 1440, height: 756 })
    .resize(1200, 630)
    .jpeg({ quality: 84, mozjpeg: true }),
  path.join(out, 'the-bench-og.jpg'),
);

// Logo files are deliberately not copied: the artwork reads "THE JUDGE" (and the
// in-game emblem carries part of that lettering), so the site shows it only as
// it appears in the genuine title-screen capture (01), above the correct title.

console.log(`\nTotal ${(total / 1024 / 1024).toFixed(2)} MB`);
