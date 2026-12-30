/**
 * Static prerendering: renders every route to HTML after the client and SSR
 * builds, injects per-page SEO metadata, and writes sitemap.xml, robots.txt,
 * 404.html and a _headers file (security headers with CSP script hashes).
 */
import { createHash } from 'node:crypto';
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { INTRO_MARKUP, INTRO_SCRIPT, INTRO_STYLE } from './intro';

interface ImageMeta {
  src: string;
  alt: string;
  width: number;
  height: number;
}

interface RouteMeta {
  path: string;
  title: string;
  description: string;
  noindex?: boolean;
  changefreq?: string;
  priority?: number;
  ogImage?: ImageMeta;
  parent?: { name: string; path: string };
  game?: {
    title: string;
    tagline: string;
    summary?: string;
    studio: string;
    genres: string[];
    platformNote?: string;
    playerRange?: [number, number];
    cover: ImageMeta;
    socialImage?: ImageMeta;
    screenshots: ImageMeta[];
    caseStudy?: string;
    playUrl?: string;
  };
}

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.js');

const mod = (await import(pathToFileURL(ssrEntry).href)) as {
  render: (url: string) => string;
  preloadAllRoutes: () => Promise<unknown>;
  ROUTES: RouteMeta[];
  GAME_ROUTES: RouteMeta[];
  NOT_FOUND_META: RouteMeta;
  siteConfig: { name: string; url: string; description: string; established: number; social: { href: string }[] };
};

const { render, ROUTES, GAME_ROUTES, NOT_FOUND_META, siteConfig, preloadAllRoutes } = mod;
await preloadAllRoutes();
const site = siteConfig.url;
if (/localhost/.test(site)) {
  console.warn(`\n⚠  SITE_URL is not set — canonical URLs will use ${site}. Set SITE_URL (or deploy on Netlify, which provides URL).\n`);
}

const template = await readFile(path.join(dist, 'index.html'), 'utf8');

// Vite manifest → per-route CSS and JS chunks, injected so prerendered pages are
// styled before any JavaScript runs and their page chunk downloads in parallel.
type ManifestChunk = { file: string; css?: string[]; imports?: string[]; isEntry?: boolean };
const manifest = JSON.parse(await readFile(path.join(dist, '.vite', 'manifest.json'), 'utf8')) as Record<string, ManifestChunk>;
const PAGE_SOURCES: Record<string, string[]> = {
  '/': ['src/pages/Home/HomePage.tsx'],
  '/about': ['src/pages/About/AboutPage.tsx'],
  '/portfolio': ['src/pages/Portfolio/PortfolioPage.tsx'],
  '/contact': ['src/pages/Contact/ContactPage.tsx'],
  '/privacy-policy': ['src/pages/PrivacyPolicy/PrivacyPolicyPage.tsx'],
  '/cookie-policy': ['src/pages/CookiePolicy/CookiePolicyPage.tsx'],
  '/404': ['src/pages/NotFound/NotFoundPage.tsx'],
};
const GAME_SOURCES = ['src/pages/GameDetail/GameDetailPage.tsx', 'src/pages/NotFound/NotFoundPage.tsx'];
// Bespoke case studies are separate chunks (src/case-studies/registry.ts).
const CASE_STUDY_SOURCES: Record<string, string> = {
  'the-big-wrong': 'src/case-studies/the-big-wrong/TheBigWrongCaseStudy.tsx',
  'the-bench': 'src/case-studies/the-bench/TheBenchCaseStudy.tsx',
  'order-up': 'src/case-studies/order-up/OrderUpCaseStudy.tsx',
  'house-edge': 'src/case-studies/house-edge/HouseEdgeCaseStudy.tsx',
};
function sourcesFor(meta: RouteMeta, url: string) {
  if (PAGE_SOURCES[url]) return PAGE_SOURCES[url];
  const study = meta.game?.caseStudy;
  if (study && !CASE_STUDY_SOURCES[study]) throw new Error(`No prerender source registered for case study "${study}"`);
  return study ? [...GAME_SOURCES, CASE_STUDY_SOURCES[study]!] : GAME_SOURCES;
}

