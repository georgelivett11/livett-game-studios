# LIVETT GAME STUDIOS — Official Website

The digital flagship of **LIVETT GAME STUDIOS**, an independent game development studio. EST. 2027.

A multi-page, prerendered React + TypeScript site with a bespoke design system drawn from the official logo,
cinematic CSS/SVG motion, a working server-side contact form (Netlify Function + Resend), and a portfolio led by
four featured projects, **THE BIG WRONG**, **THE BENCH**, **ORDER UP!** and **HOUSE EDGE**, each with its own full case-study page.

---

## Contents

1. [Tech stack](#tech-stack)
2. [Getting started](#getting-started)
3. [Scripts](#scripts)
4. [Environment variables](#environment-variables)
5. [Connecting the contact form (Resend)](#connecting-the-contact-form-resend)
6. [Deploying to Netlify](#deploying-to-netlify)
7. [Adding games to the portfolio](#adding-games-to-the-portfolio)
8. [Project structure](#project-structure)
9. [Brand assets](#brand-assets)
10. [SEO, accessibility & performance](#seo-accessibility--performance)
11. [Before launch checklist](#before-launch-checklist)

---

## Tech stack

| Concern | Choice | Why |
| --- | --- | --- |
| UI | React 19 + TypeScript (strict) | Component architecture, type safety |
| Build | Vite 8 | Fast dev server, optimised production bundles |
| Routing | React Router 7 | Real URLs for every page |
| Rendering | **Static prerendering** (`scripts/prerender.ts`) | Every route ships as complete HTML for search engines and social previews, then hydrates |
| Motion | CSS keyframes + SVG, Motion for React (`LazyMotion`) for page transitions, scroll-linked effects and the mobile menu | Smooth transform/opacity animation with a small runtime |
| Styling | CSS Modules + global design tokens | Scoped, maintainable, no runtime CSS-in-JS |
| Fonts | Space Grotesk (display) + Manrope (body), self-hosted via Fontsource | No third-party font requests |
| Contact | Netlify Function → Resend email API | Secrets stay server-side |
| Tests | Vitest (unit) + Playwright (end-to-end) | |

Each page's code loads on its own. The current page's CSS and JS are injected into its prerendered HTML, so pages
appear fully styled before any JavaScript runs. Other pages are fetched in the background once the browser is idle.

---

## Getting started

Requirements: **Node.js 20.19+** (22 recommended) and npm.

```bash
npm install
cp .env.example .env     # optional for local development — see below
npm run dev              # http://localhost:5173
```

The dev server also serves `POST /api/contact` using the same handler as production, so the form works locally.
Without email credentials the endpoint validates the submission and then returns the form's failure message. It
never pretends to succeed.

---

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload and local contact API |
| `npm run build` | Type-check, build client + SSR bundles, prerender every route, write `sitemap.xml`, `robots.txt`, `404.html` and `_headers` into `dist/` |
| `npm run preview` | Serves `dist/` locally the way Netlify does (clean URLs, real 404 status, compression, contact API) on http://localhost:4173 (set `SERVE_DIR` to preview another folder, e.g. an extracted deployment ZIP) |
| `npm run typecheck` | TypeScript checks for app and tooling |
| `npm run lint` | ESLint |
| `npm test` | Unit tests: validation and the contact handler (21 tests) |
| `npm run test:e2e` | End-to-end browser checks against the production build (run `npm run build` first; needs Playwright with Chromium available) |
| `npm run assets:logo` | Regenerate optimised logo files from the master artwork |
| `npm run assets:icons` | Regenerate favicon PNGs + web manifest from `public/favicon.svg` |
| `npm run assets:og` | Re-render the Open Graph share image (needs Playwright) |

---

## Environment variables

All variables are read **server-side or at build time only**. Nothing secret is ever bundled into browser JavaScript.

| Variable | Required | Purpose |
| --- | --- | --- |
| `SITE_URL` | Recommended | Canonical origin without trailing slash, e.g. `https://www.example.com`. Used for canonical tags, Open Graph URLs, sitemap and robots.txt. On Netlify, the built-in `URL` variable is used automatically if this is not set. |
| `RESEND_API_KEY` | For email | Resend API key. |
| `CONTACT_TO_EMAIL` | For email | Inbox that receives enquiries. Comma-separate for multiple recipients. |
| `CONTACT_FROM_EMAIL` | For email | Verified sender, e.g. `LIVETT GAME STUDIOS Website <no-reply@your-domain.com>` |

See `.env.example`. Never commit a real `.env`.

---

## Connecting the contact form (Resend)

The form posts JSON to `/api/contact`, which is served by `netlify/functions/contact.ts`. The function:

- accepts `POST` only (405 otherwise), requires `application/json` (415) and a same-origin `Origin` header (403)
- caps body size (413) and re-validates every field on the server (422 with field errors)
- silently discards honeypot submissions and rejects implausibly fast ones
- rate-limits at two layers: Netlify's platform rule (10 requests/minute per IP, declared in the function's `config`) plus an in-memory limiter (5 messages per 10 minutes per IP per warm instance)
- HTML-escapes everything in the notification email and rejects line breaks in the subject (no header injection)
- sets `reply_to` to the sender, so replying from your inbox answers the visitor directly
- logs only status codes, never names, emails or message content
- returns success **only** when Resend confirms the email was accepted

### Setup steps

1. Create a free account at **https://resend.com**.
2. **Add and verify your domain:** Resend → *Domains* → *Add domain*, then add the DNS records it shows (SPF/DKIM) at your DNS provider. Wait for the status to show *Verified*.
   - Before your domain is verified, Resend only allows sending *from* `onboarding@resend.dev` *to* the email address on your Resend account. That's useful for a first test.
3. **Create an API key:** Resend → *API Keys* → *Create API key*. *Sending access* is enough.
4. **Add environment variables in Netlify:** *Site configuration → Environment variables*:
   - `RESEND_API_KEY` = your key
   - `CONTACT_TO_EMAIL` = the studio inbox
   - `CONTACT_FROM_EMAIL` = `LIVETT GAME STUDIOS Website <no-reply@your-verified-domain>`
5. **Redeploy** the site so the function picks up the variables.
6. Submit a test enquiry on `/contact` and confirm it arrives. Delivery errors appear in Netlify → *Logs → Functions* (status codes only) and in Resend → *Logs*.

> **Status:** the integration is implemented and covered by automated tests with a mocked provider. Real email
> delivery could not be verified during development because no Resend credentials were available.

**Optional public email.** To also show an email address on the contact page, set `publicEmail` in
`src/config/site.ts`.

---

## Deploying to Netlify

**Full step-by-step publishing guide: [`DEPLOYMENT.md`](DEPLOYMENT.md).** It covers Git deployment, the Netlify CLI,
manual drag-and-drop with the deployment ZIP, environment variables and activating the contact form.

> **Important:** a manual drag-and-drop upload of the built `dist/` folder publishes the static site only. The
> contact form's Netlify Function is **not** included that way. Deploy from Git or with
> `npx netlify-cli deploy --build --prod` to get a working contact form.

The repository includes `netlify.toml`, so no extra configuration is needed.

1. Push this project to a Git repository (GitHub, GitLab or Bitbucket).
2. In Netlify: *Add new site → Import an existing project*, then choose the repository.
3. Netlify reads the build settings from `netlify.toml`: build command `npm run build`, publish directory `dist`, functions in `netlify/functions`, Node 22.
4. Add the environment variables above, then deploy.
5. Add your custom domain under *Domain management*, then set `SITE_URL` to it and redeploy so canonical URLs use the final domain.

What gets deployed:

- `/`, `/about`, `/portfolio`, `/portfolio/the-big-wrong`, `/contact`, `/privacy-policy` and `/cookie-policy` as prerendered HTML served at clean URLs
- any unknown URL serves the designed `404.html` with a real **404** status
- `_headers` applies a strict Content-Security-Policy (inline scripts allowed only by hash), `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` and long-term caching for hashed assets

---

## Adding games to the portfolio

The portfolio is driven entirely by data in `src/data/games.ts`. If `games` is ever an empty array, the portfolio
shows its designed "first chapter" state.

### THE BIG WRONG (featured case study)

- **Data:** `src/data/games/the-big-wrong.ts` holds the catalogue entry (credited to LIVETT GAME STUDIOS, marked
  `featured`) and the 22 screenshots with their alt text and captions. All long-form copy for the case study lives in
  `src/case-studies/the-big-wrong/content.ts` and is taken from the documentation in the supplied portfolio package.
- **Page:** `src/case-studies/the-big-wrong/` contains the case-study page (hero, game modes, multiplayer,
  characters, Graham, mechanics, technology and gallery). `GameDetailPage` renders it for any game with
  `caseStudy: 'the-big-wrong'`; other games use the standard detail page.
- **Gallery:** `src/components/gallery/Lightbox.tsx` is a reusable full-screen viewer built on a native `<dialog>`.
  It supports keyboard (arrows, Home, End, Escape), swipe, thumbnails, and returns focus to the image that opened it.
- **Featured placement:** `FeaturedGameCard` appears at the top of `/portfolio`, below the portfolio preview on the
  home page, and as a link under *Portfolio* in the footer.
- **Images:** the optimised WebP files in `public/games/the-big-wrong/` are generated from the package's PNG
  originals. To regenerate them, unzip the package and run:

  ```bash
  node scripts/build-game-assets.mjs <unzipped-package>/the-big-wrong <path-to-official-logo.webp>
  ```

  Each screenshot is written at 960 px and 1920 px wide. The script also produces the title-screen hero, the Graham
  cut-out, the logo sizes and the 1200×630 share image.
- **Keep it honest:** the page states the project's real status. Online cross-device multiplayer is not yet verified
  against a live Supabase project, and the game is not publicly deployed. Update `VERIFICATION`, `NEXT_MILESTONES`
  and the status copy in `content.ts` when that changes, and add a play link only once a real public URL exists.

### THE BENCH (featured case study)

- **Data:** `src/data/games/the-bench.ts` holds the catalogue entry and all 22 screenshots with the pack's captions
  (short captions in overlays and the viewer, long captions as alt text). Screenshots 13, 15 and 17 carry spoiler
  notes and 14 and 15 are marked as captured in separate playthroughs, so they are never presented as one case.
  The long-form copy is in `src/case-studies/the-bench/content.ts`, taken from the supplied portfolio pack.
- **Page:** `src/case-studies/the-bench/` contains the page: hero, introduction, the ten gameplay systems, the
  investigation, the courtroom, judgment, sentencing, appeals, the press, the career, technical development and the
  gallery. It includes an interactive statement comparison and an objection ruling built from genuine in-game text,
  and veils outcome screenshots (13, 15, 17) until the visitor chooses to see them. It uses the game's own palette
  and type (Playfair Display and Cormorant Garamond, self-hosted via `@fontsource-variable`).
- **Logo:** the supplied logo artwork reads "THE JUDGE", which is not the game's title, and the in-game emblem
  carries part of that lettering. The site always names the game **THE BENCH** in text and shows the artwork only
  inside the genuine title-screen screenshot (01), directly above the correct title. No logo file is copied or altered.
- **Play link:** none is shown, because no public URL has been verified. Set `playUrl` in `the-bench.ts` to a live
  address and the "Play the game" buttons appear on the page (hero and closing section) and in the structured data.
- **Status:** the Supabase backend (accounts, cloud saves, server-side marking, optional AI witness interviews) is
  described as *deployment pending* throughout, because it has not been tested against a live production project.
  Update the status copy in `content.ts` and `Architecture.tsx` once it has.
- **Images:** generated from the pack's PNG screenshots with

  ```bash
  node scripts/build-bench-assets.mjs <unzipped-pack>/THE-BENCH-PORTFOLIO-PACK
  ```

  Each screenshot is written at 960 px and 1440 px wide (WebP). The 1200×630 share image is cropped from the
  courtroom screenshot (10), not from the title screen, so the logo wording never appears as the title in link previews.

### ORDER UP! (featured case study)

- **Data:** `src/data/games/order-up.ts` holds the catalogue entry, the play URL
  (`https://order-up-kitchen.netlify.app`) and all 19 screenshots with the pack's captions and alt text, in five
  gallery groups. The page copy is in `src/case-studies/order-up/content.ts`. Emergencies and modes are described only
  where the pack or its screenshots show what they do; the rest are listed by name.
- **Page:** `src/case-studies/order-up/` contains the page: hero, overview, "Two players, two halves" (screenshots 03
  and 04, taken at the same moment), how a shift works, the thirteen restaurants, emergencies, ways to play, how it was
  built, the gallery and a closing section. "Play ORDER UP!" buttons in the hero and closing section open the game in
  a new tab (`rel="noopener noreferrer"`). The game is linked, never framed, so the Content Security Policy is unchanged.
- **Theme:** the card accent `diner` and the page use the game's palette (tomato red, golden yellow, cream, teal, deep
  navy). Small text only sits on navy, deep teal or cream; contrast ratios are listed at the top of the CSS module.
- **Images:** copied unchanged from the pack's `web/` and `brand/` folders into `public/games/order-up/`
  (landscape 960/1920 px, phone 585/1170 px, logo 640/1186 px, share image 1200×630). Only the hero logo is loaded
  eagerly; every other image is lazy-loaded with explicit dimensions.
- **Claims:** testing is stated as Chrome and Edge only, with 106 automated unit tests passing, as supplied. The page
  says the operator is best on a computer and the specialist can use a phone.

### HOUSE EDGE (featured case study)

- **Data:** `src/data/games/house-edge.ts` holds the catalogue entry, the play URL
  (`https://house-edge-game.netlify.app`), the required notice and all 73 screenshots with the pack's captions and alt
  text, in six gallery groups. The page copy is in `src/case-studies/house-edge/content.ts`, taken from the pack only.
- **Page:** `src/case-studies/house-edge/` follows the structure of THE BENCH page: hero, introduction with a project
  file and key figures, an index of the nine numbered sections, the sections themselves, how it was built, the gallery
  and a closing section. "Play HOUSE EDGE" opens the game in a new tab; the game is linked, never framed.
- **Notice:** "HOUSE EDGE is a work of fiction for players aged 18 and over. It uses in-game currency only. No real
  money can be spent, won or withdrawn." appears in the hero and the closing section. Never describe the game as real
  gambling or suggest that anything real can be won.
- **Gallery:** with JavaScript, each group longer than six screenshots shows six and a "Show all" button
  (`aria-expanded`); without JavaScript every screenshot is shown. The full-screen viewer always moves through all 73.
- **Status:** a new `playable` release status reads "Playable now". The card accent `casino` uses casino gold
  `#f0b534` and deep purple `#2a1149`; contrast ratios are listed at the top of the CSS module.
- **Images:** copied unchanged from the pack's `for-the-website/games/house-edge` folder into
  `public/games/house-edge/` (screenshots at 960 and 1440 px, cover 1280×720, logo 640×357, share image 1200×630).

### Case-study pages and code splitting

Bespoke case studies are registered in `src/case-studies/registry.ts`, keyed by the game's `caseStudy` value. Each
is a separate lazy chunk: visiting one case study never downloads another's code or styles. To add one, create
`src/case-studies/<key>/`, add the key to `CaseStudyKey` in `src/types/game.ts`, register it in `registry.ts`, and add
its entry module to `CASE_STUDY_SOURCES` in `scripts/prerender.ts` (the build fails if you forget).

### Adding another game

1. Put artwork in `public/games/<slug>/`, e.g. `cover.webp` (4:5), `hero.webp` (16:9 or wider) and screenshots. WebP or AVIF, sized appropriately.
2. Add an entry to `src/data/games.ts`:

```ts
import type { Game } from '../types/game';

export const games: Game[] = [
  {
    slug: 'your-game',
    title: 'Your Game',
    studio: 'LIVETT GAME STUDIOS',
    tagline: 'One line that makes people want to play.',
    description: 'First paragraph…\n\nSecond paragraph…',
    genres: ['Action', 'Adventure'],
    platforms: ['PC', 'PlayStation 5'],
    status: 'in-development', // 'announced' | 'in-development' | 'feature-complete' | 'early-access' | 'released'
    releaseDate: '2028',
    cover: { src: '/games/your-game/cover.webp', alt: 'Describe the artwork', width: 800, height: 1000 },
    hero: { src: '/games/your-game/hero.webp', alt: 'Describe the artwork', width: 1920, height: 1080 },
    screenshots: [],
    trailerUrl: 'https://www.youtube.com/watch?v=…',
    storeLinks: [{ label: 'Steam', href: 'https://store.steampowered.com/app/…' }],
    accent: 'violet', // 'cyan' | 'violet' | 'sunset' | 'brass' | 'diner' | 'casino'
  },
];
```

3. `npm run build`. Each game gets a card (featured games get the large spotlight card) and a prerendered page at
   `/portfolio/<slug>` with its own title, description, sitemap entry and structured data.

**News or development updates later:** follow the same pattern. Add a typed data file in `src/data/`, a page in
`src/pages/`, a lazy entry in `src/routes/pages.ts`, a `<Route>` in `src/App.tsx`, and its metadata in
`src/config/routes.ts` (plus its page module in `PAGE_SOURCES` in `scripts/prerender.ts`). No CMS is needed until
publishing volume calls for one.

---

## Project structure

```
brand-source/          Master logo artwork (as supplied)
netlify/functions/     contact.ts — production endpoint (POST /api/contact)
server/                Platform-agnostic contact handler, email template, Node adapter (+ tests)
scripts/               prerender, Netlify-like preview server, intro curtain, e2e suite, asset generators
public/                Static assets: brand logos, icons, OG image, manifest, games/the-big-wrong/, games/the-bench/, games/order-up/ and games/house-edge/ artwork
src/
  components/          animations · brand · buttons · footer · forms · gallery · layout · legal · navigation · portfolio
  config/              site.ts (central config) · routes.ts (SEO metadata) · navigation.ts
  context/             MotionPreference (pause-motion control + reduced-motion)
  case-studies/        registry.ts (lazy case-study pages) · the-big-wrong/ · the-bench/ · order-up/ · house-edge/ — bespoke pages, copy (content.ts) and interactive sections
  data/                games.ts + games/the-big-wrong.ts + games/the-bench.ts (portfolio content)
  hooks/               useInView · usePointerParallax · useRouteMeta
  lib/                 contact.ts — validation shared by browser and server (+ tests)
  pages/               Home · About · Portfolio · GameDetail · Contact · PrivacyPolicy · CookiePolicy · NotFound
  routes/              Route-level code splitting that works with prerender + hydration
  sections/            Home page sections and shared sections (PageHero, ContactCta)
  styles/              tokens.css · base.css · utilities.css
  types/               game.ts — portfolio content model
```

---

## Brand assets

- **Logo:** the supplied artwork is kept unaltered in `brand-source/`. `npm run assets:logo` trims only the outer
  white margin and exports AVIF/WebP at 360, 720 and 1440px (ratio 720×307 preserved), plus a JPEG for structured
  data. On dark surfaces the logo always sits on a dedicated white "plaque" with a hairline spectrum border, so its
  white field reads as intentional.
- **Secondary icon:** `public/favicon.svg` is a separate mark built from the logo's four-point spark and orbit. It is
  not a redraw of the logo.
- **Palette & gradients:** defined once in `src/styles/tokens.css` (`--c-*`, `--g-1`…`--g-4`, `--g-spectrum`).
- **Typography:** Space Grotesk for display and labels, Manrope for reading text.

---

## SEO, accessibility & performance

**SEO**
- Unique title, description and canonical tag on every page
- Open Graph and Twitter card tags with a branded 1200×630 share image
- JSON-LD (`Organization`, `WebSite`, `WebPage` + breadcrumbs) built only from genuine information
- `sitemap.xml` and `robots.txt` generated at build time from the configured domain

**Accessibility (target: WCAG 2.2 AA)**
- Semantic landmarks, one `h1` per page, skip link, visible focus styles
- Labelled form fields, errors linked with `aria-describedby`, error count announced, focus moves to the first invalid field, and success/failure are announced
- Mobile menu with `aria-expanded`, Escape to close, background made `inert`, focus returned to the toggle
- Route changes announced and focus moved to the main content
- `prefers-reduced-motion` respected throughout, plus a visible **Pause motion** control (header, mobile menu and footer) that stops all decorative animation and remembers the choice
- Text contrast checked against every gradient it sits on (gradient overlays are deepened where needed)

**Measured results.** Lighthouse 12, local production preview with compression, December 2026:

| Page | Mobile (perf / a11y / best practices / SEO) | Desktop |
| --- | --- | --- |
| Home | 99 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| Portfolio | 98 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| THE BIG WRONG case study | 96 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| About, Contact, Privacy, Cookies | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| THE BENCH case study ¹ | 88 / 100 / 100 / 100 | 99 / 100 / 100 / 100 |
| ORDER UP! case study ¹ | 99 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |

¹ Measured later on the uncompressed local preview server (`scripts/serve.ts`), where THE BIG WRONG case study
scored 84 for mobile performance in the same run, so the mobile performance figures are not directly comparable
with the rows above.

Real-world scores will vary with network conditions and hosting.

---

## Before launch checklist

- [ ] Set `SITE_URL` to the final domain and redeploy
- [ ] Configure Resend (verified domain, API key) and the three email variables, then send a real test enquiry
- [ ] Confirm the items marked **"To be confirmed"** in the Privacy Policy (legal entity name, registered address, company number / ICO registration, inbox provider, retention period, international transfer mechanism, optional privacy contact email), and have the policy reviewed by a qualified adviser
- [ ] Add genuine social profiles to `siteConfig.social` (footer links appear automatically)
- [ ] Optionally add a public contact email in `siteConfig.publicEmail`
