/**
 * End-to-end checks against the production build (npm run build first).
 * Starts the Netlify-like preview server, then drives Chromium with Playwright.
 * Playwright is expected to be available globally (it is not a dependency).
 *   npm run test:e2e
 */
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import type { Browser, Page } from 'playwright';

const { chromium } = createRequire(import.meta.url)('playwright') as typeof import('playwright');
const PORT = 4180;
const BASE = `http://localhost:${PORT}`;
const GAME_ROUTE = '/portfolio/the-big-wrong';
const BENCH_ROUTE = '/portfolio/the-bench';
const ORDER_ROUTE = '/portfolio/order-up';
const ORDER_PLAY_URL = 'https://order-up-kitchen.netlify.app';
const HOUSE_ROUTE = '/portfolio/house-edge';
const HOUSE_PLAY_URL = 'https://house-edge-game.netlify.app';
const HOUSE_NOTICE = 'HOUSE EDGE is a work of fiction for players aged 18 and over. It uses in-game currency only. No real money can be spent, won or withdrawn.';
const ROUTES = ['/', '/about', '/portfolio', '/contact', '/privacy-policy', '/cookie-policy', GAME_ROUTE, BENCH_ROUTE, ORDER_ROUTE, HOUSE_ROUTE];

let failures = 0;
let passes = 0;
async function check(name: string, fn: () => Promise<void>) {
  try {
    await fn();
    passes++;
    console.log(`  ✓ ${name}`);
  } catch (error) {
    failures++;
    console.log(`  ✗ ${name}\n      ${error instanceof Error ? error.message : String(error)}`);
  }
}
function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

async function waitForServer() {
  for (let i = 0; i < 50; i++) {
    try {
      await fetch(BASE);
      return;
    } catch {
      await new Promise((r) => setTimeout(r, 200));
    }
  }
  throw new Error('preview server did not start');
}

async function fillValidForm(page: Page) {
  await page.getByLabel('Full name').fill('Ada Lovelace');
  await page.getByLabel('Email address').fill('ada@example.com');
  await page.getByLabel('Enquiry type').selectOption('Collaboration');
  await page.getByLabel('Subject').fill('A collaboration idea');
  await page.getByLabel('Message').fill('Hello LIVETT — I would love to talk about a creative collaboration.');
  await page.getByRole('checkbox').check();
  await page.waitForTimeout(1300); // exceed the minimum human fill time
}

const server = spawn(process.execPath, ['--import', 'tsx', 'scripts/serve.ts'], {
  env: { ...process.env, PORT: String(PORT), RESEND_API_KEY: '', CONTACT_TO_EMAIL: '', CONTACT_FROM_EMAIL: '' },
  stdio: 'ignore',
});

