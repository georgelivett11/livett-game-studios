// Renders the branded Open Graph image (1200×630) with the real fonts and the
// official logo, using the pre-installed Playwright Chromium.
import { createRequire } from 'node:module';
// Uses a globally available Playwright (not a project dependency).
const { chromium } = createRequire(import.meta.url)('playwright');
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { mkdtemp, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const url = (p) => `file://${path.join(root, p)}`;

const html = `<!doctype html><html><head><style>
@font-face{font-family:SG;src:url('${url('node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2')}') format('woff2');font-weight:300 700}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;background:#08091A;font-family:SG;color:#fff;position:relative}
.blob{position:absolute;border-radius:50%;filter:blur(70px)}
.a{width:700px;height:700px;right:-160px;top:-260px;background:radial-gradient(circle,rgba(121,43,255,.9),transparent 65%)}
.b{width:600px;height:600px;left:-200px;bottom:-320px;background:radial-gradient(circle,rgba(0,217,255,.55),transparent 65%)}
.c{width:420px;height:420px;right:160px;bottom:-200px;background:radial-gradient(circle,rgba(240,0,200,.5),transparent 65%)}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.05) 1px,transparent 1px);background-size:60px 60px}
.bar{position:absolute;left:0;right:0;bottom:0;height:8px;background:linear-gradient(90deg,#00D9FF,#286BFF,#792BFF,#F000C8,#FF4D86,#FF852E,#FFD84A)}
.logo{position:absolute;left:72px;top:70px;width:400px;padding:20px 30px;background:#fff;border-radius:24px;box-shadow:0 30px 80px -20px rgba(121,43,255,.7)}
.logo img{display:block;width:100%}
h1{position:absolute;left:72px;bottom:100px;font-size:84px;line-height:.9;letter-spacing:-.05em;text-transform:uppercase;font-weight:700}
h1 span{background:linear-gradient(100deg,#00D9FF,#286BFF 30%,#792BFF 55%,#F000C8 75%,#FF852E);-webkit-background-clip:text;color:transparent}
.est{position:absolute;right:72px;top:86px;padding:10px 18px;border-radius:99px;border:1.5px solid rgba(255,255,255,.3);font-size:18px;font-weight:700;letter-spacing:.24em}
.planet{position:absolute;right:90px;top:180px;width:230px;height:230px;border-radius:50%;background:radial-gradient(circle at 30% 26%,rgba(255,255,255,.95) 0,rgba(190,245,255,.7) 5%,transparent 22%),radial-gradient(circle at 34% 30%,#00D9FF 0,#286BFF 26%,#792BFF 50%,#F000C8 72%,#43106e 100%);box-shadow:inset -18px -24px 60px rgba(8,9,26,.55),0 0 90px rgba(160,60,255,.7)}
.orbit{position:absolute;right:20px;top:250px;width:370px;height:96px;border-radius:50%;border:5px solid transparent;background:linear-gradient(90deg,#00D9FF,#792BFF,#F000C8,#FF852E,#FFD84A) border-box;-webkit-mask:linear-gradient(#000 0 0) padding-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;transform:rotate(-16deg)}
</style></head><body>
<div class="blob a"></div><div class="blob b"></div><div class="blob c"></div><div class="grid"></div>
<div class="planet"></div><div class="orbit"></div>
<div class="logo"><img src="${url('public/brand/livett-logo-1440.webp')}"></div>
<div class="est">EST. 2027</div>
<h1>We build <span>worlds</span><br>worth getting lost in.</h1>
<div class="bar"></div>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
const dir = await mkdtemp(path.join(tmpdir(), 'livett-og-'));
const file = path.join(dir, 'og.html');
await writeFile(file, html);
await page.goto(`file://${file}`, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
const png = await page.screenshot({ type: 'png' });
await browser.close();
await rm(dir, { recursive: true, force: true });
await sharp(png).jpeg({ quality: 88, mozjpeg: true }).toFile(path.join(root, 'public/og/livett-og.jpg'));
console.log('OG image written');
