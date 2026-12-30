# Publishing LIVETT GAME STUDIOS on Netlify

This guide covers the two delivery files and the three ways to publish the site.

| File | What it is | Use it for |
| --- | --- | --- |
| `LIVETT-GAME-STUDIOS-SOURCE-CODE.zip` | The complete project: source code, assets, Netlify Function, configuration and documentation. No `node_modules`, no build output. | Developing the site, and **every deployment method that includes the contact form** (Methods A and B) |
| `LIVETT-GAME-STUDIOS-NETLIFY-DEPLOY.zip` | The finished, prerendered website, i.e. the contents of `dist/`, with `index.html` at the root of the ZIP. | Netlify **manual drag-and-drop** (Method C) |

---

## ⚠️ Read this first: the contact form and drag-and-drop

The contact form sends email through a **Netlify Function** (`netlify/functions/contact.ts`). It's server code that
Netlify must bundle and run, and it is **not** part of the static website files.

- **Drag-and-drop (Method C) only uploads static files.** The site, all pages, images, the 404 page and the security
  headers will work, but **the contact form will not**. `/api/contact` will not exist, and visitors who submit the
  form will see *"We couldn't submit your message just now. Please try again."*
- To publish the site **with a working contact form**, use **Method A (Git, recommended)** or **Method B (Netlify CLI)**.
  Both build the site and deploy the function together.

You can start with drag-and-drop to get the site online quickly, then switch the same Netlify project to Method A or B
later. Your URL stays the same.

---

## Method A: Connect a Git repository (recommended; includes the contact form)

1. Unzip `LIVETT-GAME-STUDIOS-SOURCE-CODE.zip` and push the `livett-game-studios` folder to a new GitHub, GitLab or
   Bitbucket repository. Never commit a `.env` file. The included `.gitignore` already excludes it.