function routeAssets(sources: string[]) {
  const css = new Set<string>();
  const js = new Set<string>();
  const visit = (key: string) => {
    const chunk = manifest[key];
    if (!chunk || chunk.isEntry) return;
    if (js.has(chunk.file)) return;
    js.add(chunk.file);
    chunk.css?.forEach((file) => css.add(file));
    chunk.imports?.forEach(visit);
  };
  sources.forEach(visit);
  return [
    ...[...css].map((file) => `<link rel="stylesheet" href="/${file}">`),
    ...[...js].map((file) => `<link rel="modulepreload" href="/${file}">`),
  ].join('\n    ');
}

const esc = (value: string) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const abs = (p: string) => `${site}${p === '/' ? '/' : p}`;
const DEFAULT_OG: ImageMeta = {
  src: '/og/livett-og.jpg',
  alt: 'LIVETT GAME STUDIOS — We build worlds worth getting lost in.',
  width: 1200,
  height: 630,
};

// Preload the two latin variable font files used above the fold.
const assets = await readdir(path.join(dist, 'assets'));
const fontPreloads = assets
  .filter((file) => /^(space-grotesk|manrope)-latin-wght-normal.*\.woff2$/.test(file))
  .map((file) => `<link rel="preload" href="/assets/${file}" as="font" type="font/woff2" crossorigin>`)
  .join('\n    ');

const organization = {
  '@type': 'Organization',
  '@id': `${site}/#organization`,
  name: siteConfig.name,
  url: abs('/'),
  logo: { '@type': 'ImageObject', url: `${site}/brand/livett-logo.jpg`, width: 1200, height: 511 },
  description: siteConfig.description,
  foundingDate: String(siteConfig.established),
  ...(siteConfig.social.length ? { sameAs: siteConfig.social.map((s) => s.href) } : {}),
};

function structuredData(meta: RouteMeta) {
  const website = { '@type': 'WebSite', '@id': `${site}/#website`, url: abs('/'), name: siteConfig.name, inLanguage: 'en-GB', publisher: { '@id': organization['@id'] } };
  const graph: object[] =
    meta.path === '/'
      ? [organization, website]
      : [
          organization,
          website,
          {
            '@type': 'WebPage',
            '@id': `${abs(meta.path)}#webpage`,
            url: abs(meta.path),
            name: meta.title,
            description: meta.description,
            isPartOf: { '@id': `${site}/#website` },
            breadcrumb: {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { name: 'Home', path: '/' },
                ...(meta.parent ? [meta.parent] : []),
                { name: meta.title.split(' | ')[0], path: meta.path },
              ].map((crumb, index) => ({ '@type': 'ListItem', position: index + 1, name: crumb.name, item: abs(crumb.path) })),
            },
            ...(meta.game ? { mainEntity: { '@id': `${abs(meta.path)}#game` } } : {}),
          },
        ];
  if (meta.game) {
    const g = meta.game;
    graph.push({
      '@type': 'VideoGame',
      '@id': `${abs(meta.path)}#game`,
      name: g.title,
      url: abs(meta.path),
      description: g.summary ?? g.tagline,
      genre: g.genres,
      gamePlatform: g.platformNote ? `Web browser (${g.platformNote.toLowerCase()})` : 'Web browser',
      applicationCategory: 'Game',
      ...(g.playerRange
        ? {
            playMode: g.playerRange[1] > 1 ? ['SinglePlayer', 'MultiPlayer'] : ['SinglePlayer'],
            numberOfPlayers: { '@type': 'QuantitativeValue', minValue: g.playerRange[0], maxValue: g.playerRange[1] },
          }
        : {}),
      ...(g.playUrl ? { sameAs: g.playUrl } : {}),
      image: `${site}${(g.socialImage ?? g.cover).src}`,
      screenshot: g.screenshots.slice(0, 6).map((shot) => ({ '@type': 'ImageObject', url: `${site}${shot.src}`, caption: shot.alt })),
      author: { '@id': organization['@id'] },
      publisher: { '@id': organization['@id'] },
    });
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

function head(meta: RouteMeta) {
  const url = abs(meta.path);
  const og = meta.ogImage ?? DEFAULT_OG;
  return [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}">`,
    `<meta name="robots" content="${meta.noindex ? 'noindex, follow' : 'index, follow'}">`,
    meta.noindex ? '' : `<link rel="canonical" href="${esc(url)}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="${esc(siteConfig.name)}">`,
    `<meta property="og:locale" content="en_GB">`,
    `<meta property="og:title" content="${esc(meta.title)}">`,
    `<meta property="og:description" content="${esc(meta.description)}">`,
    `<meta property="og:url" content="${esc(url)}">`,
    `<meta property="og:image" content="${site}${og.src}">`,
    `<meta property="og:image:width" content="${og.width}">`,
    `<meta property="og:image:height" content="${og.height}">`,
    `<meta property="og:image:alt" content="${esc(og.alt)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${esc(meta.title)}">`,
    `<meta name="twitter:description" content="${esc(meta.description)}">`,
    `<meta name="twitter:image" content="${site}${og.src}">`,
    `<meta name="twitter:image:alt" content="${esc(og.alt)}">`,
    fontPreloads,
    meta.noindex ? '' : `<script type="application/ld+json">${structuredData(meta)}</script>`,
  ]
    .filter(Boolean)
    .join('\n    ');
}

