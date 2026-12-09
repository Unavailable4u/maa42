# 03 — Architecture

## 1. One repo, two apps, one site
```
https://maa42.com/           → apps/web      (marketing, static pages, SEO)
https://maa42.com/app/       → apps/medsophia (the product, SPA + PWA, login)
https://maa42.com/api/*      → apps/medsophia/server.ts (Express: Sophia chat, summaries, MaterniBot proxy, later /api/leads)
```
The owner wants the MedSophia frontend to be **part of the website**; this layout does that literally while keeping the SEO-friendly marketing site separate from the logged-in SPA.

## 2. Build & serve model (v1: single Node service)
- `apps/web` → `vite build` + `vite build --ssr` + `scripts/prerender.mjs` (PATCH-13) → `apps/web/dist`: one prerendered HTML file per page and language (`/safety` → `safety/index.html`, `/bn/safety` → `bn/safety/index.html`), `404.html`, `sitemap.xml`, `robots.txt`. Served at `/`; the browser hydrates each page. Unknown URLs get `404.html` with status 404.
- `apps/medsophia` → `vite build` with **`base: '/app/'`** → `apps/medsophia/dist` (served at `/app/`, fallback to its own `index.html`).
- The existing Express server (`apps/medsophia/server.ts`) becomes the **single production entry**: `express.static` for both dist folders + `/api/*`. (Today it serves only the app at `/`.) One deploy (e.g. Render), one domain, no CORS.
  `npm run build` (web → app → server bundle) writes the server to `apps/medsophia/dist-server/server.cjs` — deliberately outside both `dist` folders so the bundle and its source map are never served. `npm start` runs it (the bundle defaults `NODE_ENV` to `production`). Missing files with an extension 404; extension-less URLs fall back to the owning SPA's `index.html`; unknown `/api/*` returns a JSON 404.
- Alternative later (v2): web on a static CDN, server only for `/app` + `/api`. Keep paths identical so the move is config-only.

## 3. Dev model
- `npm run dev:web` → Vite at `:5173`. Vite proxies `/app` and `/api` → `:3000` so **`localhost:5173/app/` works** and “Open the app” needs no env.
- `npm run dev:app` → `tsx server.ts` at `:3000` (Express + Vite middleware, HMR).
- PATCH-00 adds `npm run dev` running both.

## 4. Changes the app needs to live under `/app/` (PATCH-03)
| Concern | Today | Needed |
|---|---|---|
| Vite `base` | `/` | `'/app/'` |
| Static assets referenced as `/week4.png`, `/logo.svg`, `/icons/*` | root-absolute | prefix with `import.meta.env.BASE_URL` (or import them) |
| `manifest.json` | `start_url: '/'`, `scope` root | `start_url: '/app/'`, `scope: '/app/'`, `id: '/app/'` |
| Service worker | registered at `/sw.js`, scope `/` | `/app/sw.js`, scope `/app/` (so it never caches marketing pages); keep “shell-only” cache policy |
| `index.html` | relative OG/icon paths | `/app/` aware; `noindex` (the app is behind login) |
| Express static/fallback | `*` → app index | `/app/*` → app index; everything else → web index; `/api/*` untouched |
| Firebase Auth | authorized domains | add production + staging domains |
| In-app “home/landing” | app has its own LandingScreen | keep, but link back to marketing `/`; remove duplicate marketing (testimonial etc., PATCH-06) |
The app uses state-based screens (no router), so there are no deep-link routes to migrate.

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

## 6. Forms & data (PATCH-10)
`POST /api/leads` on the Express server: validate (zod or hand-rolled), honeypot, per-IP rate-limit, then hand to a `LeadStore` adapter (`webhook` via `LEADS_WEBHOOK_URL`, `console` for dev). Store only: email, role, country, language, consent timestamp, optional org/message. **Never health data.**

## 7. Environment variables
| Var | Where | Purpose |
|---|---|---|
| `GROQ_API_KEY`, `GROQ_MODEL` | `apps/medsophia/.env` | Sophia & summaries |
| `MATERNIBOT_API_URL`, `MATERNIBOT_DEVICE_SECRET` | same | MaterniBot proxy |
| `PORT` | server | default 3000 |
| `LEADS_WEBHOOK_URL` | server | early-access/contact forms (PATCH-10) |
| `VITE_APP_URL` | web (dev only) | override “Open the app” target |
| `VITE_SITE_URL` | web | public origin for canonical, `hreflang` and Open Graph URLs |
| `VITE_BN_PREVIEW` | web (reviewers only) | `true` puts unreviewed Bangla in a build. Never on production (docs/translation-review.md) |
| `VITE_ANALYTICS_*` | web | privacy-friendly analytics (PATCH-13) |

## 8. Security & privacy notes
- Firestore rules already keep health data private; do **not** weaken them. (They block deleting user docs and vitals logs — a real deletion path is part of PATCH-06.)
- CSP / security headers set in the Express server (PATCH-15). Fonts are self-hosted so no Google Fonts requests.
- No third-party trackers before consent; prefer cookieless analytics.