let browser: Browser | undefined;
try {
  await waitForServer();
  browser = await chromium.launch();

  console.log('\nRoutes & metadata');
  const titles = new Set<string>();
  for (const route of ROUTES) {
    await check(`${route} loads directly with unique metadata and no console errors`, async () => {
      const page = await browser!.newPage();
      const errors: string[] = [];
      page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
      page.on('pageerror', (e) => errors.push(e.message));
      const res = await page.goto(BASE + route, { waitUntil: 'networkidle' });
      assert(res?.status() === 200, `status ${res?.status()}`);
      const title = await page.title();
      assert(!titles.has(title), `duplicate title ${title}`);
      titles.add(title);
      assert(await page.locator('meta[name="description"]').getAttribute('content'), 'missing description');
      assert(await page.locator('link[rel="canonical"]').count() === 1, 'missing canonical');
      assert((await page.locator('h1').count()) === 1, 'expected exactly one h1');
      await page.reload({ waitUntil: 'networkidle' });
      assert(errors.length === 0, `console errors: ${errors.join(' | ')}`);
      await page.close();
    });
  }

  await check('unknown URLs return a real 404 with the custom page', async () => {
    const page = await browser!.newPage();
    for (const url of ['/does-not-exist', '/portfolio/not-a-game', '/about/extra/segments']) {
      const res = await page.goto(BASE + url, { waitUntil: 'networkidle' });
      assert(res?.status() === 404, `${url} status ${res?.status()}`);
      assert((await page.locator('h1').innerText()).toUpperCase().includes('LEFT THE MAP'), `${url} not custom 404`);
      assert((await page.locator('meta[name="robots"]').getAttribute('content'))?.includes('noindex'), '404 should be noindex');
    }
    await page.getByRole('link', { name: 'Return home' }).click();
    await page.waitForURL(BASE + '/');
    await page.close();
  });

  await check('sitemap.xml and robots.txt are served', async () => {
    const sitemap = await (await fetch(`${BASE}/sitemap.xml`)).text();
    for (const route of ROUTES) assert(sitemap.includes(`${route === '/' ? '/' : route}</loc>`), `sitemap missing ${route}`);
    const robots = await (await fetch(`${BASE}/robots.txt`)).text();
    assert(robots.includes('Sitemap:'), 'robots missing sitemap');
  });

  console.log('\nLinks & navigation');
  await check('every internal link on every page resolves (200)', async () => {
    const page = await browser!.newPage();
    const hrefs = new Set<string>();
    for (const route of ROUTES) {
      await page.goto(BASE + route);
      for (const href of await page.$$eval('a[href]', (as) => as.map((a) => a.getAttribute('href') ?? ''))) {
        if (href.startsWith('/')) hrefs.add(href.split('#')[0]!);
      }
    }
    for (const href of hrefs) {
      const res = await fetch(BASE + href);
      assert(res.status === 200, `${href} → ${res.status}`);
    }
    await page.close();
  });

  await check('primary navigation and CTAs route client-side between pages', async () => {
    const page = await browser!.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(BASE + '/', { waitUntil: 'networkidle' });
    const nav = page.getByRole('navigation', { name: 'Primary' });
    for (const [label, path, heading] of [
      ['About', '/about', 'WE ARE'],
      ['Portfolio', '/portfolio', 'OUR WORK'],
      ['Contact', '/contact', 'CONVERSATION'],
      ['Home', '/', 'WORLDS'],
    ] as const) {
      await nav.getByRole('link', { name: label }).click();
      await page.waitForURL(BASE + path);
      await page.waitForFunction((h) => document.querySelector('h1')?.textContent?.toUpperCase().includes(h), heading);
      assert((await nav.getByRole('link', { name: label }).getAttribute('aria-current')) === 'page', `${label} not marked current`);
    }
    await page.getByRole('link', { name: 'Explore our studio' }).click();
    await page.waitForURL(BASE + '/about');
    await page.goBack();
    await page.waitForURL(BASE + '/');
    await page.getByRole('link', { name: 'Explore our portfolio' }).first().click();
    await page.waitForURL(BASE + '/portfolio');
    await page.getByRole('link', { name: 'Get in touch' }).click();
    await page.waitForURL(BASE + '/contact');
    await page.waitForFunction(() => document.title.startsWith('Contact'), undefined, { timeout: 3000 });
    await page.close();
  });

  await check('skip link is the first focusable element and targets main', async () => {
    const page = await browser!.newPage();
    await page.goto(BASE + '/about', { waitUntil: 'networkidle' });
    await page.keyboard.press('Tab');
    const text = await page.evaluate(() => document.activeElement?.textContent);
    assert(text?.includes('Skip to main content'), `first focus: ${text}`);
    await page.keyboard.press('Enter');
    assert((await page.evaluate(() => location.hash)) === '#main', 'skip link did not move to #main');
    await page.close();
  });

  await check('mobile menu opens, traps background, closes with Escape and navigates', async () => {
    const page = await browser!.newPage({ viewport: { width: 390, height: 844 } });
    await page.goto(BASE + '/', { waitUntil: 'networkidle' });
    const toggle = page.getByRole('button', { name: 'Open menu' });
    await toggle.click();
    await page.waitForSelector('#mobile-menu');
    assert((await page.getByRole('button', { name: 'Close menu' }).getAttribute('aria-expanded')) === 'true', 'aria-expanded not true');
    assert((await page.locator('main').getAttribute('inert')) !== null, 'main not inert while menu open');
    await page.keyboard.press('Escape');
    await page.waitForSelector('#mobile-menu', { state: 'detached' });
    assert(await page.evaluate(() => document.activeElement?.getAttribute('aria-controls') === 'mobile-menu'), 'focus not returned to toggle');
    await page.getByRole('button', { name: 'Open menu' }).click();
    await page.getByRole('navigation', { name: 'Mobile' }).getByRole('link', { name: 'Portfolio' }).click();
    await page.waitForURL(BASE + '/portfolio');
    await page.waitForSelector('#mobile-menu', { state: 'detached' });
    await page.close();
  });

  console.log('\nContact form');
  await check('empty submission shows accessible errors and focuses the first field', async () => {
    const page = await browser!.newPage();
    await page.goto(BASE + '/contact', { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: 'Send message' }).click();
    assert((await page.locator('[aria-invalid="true"]').count()) === 6, 'expected 6 invalid fields');
    assert(await page.evaluate(() => document.activeElement?.getAttribute('name') === 'name'), 'focus not on name');
    const describedBy = await page.getByLabel('Full name').getAttribute('aria-describedby');
    assert(describedBy && (await page.locator(`[id="${describedBy}"]`).innerText()).includes('full name'), 'error not linked');
    await page.close();
  });

  await check('invalid email is rejected client-side', async () => {
    const page = await browser!.newPage();
    await page.goto(BASE + '/contact', { waitUntil: 'networkidle' });
    await fillValidForm(page);
    await page.getByLabel('Email address').fill('not-an-email');
    let requests = 0;
    page.on('request', (r) => r.url().endsWith('/api/contact') && requests++);
    await page.getByRole('button', { name: 'Send message' }).click();
    assert((await page.getByLabel('Email address').getAttribute('aria-invalid')) === 'true', 'email not invalid');
    assert(requests === 0, 'request should not be sent');
    await page.close();
  });

  await check('enquiry route cards pre-select the enquiry type', async () => {
    const page = await browser!.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(BASE + '/contact', { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: /Press & media/ }).click();
    await page.waitForFunction(() => (document.querySelector('select[name="enquiryType"]') as HTMLSelectElement).value === 'Press and Media', undefined, { timeout: 3000 });
    await page.close();
  });

  await check('real server without email credentials → failure message (never false success)', async () => {
    const page = await browser!.newPage();
    await page.goto(BASE + '/contact', { waitUntil: 'networkidle' });
    await fillValidForm(page);
    const [response] = await Promise.all([
      page.waitForResponse((r) => r.url().endsWith('/api/contact')),
      page.getByRole('button', { name: 'Send message' }).click(),
    ]);
    assert(response.status() === 503, `expected 503, got ${response.status()}`);
    await page.getByRole('alert').waitFor();
    assert((await page.getByRole('alert').innerText()).includes('couldn’t submit your message'), 'failure text missing');
    assert((await page.getByLabel('Full name').inputValue()) === 'Ada Lovelace', 'form data lost after failure');
    await page.close();
  });

  await check('confirmed server success → success message; double-click sends one request', async () => {
    const page = await browser!.newPage();
    let calls = 0;
    await page.route('**/api/contact', async (route) => {
      calls++;
      await new Promise((r) => setTimeout(r, 600));
      await route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' });
    });
    await page.goto(BASE + '/contact', { waitUntil: 'networkidle' });
    await fillValidForm(page);
    const button = page.getByRole('button', { name: 'Send message' });
    await button.dblclick();
    await page.getByText('Sending…').waitFor();
    assert(await page.getByRole('button', { name: /Sending/ }).isDisabled(), 'button not disabled while sending');
    await page.getByText('Your message has been submitted successfully.').waitFor();
    assert(calls === 1, `expected 1 request, got ${calls}`);
    await page.close();
  });

  await check('network failure → failure message', async () => {
    const page = await browser!.newPage();
    await page.route('**/api/contact', (route) => route.abort('failed'));
    await page.goto(BASE + '/contact', { waitUntil: 'networkidle' });
    await fillValidForm(page);
    await page.getByRole('button', { name: 'Send message' }).click();
    await page.getByRole('alert').waitFor();
    await page.close();
  });

  await check('API rejects wrong method, bad content type, cross-origin, spam and floods', async () => {
    const valid = { name: 'Ada', email: 'ada@example.com', enquiryType: 'Other', subject: 'Hello', message: 'A message long enough to pass.', consent: true, website: '', elapsedMs: 5000 };
    const post = (body: unknown, headers: Record<string, string> = {}) =>
      fetch(`${BASE}/api/contact`, { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body) });
    assert((await fetch(`${BASE}/api/contact`)).status === 405, 'GET should be 405');
    assert((await fetch(`${BASE}/api/contact`, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: 'x' })).status === 415, '415 expected');
    assert((await post(valid, { Origin: 'https://evil.example' })).status === 403, '403 expected');
    assert((await post({ ...valid, website: 'spam' })).status === 200, 'honeypot should be silently accepted');
    assert((await post({ ...valid, elapsedMs: 50 })).status === 400, 'fast submissions should be rejected');
    assert((await post({ ...valid, email: 'bad' })).status === 422, 'invalid data should be 422');
    const statuses: number[] = [];
    for (let i = 0; i < 7; i++) statuses.push((await post(valid)).status);
    assert(statuses.includes(429), `rate limit not triggered: ${statuses.join(',')}`);
  });

  console.log('\nResponsive, motion & accessibility');
  for (const width of [1920, 1280, 1024, 768, 390, 320]) {
    await check(`no horizontal overflow at ${width}px`, async () => {
      const page = await browser!.newPage({ viewport: { width, height: 900 } });
      for (const route of [...ROUTES, '/missing']) {
        await page.goto(BASE + route, { waitUntil: 'networkidle' });
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        assert(overflow <= 0, `${route} overflows by ${overflow}px`);
      }
      await page.close();
    });
  }

  await check('reduced motion: no intro curtain, content immediately visible', async () => {
    const context = await browser!.newContext({ reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto(BASE + '/', { waitUntil: 'networkidle' });
    assert((await page.locator('#intro').count()) === 0, 'intro should be removed');
    const opacity = await page.locator('#intro-title').evaluate((el) => getComputedStyle(el).opacity);
    assert(opacity === '1', `intro section heading opacity ${opacity}`);
    await context.close();
  });

  await check('pause-motion control pauses animations and persists', async () => {
    const page = await browser!.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(BASE + '/', { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: 'Pause animations' }).first().click();
    assert((await page.evaluate(() => document.documentElement.dataset.motion)) === 'paused', 'not paused');
    await page.reload({ waitUntil: 'networkidle' });
    assert((await page.evaluate(() => document.documentElement.dataset.motion)) === 'paused', 'preference not restored');
    assert((await page.getByRole('button', { name: 'Play animations' }).first().getAttribute('aria-pressed')) === 'true', 'toggle state not restored');
    await page.getByRole('button', { name: 'Play animations' }).first().click();
    await page.close();
  });

  console.log('\nTHE BIG WRONG case study');
  await check('portfolio, home and footer feature THE BIG WRONG and link to its case study', async () => {
    const page = await browser!.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(BASE + '/portfolio', { waitUntil: 'networkidle' });
    assert((await page.getByText('The first chapter').count()) === 0, 'empty state should be hidden');
    const card = page.locator(`main a[href="${GAME_ROUTE}"]`);
    assert((await card.count()) >= 1, 'portfolio card missing');
    await card.first().click();
    await page.waitForURL(BASE + GAME_ROUTE);
    await page.waitForFunction(() => document.title.startsWith('THE BIG WRONG | Case Study'), null, { timeout: 5000 }).catch(() => undefined);
    assert((await page.title()).startsWith('THE BIG WRONG | Case Study'), 'case study did not load client-side');
    await page.goto(BASE + '/', { waitUntil: 'networkidle' });
    assert((await page.locator(`main a[href="${GAME_ROUTE}"]`).count()) >= 1, 'home featured card missing');
    assert((await page.locator(`footer a[href="${GAME_ROUTE}"]`).count()) === 1, 'footer link missing');
    await page.close();
  });

  await check('case study: every image loads and the page carries share and structured data', async () => {
    const page = await browser!.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(BASE + GAME_ROUTE, { waitUntil: 'networkidle' });
    const result = await page.evaluate(async () => {
      const imgs = [...document.querySelectorAll('img')];
      imgs.forEach((img) => (img.loading = 'eager'));
      await Promise.all(
        imgs.map((img) =>
          img.complete && img.naturalWidth ? null : new Promise((r) => ((img.onload = img.onerror = r), setTimeout(r, 10000))),
        ),
      );
      return { total: imgs.length, bad: imgs.filter((i) => !i.naturalWidth).map((i) => i.src) };
    });
    assert(result.total > 40, `only ${result.total} images`);
    assert(result.bad.length === 0, `broken: ${result.bad.join(', ')}`);
    const og = await page.locator('meta[property="og:image"]').getAttribute('content');
    assert(og?.includes('/games/the-big-wrong/'), `og:image ${og}`);
    const ld = await page.locator('script[type="application/ld+json"]').allTextContents();
    assert(ld.some((t) => t.includes('"VideoGame"') && t.includes('LIVETT GAME STUDIOS')), 'VideoGame JSON-LD missing');
    const sitemap = await (await fetch(`${BASE}/sitemap.xml`)).text();
    assert(sitemap.includes(`${GAME_ROUTE}</loc>`), 'sitemap missing case study');
    await page.close();
  });

  await check('case study: game-mode tabs follow the ARIA tabs keyboard pattern', async () => {
    const page = await browser!.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(BASE + GAME_ROUTE, { waitUntil: 'networkidle' });
    const tabs = page.getByRole('tab');
    assert((await tabs.count()) === 6, 'expected six mode tabs');
    await tabs.first().focus();
    await page.keyboard.press('ArrowDown');
    assert((await tabs.nth(1).getAttribute('aria-selected')) === 'true', 'ArrowDown did not select');
    await page.keyboard.press('End');
    assert((await tabs.nth(5).getAttribute('aria-selected')) === 'true', 'End did not select last');
    assert((await page.locator('[role="tabpanel"]:visible').count()) === 1, 'one panel should be visible');
    await page.close();
  });

  await check('case study: full-screen gallery opens, navigates, closes and returns focus', async () => {
    const page = await browser!.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(BASE + GAME_ROUTE, { waitUntil: 'networkidle' });
    const opener = page.locator('#gallery button').first();
    await opener.scrollIntoViewIfNeeded();
    await opener.click();
    const dialog = page.locator('dialog[open]');
    await dialog.waitFor();
    const caption = dialog.locator('[aria-live="polite"]').first();
    const first = await caption.innerText();
    await page.keyboard.press('ArrowRight');
    assert((await caption.innerText()) !== first, 'ArrowRight did not advance');
    await page.keyboard.press('End');
    assert((await caption.innerText()).includes('22 of 22'), 'End did not reach the last image');
    await page.waitForFunction(() => {
      const imgs = [...document.querySelectorAll<HTMLImageElement>('dialog[open] figure img')];
      const img = imgs[imgs.length - 1];
      return !!img && img.complete && img.naturalWidth > 0;
    });
    await page.keyboard.press('Escape');
    await dialog.waitFor({ state: 'detached' }).catch(() => undefined);
    assert((await page.locator('dialog[open]').count()) === 0, 'dialog still open');
    assert(await opener.evaluate((el) => el === document.activeElement), 'focus not returned to opener');
    await page.close();
  });

  await check('case study: content is fully prerendered for no-JS visitors', async () => {
    const context = await browser!.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto(BASE + GAME_ROUTE);
    assert((await page.locator('[role="tabpanel"]:visible').count()) === 6, 'all mode panels should show without JS');
    const text = await page.locator('main').innerText();
    for (const phrase of ['LIVETT GAME STUDIOS', 'Where The Hell Is That?', 'Graham', 'Not yet publicly deployed']) {
      assert(text.includes(phrase), `missing "${phrase}"`);
    }
    await context.close();
  });

  console.log('\nTHE BENCH case study');
  await check('portfolio, home and footer feature THE BENCH and link to its page', async () => {
    const page = await browser!.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(BASE + '/portfolio', { waitUntil: 'networkidle' });
    const card = page.locator(`main a[href="${BENCH_ROUTE}"]`);
    assert((await card.count()) >= 1, 'portfolio card missing');
    assert((await card.first().innerText()).includes('THE BENCH'), 'card should name THE BENCH in text');
    await card.first().click();
    await page.waitForURL(BASE + BENCH_ROUTE);
    await page.waitForFunction(() => document.title.startsWith('THE BENCH'), null, { timeout: 5000 }).catch(() => undefined);
    assert((await page.title()).startsWith('THE BENCH: A Judicial Decision-Making Simulator'), 'THE BENCH page did not load client-side');
    await page.goto(BASE + '/', { waitUntil: 'networkidle' });
    assert((await page.locator(`main a[href="${BENCH_ROUTE}"]`).count()) >= 1, 'home featured card missing');
    assert((await page.locator(`footer a[href="${BENCH_ROUTE}"]`).count()) === 1, 'footer link missing');
    await page.close();
  });

  await check('THE BENCH: every image loads, share image and structured data are present, and the title is never THE JUDGE', async () => {
    const page = await browser!.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(BASE + BENCH_ROUTE, { waitUntil: 'networkidle' });
    const result = await page.evaluate(async () => {
      const imgs = [...document.querySelectorAll('img')];
      imgs.forEach((img) => (img.loading = 'eager'));
      await Promise.all(
        imgs.map((img) =>
          img.complete && img.naturalWidth ? null : new Promise((r) => ((img.onload = img.onerror = r), setTimeout(r, 10000))),
        ),
      );
      return { total: imgs.length, bad: imgs.filter((i) => !i.naturalWidth).map((i) => i.src) };
    });
    assert(result.total > 40, `only ${result.total} images`);
    assert(result.bad.length === 0, `broken: ${result.bad.join(', ')}`);
    assert((await page.locator('h1').innerText()).startsWith('THE BENCH'), 'h1 should be THE BENCH');
    assert(!(await page.locator('main').innerText()).includes('THE JUDGE'), 'page text must not use the logo wording as a title');
    assert((await page.getByRole('link', { name: /play the game/i }).count()) === 0, 'no play link until a verified playUrl is set');
    const og = await page.locator('meta[property="og:image"]').getAttribute('content');
    assert(og?.endsWith('/games/the-bench/the-bench-og.jpg'), `og:image ${og}`);
    const ld = await page.locator('script[type="application/ld+json"]').allTextContents();
    assert(ld.some((t) => t.includes('"VideoGame"') && t.includes('THE BENCH')), 'VideoGame JSON-LD missing');
    await page.close();
  });

  await check('THE BENCH: gallery holds all 22 screenshots, with spoiler and separate-run notes in the viewer', async () => {
    const page = await browser!.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(BASE + BENCH_ROUTE, { waitUntil: 'networkidle' });
    const tiles = page.locator('#gallery button');
    assert((await tiles.count()) === 22, `expected 22 tiles, got ${await tiles.count()}`);
    const opener = tiles.first();
    await opener.scrollIntoViewIfNeeded();
    await opener.click();
    const dialog = page.locator('dialog[open]');
    await dialog.waitFor();
    const seen = new Set<string>();
    for (let i = 0; i < 22; i++) {
      seen.add(await dialog.innerText());
      await page.keyboard.press('ArrowRight');
    }
    const all = [...seen].join('\n');
    assert(seen.size === 22, `viewer showed ${seen.size} distinct images`);
    assert(/14\. Passing sentence\. Captured in a separate playthrough/.test(all), 'screenshot 14 should be flagged as a separate run');
    assert(/15\. The Court of Appeal\. Spoiler/.test(all), 'screenshot 15 should carry a spoiler note');
    assert(/13\. Judicial performance assessment\. Spoiler/.test(all), 'screenshot 13 should carry a spoiler note');
    await page.keyboard.press('Escape');
    await dialog.waitFor({ state: 'detached' }).catch(() => undefined);
    assert(await opener.evaluate((el) => el === document.activeElement), 'focus not returned to opener');
    await page.close();
  });

  await check('THE BENCH: outcome screenshots are veiled until chosen, and the interactive exhibits work', async () => {
    const page = await browser!.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(BASE + BENCH_ROUTE, { waitUntil: 'networkidle' });
    for (const n of ['13', '15', '17']) {
      assert((await page.getByRole('button', { name: new RegExp(`Show screenshot ${n}`) }).count()) === 1, `${n} should be veiled`);
    }
    await page.getByRole('button', { name: /Show screenshot 13/ }).click();
    assert((await page.getByRole('button', { name: /Show screenshot 13/ }).count()) === 0, 'veil did not lift');
    await page.getByRole('button', { name: 'Sustain', exact: true }).click();
    assert((await page.locator('#courtroom').innerText()).includes('Objection sustained.'), 'ruling not entered');
    const second = page.getByRole('button', { name: 'Second statement', exact: true });
    await second.click();
    assert((await second.getAttribute('aria-pressed')) === 'false', 'toggle not pressed off');
    assert((await page.locator('#witnesses thead th').count()) === 3, 'column not hidden');
    await page.close();
  });

  await check('THE BENCH: content is prerendered and describes online features as pending', async () => {
    const context = await browser!.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto(BASE + BENCH_ROUTE);
    const text = await page.locator('main').innerText();
    for (const phrase of ['THE BENCH', 'Every case has two sides.', 'Ten systems,', '11 of the 16 cases', 'Deployment pending', 'not yet been tested against a live production project']) {
      assert(text.toLowerCase().includes(phrase.toLowerCase()), `missing "${phrase}"`);
    }
    await context.close();
  });

  console.log('\nORDER UP! case study');
  await check('portfolio, home and footer feature ORDER UP! and link to its page', async () => {
    const page = await browser!.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(BASE + '/portfolio', { waitUntil: 'networkidle' });
    const card = page.locator(`main a[href="${ORDER_ROUTE}"]`);
    assert((await card.count()) >= 1, 'portfolio card missing');
    assert((await card.first().locator('img[alt="ORDER UP!"]').count()) === 1, 'card should carry the ORDER UP! logo with its name as alt text');
    await card.first().click();
    await page.waitForURL(BASE + ORDER_ROUTE);
    await page.waitForFunction(() => document.title.startsWith('ORDER UP!'), null, { timeout: 5000 }).catch(() => undefined);
    assert((await page.title()) === 'ORDER UP!: A Two-Player Co-op Kitchen Game | LIVETT GAME STUDIOS', `title ${await page.title()}`);
    await page.goto(BASE + '/', { waitUntil: 'networkidle' });
    assert((await page.locator(`main a[href="${ORDER_ROUTE}"]`).count()) >= 1, 'home featured card missing');
    assert((await page.locator(`footer a[href="${ORDER_ROUTE}"]`).count()) === 1, 'footer link missing');
    await page.close();
  });

  await check('ORDER UP!: every image loads with dimensions, only the first is eager, and metadata is complete', async () => {
    const page = await browser!.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(BASE + ORDER_ROUTE, { waitUntil: 'networkidle' });
    const lazy = await page.evaluate(() => {
      const imgs = [...document.querySelectorAll('main img')] as HTMLImageElement[];
      return { eager: imgs.filter((i) => i.loading !== 'lazy').map((i) => i.alt), undimensioned: imgs.filter((i) => !i.getAttribute('width') || !i.getAttribute('height')).length };
    });
    assert(lazy.eager.length === 1 && lazy.eager[0] === 'ORDER UP!', `eager images: ${lazy.eager.join(' | ')}`);
    assert(lazy.undimensioned === 0, `${lazy.undimensioned} images without width/height`);
    const result = await page.evaluate(async () => {
      const imgs = [...document.querySelectorAll('img')];
      imgs.forEach((img) => (img.loading = 'eager'));
      await Promise.all(imgs.map((img) => (img.complete && img.naturalWidth ? null : new Promise((r) => ((img.onload = img.onerror = r), setTimeout(r, 10000))))));
      return { total: imgs.length, bad: imgs.filter((i) => !i.naturalWidth).map((i) => i.src), external: imgs.filter((i) => !i.src.startsWith(location.origin)).map((i) => i.src) };
    });
    assert(result.total > 40, `only ${result.total} images`);
    assert(result.bad.length === 0, `broken: ${result.bad.join(', ')}`);
    assert(result.external.length === 0, `images must be self-hosted: ${result.external.join(', ')}`);
    assert((await page.locator('h1 img').getAttribute('alt')) === 'ORDER UP!', 'h1 should be the ORDER UP! logo');
    assert((await page.locator('iframe').count()) === 0, 'the game must be linked, never framed');
    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
    assert(canonical?.endsWith(ORDER_ROUTE), `canonical ${canonical}`);
    const og = await page.locator('meta[property="og:image"]').getAttribute('content');
    assert(og?.endsWith('/games/order-up/order-up-og.jpg'), `og:image ${og}`);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    assert(description?.startsWith('ORDER UP! by LIVETT GAME STUDIOS'), `description ${description}`);
    const ld = (await page.locator('script[type="application/ld+json"]').allTextContents()).join('');
    assert(ld.includes('"VideoGame"') && ld.includes('ORDER UP!') && ld.includes(ORDER_PLAY_URL), 'VideoGame JSON-LD missing or without the play URL');
    assert(ld.includes('"BreadcrumbList"') && ld.includes('"Portfolio"'), 'breadcrumb JSON-LD missing');
    await page.close();
  });

  await check('ORDER UP!: Play buttons open the live game in a new tab without an opener; the back link returns to the portfolio', async () => {
    const context = await browser!.newContext({ viewport: { width: 1440, height: 900 } });
    await context.route(`${ORDER_PLAY_URL}/**`, (route) => route.fulfill({ contentType: 'text/html', body: '<title>stub</title>' }));
    const page = await context.newPage();
    await page.goto(BASE + ORDER_ROUTE, { waitUntil: 'networkidle' });
    const play = page.getByRole('link', { name: /^Play ORDER UP!/ });
    assert((await play.count()) === 2, `expected Play buttons near the top and the end, got ${await play.count()}`);
    for (let i = 0; i < 2; i++) {
      const link = play.nth(i);
      assert((await link.getAttribute('href')) === ORDER_PLAY_URL, 'wrong play URL');
      assert((await link.getAttribute('target')) === '_blank', 'play link should open a new tab');
      const rel = (await link.getAttribute('rel')) ?? '';
      assert(rel.includes('noopener') && rel.includes('noreferrer'), `rel="${rel}"`);
    }
    await play.first().scrollIntoViewIfNeeded();
    const [popup] = await Promise.all([page.waitForEvent('popup'), play.first().click()]);
    await popup.waitForLoadState();
    assert(popup.url().startsWith(ORDER_PLAY_URL), `popup opened ${popup.url()}`);
    assert((await popup.evaluate(() => window.opener)) === null, 'new tab must not get window.opener');
    await popup.close();
    const back = page.getByRole('link', { name: 'Back to the portfolio' });
    await back.scrollIntoViewIfNeeded();
    await back.click();
    await page.waitForURL(BASE + '/portfolio');
    assert((await page.locator('main').innerText()).includes('ORDER UP!'), 'portfolio did not load');
    await context.close();
  });

  await check('ORDER UP!: gallery holds all 19 screenshots in five groups and the viewer captions them', async () => {
    const page = await browser!.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(BASE + ORDER_ROUTE, { waitUntil: 'networkidle' });
    const groups = await page.locator('#gallery h3').allInnerTexts();
    assert(groups.join('|') === 'The street|In the kitchen|The handbook|When it goes wrong|Closing time', `groups: ${groups.join('|')}`);
    const tiles = page.locator('#gallery li button');
    assert((await tiles.count()) === 19, `expected 19 tiles, got ${await tiles.count()}`);
    const opener = tiles.first();
    await opener.scrollIntoViewIfNeeded();
    await opener.click();
    const dialog = page.locator('dialog[open]');
    await dialog.waitFor();
    const seen = new Set<string>();
    for (let i = 0; i < 19; i++) {
      seen.add(await dialog.innerText());
      await page.keyboard.press('ArrowRight');
    }
    const all = [...seen].join('\n');
    assert(seen.size === 19, `viewer showed ${seen.size} distinct images`);
    assert(all.includes('18. The handbook works on a phone.'), 'phone screenshot caption missing');
    await page.keyboard.press('Escape');
    await dialog.waitFor({ state: 'detached' }).catch(() => undefined);
    assert((await page.locator('dialog[open]').count()) === 0, 'viewer did not close');
    assert(await opener.evaluate((el) => el === document.activeElement), 'focus should return to the opening tile');
    await page.close();
  });

  await check('ORDER UP!: content is prerendered for no-JS visitors and keeps to the stated facts', async () => {
    const context = await browser!.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto(BASE + ORDER_ROUTE);
    const text = await page.locator('main').innerText();
    for (const phrase of ['One of you cooks. The other has the handbook. Talk.', 'Two players,', 'How a shift', 'Thirteen', 'The Graveyard Shift', 'When it', 'Ways to', 'How it', '106 automated unit tests passing', 'Tested in Chrome and Edge', 'best on a computer', 'can use a phone', '28 December 2026']) {
      assert(text.toLowerCase().includes(phrase.toLowerCase()), `missing "${phrase}"`);
    }
    for (const banned of ['Steam', 'PlayStation', 'Xbox', 'App Store', 'Google Play', 'Safari', 'Firefox', 'iPhone']) {
      assert(!text.includes(banned), `page must not mention "${banned}"`);
    }
    await context.close();
  });

  console.log('\nHOUSE EDGE case study');
  await check('portfolio counts 04 titles; portfolio, home and footer feature HOUSE EDGE and link to its page', async () => {
    const page = await browser!.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(BASE + '/portfolio', { waitUntil: 'networkidle' });
    assert(/04 titles/i.test(await page.locator('main').innerText()), 'catalogue count should read 04 titles');
    const card = page.locator(`main a[href="${HOUSE_ROUTE}"]`);
    assert((await card.count()) >= 1, 'portfolio card missing');
    const text = await card.first().innerText();
    assert(/playable now/i.test(text) && text.includes('Three hundred pounds in your pocket.'), 'card status or tagline missing');
    assert((await card.first().locator('img[alt="HOUSE EDGE"]').count()) === 1, 'card should carry the HOUSE EDGE logo');
    await card.first().click();
    await page.waitForURL(BASE + HOUSE_ROUTE);
    await page.waitForFunction(() => document.title.startsWith('HOUSE EDGE'), null, { timeout: 5000 }).catch(() => undefined);
    assert((await page.title()) === 'HOUSE EDGE: A First-Person Casino Sandbox | LIVETT GAME STUDIOS', `title ${await page.title()}`);
    await page.goto(BASE + '/', { waitUntil: 'networkidle' });
    assert((await page.locator(`main a[href="${HOUSE_ROUTE}"]`).count()) >= 1, 'home featured card missing');
    assert((await page.locator(`footer a[href="${HOUSE_ROUTE}"]`).count()) === 1, 'footer link missing');
    await page.close();
  });

  await check('HOUSE EDGE: notice shown, metadata complete, play links open the game in a new tab, back link works', async () => {
    const context = await browser!.newContext({ viewport: { width: 1440, height: 900 } });
    await context.route(`${HOUSE_PLAY_URL}/**`, (route) => route.fulfill({ contentType: 'text/html', body: '<title>stub</title>' }));
    const page = await context.newPage();
    await page.goto(BASE + HOUSE_ROUTE, { waitUntil: 'networkidle' });
    const notices = page.getByRole('note').filter({ hasText: HOUSE_NOTICE });
    assert((await notices.count()) >= 1, 'age and currency notice missing');
    assert(await notices.first().isVisible(), 'notice should be visible');
    assert((await page.locator('h1 img').getAttribute('alt')) === 'HOUSE EDGE', 'h1 should carry the logo');
    assert((await page.locator('h1').innerText()).includes('A First-Person Casino Sandbox'), 'subtitle missing');
    assert((await page.locator('iframe').count()) === 0, 'the game must be linked, never framed');
    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
    assert(canonical?.endsWith(HOUSE_ROUTE), `canonical ${canonical}`);
    const og = await page.locator('meta[property="og:image"]').getAttribute('content');
    assert(og?.endsWith('/games/house-edge/house-edge-og.jpg'), `og:image ${og}`);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    assert(description?.startsWith('Explore HOUSE EDGE, a first-person 3D casino sandbox'), `description ${description}`);
    const ld = (await page.locator('script[type="application/ld+json"]').allTextContents()).join('');
    assert(ld.includes('"VideoGame"') && ld.includes('HOUSE EDGE') && ld.includes(HOUSE_PLAY_URL), 'VideoGame JSON-LD missing');
    const play = page.getByRole('link', { name: /^Play HOUSE EDGE/ });
    assert((await play.count()) === 2, `expected Play buttons in the hero and closing, got ${await play.count()}`);
    for (let i = 0; i < 2; i++) {
      assert((await play.nth(i).getAttribute('href')) === HOUSE_PLAY_URL, 'wrong play URL');
      assert((await play.nth(i).getAttribute('target')) === '_blank', 'play link should open a new tab');
      assert(/noopener/.test((await play.nth(i).getAttribute('rel')) ?? ''), 'play link needs rel=noopener');
    }
    const [popup] = await Promise.all([page.waitForEvent('popup'), play.first().click()]);
    await popup.waitForLoadState();
    assert(popup.url().startsWith(HOUSE_PLAY_URL), `popup opened ${popup.url()}`);
    await popup.close();
    await page.getByRole('link', { name: /How it was built/ }).click();
    await page.waitForFunction(() => location.hash === '#development');
    const back = page.getByRole('link', { name: 'Back to the portfolio' });
    await back.scrollIntoViewIfNeeded();
    await back.click();
    await page.waitForURL(BASE + '/portfolio');
    await context.close();
  });

  await check('HOUSE EDGE: gallery holds 73 screenshots in six groups, "Show all" reveals the rest, every image loads, the viewer browses all 73', async () => {
    const page = await browser!.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(BASE + HOUSE_ROUTE, { waitUntil: 'networkidle' });
    const groups = await page.locator('#gallery h3').allInnerTexts();
    assert(groups.join('|') === 'Arriving|The building|The tables|Machines and draws|People and trouble|Phone, style and extras', `groups: ${groups.join('|')}`);
    const tiles = page.locator('#gallery li button');
    assert((await tiles.count()) === 73, `expected 73 tiles, got ${await tiles.count()}`);
    const visibleBefore = await tiles.evaluateAll((els) => els.filter((el) => (el as HTMLElement).offsetParent !== null).length);
    assert(visibleBefore === 5 + 6 * 5, `expected 35 tiles before Show all, got ${visibleBefore}`);
    const buttons = page.getByRole('button', { name: /^Show all/ });
    assert((await buttons.count()) === 5, `expected 5 Show all buttons, got ${await buttons.count()}`);
    while ((await buttons.count()) > 0) {
      const button = buttons.first();
      await button.scrollIntoViewIfNeeded();
      await button.click();
    }
    assert((await page.getByRole('button', { name: /^Show fewer/ }).first().getAttribute('aria-expanded')) === 'true', 'aria-expanded should be true');
    const visibleAfter = await tiles.evaluateAll((els) => els.filter((el) => (el as HTMLElement).offsetParent !== null).length);
    assert(visibleAfter === 73, `expected 73 visible tiles after Show all, got ${visibleAfter}`);
    const result = await page.evaluate(async () => {
      const imgs = [...document.querySelectorAll('img')];
      imgs.forEach((img) => (img.loading = 'eager'));
      await Promise.all(imgs.map((img) => (img.complete && img.naturalWidth ? null : new Promise((r) => ((img.onload = img.onerror = r), setTimeout(r, 15000))))));
      return { total: imgs.length, bad: imgs.filter((i) => !i.naturalWidth).map((i) => i.src), external: imgs.filter((i) => !i.src.startsWith(location.origin)).map((i) => i.src) };
    });
    assert(result.bad.length === 0, `broken: ${result.bad.join(', ')}`);
    assert(result.external.length === 0, `images must be self-hosted: ${result.external.join(', ')}`);
    const opener = tiles.first();
    await opener.scrollIntoViewIfNeeded();
    await opener.click();
    const dialog = page.locator('dialog[open]');
    await dialog.waitFor();
    const seen = new Set<string>();
    for (let i = 0; i < 73; i++) {
      seen.add(await dialog.innerText());
      await page.keyboard.press('ArrowRight');
    }
    const all = [...seen].join('\n');
    assert(seen.size === 73, `viewer showed ${seen.size} distinct images`);
    assert(all.includes('73. Photo mode') && all.includes('24. The basement. Cash only'), 'captions missing in the viewer');
    await page.keyboard.press('Escape');
    await dialog.waitFor({ state: 'detached' }).catch(() => undefined);
    assert(await opener.evaluate((el) => el === document.activeElement), 'focus should return to the opening tile');
    await page.close();
  });

  await check('HOUSE EDGE: content is prerendered for no-JS visitors (all 73 tiles visible) and never suggests real winnings', async () => {
    const context = await browser!.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto(BASE + HOUSE_ROUTE);
    const text = await page.locator('main').innerText();
    for (const phrase of [HOUSE_NOTICE, 'A LIVETT GAME STUDIOS production', 'Never lost', 'One building, 21 areas', 'Poker with people who bluff', 'Look the part', 'How it', 'five save slots', 'The door is open.', 'Built by Livett Web Designs', '62', 'Named characters, plus 44 regulars']) {
      assert(text.toLowerCase().includes(phrase.toLowerCase()), `missing "${phrase}"`);
    }
    const visible = await page.locator('#gallery li button').evaluateAll((els) => els.filter((el) => (el as HTMLElement).offsetParent !== null).length);
    assert(visible === 73, `no-JS visitors should see all 73 tiles, saw ${visible}`);
    for (const banned of [/real[- ]money (prizes|gambling|casino)/i, /win (real|cash) prizes/i, /award/i, /review/i]) {
      assert(!banned.test(text), `page must not include ${banned}`);
    }
    await context.close();
  });

  await check('all images have alt attributes and explicit dimensions', async () => {
    const page = await browser!.newPage();
    for (const route of ROUTES) {
      await page.goto(BASE + route, { waitUntil: 'networkidle' });
      const bad = await page.$$eval('img', (imgs) =>
        imgs.filter((i) => i.getAttribute('alt') === null || !i.getAttribute('width') || !i.getAttribute('height')).map((i) => i.src),
      );
      assert(bad.length === 0, `${route}: ${bad.join(', ')}`);
    }
    await page.close();
  });
} finally {
  await browser?.close();
  server.kill();
}

console.log(`\n${passes} passed, ${failures} failed`);
process.exit(failures ? 1 : 0);
