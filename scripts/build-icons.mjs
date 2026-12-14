// Rasterises the secondary brand icon (public/favicon.svg) for platforms that need PNGs.
import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';

const pub = new URL('../public/', import.meta.url).pathname;
const svg = await readFile(`${pub}favicon.svg`);
for (const [name, size] of [['favicon-32.png', 32], ['apple-touch-icon.png', 180], ['icon-192.png', 192], ['icon-512.png', 512]]) {
  await sharp(svg, { density: 512 }).resize(size, size).png().toFile(`${pub}${name}`);
}
await writeFile(
  `${pub}site.webmanifest`,
  JSON.stringify(
    {
      name: 'LIVETT GAME STUDIOS',
      short_name: 'LIVETT',
      icons: [
        { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      ],
      theme_color: '#08091A',
      background_color: '#08091A',
      display: 'browser',
    },
    null,
    2,
  ) + '\n',
);
console.log('icons written');
