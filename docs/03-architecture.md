# 03 — Architecture

> **Changed in PATCH-16.** This repo is the **website only**. The MedSophia app is its own repo and its own deploy
> (`shaikh-dotcom/Maa42`, live at https://medsophia-maa42.onrender.com/). Earlier docs and patch files (PATCH-00, -03, -13)
> that talk about `/app` or `apps/medsophia` describe the old single-site layout and are kept as history.

## 1. Two repos, two deploys, linked by one URL
```
https://maa42.com/                       → this repo (apps/web): marketing site + its small Node server
https://maa42.com/api/leads              → this repo (apps/web/server): the contact / early-access forms
https://medsophia-maa42.onrender.com/    → the app repo (shaikh-dotcom/Maa42): the product, login, Sophia, MaterniBot
```
The website only **links** to the app: `config.appUrl` (`apps/web/src/content/config.ts`), set with `VITE_APP_URL`. When the app moves
to its own domain (for example `https://app.maa42.com/`), change that one variable and rebuild. Nothing else in this repo knows
where the app is.

## 2. Build & serve model
- `apps/web` → `vite build` + `vite build --ssr` + `scripts/prerender.mjs` → `apps/web/dist`: one prerendered HTML file per page and
  language (`/safety` → `safety/index.html`, `/bn/safety` → `bn/safety/index.html`), `404.html`, `sitemap.xml`, `robots.txt`.
- `apps/web/server/index.ts` is bundled by esbuild to `apps/web/dist-server/server.cjs` (outside `dist/`, so the bundle and its source
  map are never served). `npm start` runs it. It serves `dist/` (unknown URLs get `404.html` with status 404) and `POST /api/leads`.
  One Node service, one domain, no CORS: the forms are same-origin.
- The app has its own build and server in its own repo. Nothing from it is built or served here.

## 3. Dev model
- `npm run dev` runs both: Vite at `:5173` and the forms server at `:3000`. Vite proxies `/api` → `:3000`.
- `npm run dev:web` / `npm run dev:server` run one of them. Without `LEADS_WEBHOOK_URL`, the dev server prints each lead to the console.
- To try the real "Open the app" flow against a local copy of the app, run the app from its repo and set
  `VITE_APP_URL=http://localhost:<port>/` in `apps/web/.env`.

## 4. Keeping the website and the app in step
The website describes the app (Sophia, tracker, Care Circle, MaterniBot, safety wording, FAQ). Those pages carry a comment such as
"Must match apps/medsophia (…)". **`apps/medsophia/…` in those comments now means the root of the app repo** (for example
`SophiaScreen.tsx`, `server.ts`). When the app changes, re-check the page named in the comment. Form fields live in
`apps/web/server/leads.ts` and `apps/web/src/content/*/contact.ts`: change both together.

## 5. Web app structure (`apps/web/src`)
```
components/ui/      primitives (Button, Card, Tabs, SectionHeading…)       ← PATCH-01
components/layout/  Header, Footer, EmergencyStrip, MobileMenu             ← PATCH-02
components/home/    hero, tabs, bento… (page-specific blocks)
components/product/  per-feature blocks, PhoneFrame, TriageGauge
pages/              one file per route (see routes.ts)
content/            ALL copy & data (site.ts, home.ts, faq.ts, team.ts, recognition.ts, …)
lib/                seo, analytics, forms, i18n
styles/             tokens.css, index.css
routes.ts           the sitemap + which patch builds each page
```
**Content-gating rule:** sections for things that may not exist yet (team photos, testimonials, recognition, stories, user count) are rendered from arrays in `content/`. **Empty array ⇒ component returns `null`.** Entries must carry `source` and `consentRef` fields; reviewers reject entries without them.

## 6. Forms & data (PATCH-10, moved in PATCH-16)
`POST /api/leads` on the website's Express server (`apps/web/server/leads.ts`): validate (zod or hand-rolled), honeypot, per-IP rate-limit, then hand to a `LeadStore` adapter (`webhook` via `LEADS_WEBHOOK_URL`, `console` for dev). Store only: email, role, country, language, consent timestamp, optional org/message. **Never health data.**

## 7. Environment variables
| Var | Where | Purpose |
|---|---|---|
| `LEADS_WEBHOOK_URL` | website server | Where early-access / contact forms are sent (JSON POST, must answer 2xx). Empty in production = forms report an error |
| `TRUST_PROXY_HOPS` | website server | Reverse proxies in front (Render: `1`), so the rate limit sees each visitor's IP |
| `PORT` | website server | Default 3000 (Render sets it) |
| `VITE_APP_URL` | website build | Where "Open the app" goes. Default `https://medsophia-maa42.onrender.com/` |
| `VITE_SITE_URL` | website build | Public origin for canonical, `hreflang` and Open Graph URLs (default `https://maa42.com`) |
| `VITE_BN_PREVIEW` | website build (reviewers only) | `true` puts unreviewed Bangla in a build. Never on production (docs/translation-review.md) |
| `VITE_ANALYTICS_*` | website build | Privacy-friendly analytics (PATCH-13) |

`VITE_*` values are read at build time and are public. The app's own variables (`GROQ_API_KEY`, Firebase, MaterniBot…) belong to the
app repo, not here.

## 8. Security & privacy notes
- Health data and Firestore rules belong to the app repo. The website stores none: forms take contact details only.
- CSP / security headers set in the website's Express server (PATCH-15). Fonts are self-hosted so no Google Fonts requests.
- No third-party trackers before consent; prefer cookieless analytics.
