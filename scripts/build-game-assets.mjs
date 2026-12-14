/**
 * Optimises THE BIG WRONG portfolio package into web assets under
 * public/games/the-big-wrong/.
 *
 *   node scripts/build-game-assets.mjs <path-to-unzipped>/the-big-wrong
 *
 * The package's PNG originals are large (≈17 MB) and are not kept in the
 * repository. Re-run this script against the package if any image changes.
 * Images are resized and re-encoded only. Nothing is retouched.
 */
import { mkdir, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const pkg = process.argv[2];
if (!pkg) {
  console.error('Usage: node scripts/build-game-assets.mjs <path-to>/the-big-wrong');
  process.exit(1);
}
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'public', 'games', 'the-big-wrong');
const shotsOut = path.join(out, 'shots');
await mkdir(shotsOut, { recursive: true });

const logoSource = process.argv[3]; // optional: official logo with transparency
const webp = (quality = 80) => ({ quality, effort: 6, smartSubsample: true });

let total = 0;
async function write(pipeline, file) {
  await pipeline.toFile(file);
  const { size } = await stat(file);
  total += size;
  console.log(`  ${path.relative(root, file).padEnd(62)} ${(size / 1024).toFixed(0).padStart(5)} KB`);
}

// Gallery screenshots (+ extras): 960w thumbnails and 1920w full-screen versions.
for (const folder of ['screenshots', 'extras']) {
  const dir = path.join(pkg, folder);
  for (const file of (await readdir(dir)).filter((f) => f.endsWith('.png')).sort()) {
    const name = file.replace(/\.png$/, '');
    await write(sharp(path.join(dir, file)).resize({ width: 960 }).webp(webp(78)), path.join(shotsOut, `${name}-960.webp`));
    await write(sharp(path.join(dir, file)).resize({ width: 1920, withoutEnlargement: true }).webp(webp(82)), path.join(shotsOut, `${name}-1920.webp`));
  }
}

// Retina title screen for the hero backdrop and the featured card.
const hero2x = path.join(pkg, 'featured', 'portfolio-hero@2x.png');
await write(sharp(hero2x).resize({ width: 1280 }).webp(webp(78)), path.join(out, 'title-screen-1280.webp'));
await write(sharp(hero2x).resize({ width: 2560 }).webp(webp(80)), path.join(out, 'title-screen-2560.webp'));

// Graham, cropped from the high-density host close-up (character only).
await write(
  sharp(path.join(pkg, 'screenshots', '11-graham-host.png')).extract({ left: 60, top: 170, width: 540, height: 680 }).webp(webp(86)),
  path.join(out, 'graham.webp'),
);

// Social share image (1200×630, already a crop of the real title screen).
await write(sharp(path.join(pkg, 'featured', 'portfolio-social.png')).jpeg({ quality: 86, mozjpeg: true }), path.join(out, 'the-big-wrong-og.jpg'));

// Official game logo (transparent background). Only resized.
if (logoSource) {
  await write(sharp(logoSource).resize({ width: 640 }).webp({ ...webp(90), alphaQuality: 100 }), path.join(out, 'logo-640.webp'));
  await write(sharp(logoSource).webp({ ...webp(90), alphaQuality: 100 }), path.join(out, 'logo-1186.webp'));
}

console.log(`\n✓ ${(total / 1024 / 1024).toFixed(2)} MB written to ${path.relative(root, out)}`);