function page(meta: RouteMeta, url: string, withIntro: boolean) {
  const appHtml = render(url);
  const assets = routeAssets(sourcesFor(meta, url));
  return template
    .replace('<!--app-head-->', head(meta) + (withIntro ? `\n    ${INTRO_STYLE}` : ''))
    .replace('</head>', `  ${assets}\n  </head>`)
    .replace('<!--app-intro-->', withIntro ? `${INTRO_MARKUP}${INTRO_SCRIPT}` : '')
    .replace('<!--app-html-->', appHtml);
}

const written: string[] = [];
for (const meta of [...ROUTES, ...GAME_ROUTES]) {
  const html = page(meta, meta.path, meta.path === '/');
  const file = meta.path === '/' ? path.join(dist, 'index.html') : path.join(dist, meta.path.slice(1), 'index.html');
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, html);
  written.push(html);
  console.log(`  prerendered ${meta.path}`);
}

const notFound = page(NOT_FOUND_META, '/404', false);
await writeFile(path.join(dist, '404.html'), notFound);
written.push(notFound);
console.log('  prerendered 404.html');

// sitemap.xml
const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...ROUTES, ...GAME_ROUTES]
  .filter((r) => !r.noindex)
  .map(
    (r) =>
      `  <url><loc>${abs(r.path)}</loc><lastmod>${today}</lastmod>${r.changefreq ? `<changefreq>${r.changefreq}</changefreq>` : ''}${
        r.priority !== undefined ? `<priority>${r.priority.toFixed(1)}</priority>` : ''
      }</url>`,
  )
  .join('\n')}
</urlset>
`;
await writeFile(path.join(dist, 'sitemap.xml'), sitemap);
await writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${site}/sitemap.xml\n`);

// _headers: security headers + a CSP that allows only our own inline scripts (by hash).
const hashes = new Set<string>();
for (const html of written) {
  for (const match of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
    hashes.add(`'sha256-${createHash('sha256').update(match[1] ?? '').digest('base64')}'`);
  }
}
const csp = [
  "default-src 'self'",
  `script-src 'self' ${[...hashes].join(' ')}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  'upgrade-insecure-requests',
].join('; ');

await writeFile(
  path.join(dist, '_headers'),
  `/*
  Content-Security-Policy: ${csp}
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()
  Cross-Origin-Opener-Policy: same-origin

/assets/*
  Cache-Control: public, max-age=31536000, immutable

/brand/*
  Cache-Control: public, max-age=604800
`,
);

await rm(path.join(root, 'dist-ssr'), { recursive: true, force: true });
await rm(path.join(dist, '.vite'), { recursive: true, force: true }); // build manifest is not needed in production
console.log(`\n✓ Prerendered ${written.length} pages for ${site}`);
