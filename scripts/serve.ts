/**
 * Local production preview that mirrors Netlify's behaviour:
 * clean URLs (/about → /about/index.html), custom 404.html with a real 404
 * status, and POST /api/contact served by the production handler.
 *   npm run build && npm run preview
 */
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { createBrotliCompress, createGzip } from 'node:zlib';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { handleContact } from '../server/contact-handler';
import { sendFetchResponse, toFetchRequest } from '../server/node-adapter';

// SERVE_DIR lets you preview any publish folder, e.g. an extracted deployment ZIP.
const root = process.env.SERVE_DIR
  ? path.resolve(process.env.SERVE_DIR)
  : path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const port = Number(process.env.PORT ?? 4173);

const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

async function isFile(file: string) {
  try {
    return (await stat(file)).isFile();
  } catch {
    return false;
  }
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', `http://${req.headers.host ?? 'localhost'}`);

  if (url.pathname === '/api/contact') {
    const request = await toFetchRequest(req, url.href);
    const response = await handleContact(request, {
      ip: req.socket.remoteAddress,
      env: {
        RESEND_API_KEY: process.env.RESEND_API_KEY,
        CONTACT_TO_EMAIL: process.env.CONTACT_TO_EMAIL,
        CONTACT_FROM_EMAIL: process.env.CONTACT_FROM_EMAIL,
      },
    });
    return sendFetchResponse(res, response);
  }

  const pathname = decodeURIComponent(url.pathname);
  const target = path.normalize(path.join(root, pathname));
  if (!target.startsWith(root)) {
    res.statusCode = 400;
    return res.end();
  }

  let file: string;
  let status = 200;
  if (await isFile(target)) file = target;
  else if (await isFile(path.join(target, 'index.html'))) file = path.join(target, 'index.html');
  else {
    file = path.join(root, '404.html');
    status = 404;
  }

  res.statusCode = status;
  const ext = path.extname(file);
  res.setHeader('Content-Type', TYPES[ext] ?? 'application/octet-stream');
  if (file.includes(`${path.sep}assets${path.sep}`)) res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');

  // Compress text assets like Netlify's CDN does.
  const accept = String(req.headers['accept-encoding'] ?? '');
  const compressible = ['.html', '.js', '.css', '.json', '.svg', '.xml', '.txt', '.webmanifest'].includes(ext);
  if (compressible && /\bbr\b/.test(accept)) {
    res.setHeader('Content-Encoding', 'br');
    res.setHeader('Vary', 'Accept-Encoding');
    createReadStream(file).pipe(createBrotliCompress()).pipe(res);
  } else if (compressible && /\bgzip\b/.test(accept)) {
    res.setHeader('Content-Encoding', 'gzip');
    res.setHeader('Vary', 'Accept-Encoding');
    createReadStream(file).pipe(createGzip()).pipe(res);
  } else {
    createReadStream(file).pipe(res);
  }
});

server.listen(port, () => console.log(`LIVETT preview running at http://localhost:${port}`));