2. Sign in at **https://app.netlify.com** → **Add new project** (older dashboards say *Add new site*) → **Import an existing project** → choose your Git provider and the repository.
3. Netlify reads `netlify.toml` and fills in the settings. Leave them as they are:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Functions directory: `netlify/functions`
4. Before the first deploy, add the environment variables (see [Environment variables](#environment-variables)).
5. Click **Deploy**. Every future `git push` redeploys automatically.

On Netlify's own build servers, the site address is filled in automatically from Netlify's `URL` variable. You only
need `SITE_URL` once you use a custom domain.

## Method B: Netlify CLI from your computer (includes the contact form)

Requires Node.js 22 (20.19+ works).

```bash
# inside the unzipped livett-game-studios folder
npm install
npx netlify-cli login                      # opens the browser to authorise
npx netlify-cli deploy --build --prod      # first run asks you to create or link a project
```

`--build` runs the production build defined in `netlify.toml`. It uploads `dist/` **and** bundles and uploads the
contact function. Add the environment variables in the Netlify dashboard (below) and run the deploy command again so
they take effect.

Before building, set `SITE_URL` in a `.env` file in the project folder (copy `.env.example`), so canonical links and
the sitemap use your real address.

## Method C: Manual drag-and-drop with the deployment ZIP (static only, no contact form)

The deployment ZIP was built for the address **`https://livett-game-studios.netlify.app`**. Canonical links,
social-share tags, `sitemap.xml` and `robots.txt` point there. (See [Site address](#site-address) if you need a
different address.)

**First upload**

1. Sign in at **https://app.netlify.com**. Sign in *before* uploading; anonymous drops are temporary.
2. Unzip `LIVETT-GAME-STUDIOS-NETLIFY-DEPLOY.zip`. You get a folder whose top level contains `index.html`, `404.html`,
   `_headers`, `robots.txt`, `sitemap.xml` and the `about/`, `assets/`, `brand/`, `contact/`, `cookie-policy/`, `games/`,
   `og/`, `portfolio/` and `privacy-policy/` folders.
3. Go to **Add new project → Deploy manually** (or open **https://app.netlify.com/drop**).
4. Drag the **extracted folder** (the one containing `index.html`) onto the upload area. The drop area may also accept
   the ZIP file itself; dragging the extracted folder is the reliable method.
5. When the upload finishes, Netlify gives the project a random name. Open **Project configuration → General →
   Project details → Change project name** and enter **`livett-game-studios`**, so the address becomes
   `https://livett-game-studios.netlify.app`. If that name is already taken, pick another and rebuild (see
   [Site address](#site-address)).

**Updating later:** open the project → **Deploys** → drag the new extracted folder onto the *"drag and drop your
project output folder here"* area.

**What works with drag-and-drop:** all seven pages and the THE BIG WRONG, THE BENCH, ORDER UP! and HOUSE EDGE case studies at clean URLs
(`/about`, `/portfolio`, `/portfolio/the-big-wrong`, `/portfolio/the-bench`, …), the screenshot galleries, the designed 404 page with
a real 404 status, images, fonts, favicon, share image, `sitemap.xml`, `robots.txt`, and the security and caching
headers from `_headers`.
**What doesn't:** the contact form (see the warning above).

---

## Environment variables

Add these at **Project configuration → Environment variables → Add a variable**. Keep each variable available to
**Builds** and **Functions** (the default "all scopes" is correct). Values are entered in Netlify only, never in the
code.

| Key | Example value | Needed for |
| --- | --- | --- |
| `RESEND_API_KEY` | `re_…` (from Resend) | Contact form |
| `CONTACT_TO_EMAIL` | the inbox that should receive enquiries | Contact form |
| `CONTACT_FROM_EMAIL` | `LIVETT GAME STUDIOS Website <no-reply@your-domain.com>` | Contact form |
| `SITE_URL` | `https://www.your-domain.com` | Only once you use a custom domain (Methods A/B fall back to Netlify's `URL`) |

After adding or changing variables, **trigger a new deploy** (Deploys → Trigger deploy → Deploy project, or push a
commit, or rerun the CLI command). Running functions only pick up variables from a new deploy.

## Activating the contact form (Resend)

1. Create an account at **https://resend.com**.
2. **Domains → Add domain.** Enter the domain you will send from and add the DNS records Resend shows (SPF/DKIM) at
   your domain registrar or DNS host. Wait until Resend shows **Verified**.
   - *Testing before you own a domain:* Resend lets an unverified account send **from** `onboarding@resend.dev` **to
     the email address of your Resend account only**. For a test, set `CONTACT_FROM_EMAIL` to
     `LIVETT GAME STUDIOS Website <onboarding@resend.dev>` and `CONTACT_TO_EMAIL` to your Resend account email.
3. **API Keys → Create API key** with *Sending access*. Copy it once into Netlify as `RESEND_API_KEY`. Don't paste
   it anywhere else.
4. Set `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL` in Netlify. The *from* address must use your verified domain.
5. Redeploy using **Method A or B**.
6. Check the function is live: open `https://<your-site>/api/contact` in a browser.
   - A short reply containing **`"Method not allowed."`** → the function is deployed. ✅
   - **The LIVETT 404 page** → the function was not deployed. You used drag-and-drop or the functions directory
     wasn't picked up. Redeploy with Method A or B.
7. Send a real enquiry from `/contact`. You should see the success message, and the email arrives with *Reply-To*
   set to the visitor.
8. If it fails, look at **Netlify → Logs → Functions → contact** (only status codes are logged, by design) and at
   **Resend → Logs**. The usual causes are a missing variable (the function answers 503), an unverified sending
   domain, or a *from* address outside the verified domain.

Spam protection is already active: a hidden honeypot field, a minimum fill time, server-side validation, same-origin
checks, and rate limits (Netlify platform rule: 10 requests per minute per IP; in-function limit: 5 messages per
10 minutes).

## Site address

The deployment ZIP's canonical links and sitemap point to `https://livett-game-studios.netlify.app`. To build for any
other address (a different Netlify name or your custom domain):

```bash
# in the source project
cp .env.example .env        # then edit SITE_URL=https://your-address (no trailing slash)
npm install
npm run build               # the new publish folder is dist/
```

Then drag the **`dist` folder** into Netlify (Method C), or use Method A/B. With Methods A and B, set `SITE_URL` in
Netlify's environment variables instead.

## Custom domain

**Domain management → Add a domain** in Netlify, follow the DNS instructions, and let Netlify issue the free HTTPS
certificate. Then set `SITE_URL` to the new domain and redeploy, so canonical links, social-share tags and the sitemap
use it.

## Still to configure after deployment

- [ ] Email delivery: Resend account, verified domain and the three variables. Not yet tested with real
      credentials.
- [ ] Deploy with Method A or B if the contact form should work.
- [ ] Final domain and `SITE_URL`.
- [ ] Privacy Policy items marked **"To be confirmed"** (legal entity, address, registration numbers, inbox provider,
      retention period, international transfers). Have the policy reviewed by a qualified adviser.
- [ ] Optional: social profile links and a public email address (`src/config/site.ts`).
- [ ] Optional: submit `https://<your-domain>/sitemap.xml` in Google Search Console.
