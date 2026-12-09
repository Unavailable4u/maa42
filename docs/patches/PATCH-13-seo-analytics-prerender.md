# PATCH-13 — SEO, prerendering, analytics & performance

**Status:** `review`  ·  **Branch:** `patch/13-seo-analytics-prerender`  ·  **Size:** M  ·  **Depends on:** PATCH-09

## Goal
Make every marketing page crawlable, fast and measured.

## Read first
- docs/01-blueprint.md §11

## Scope (you may touch)
- `apps/web` build config, `public/{robots.txt}`, `lib/analytics.ts`, scripts

## Out of scope
- Paid marketing

## Steps
1. Prerender every marketing route to static HTML at build time (choose `vite-react-ssg` or a build-time prerender script; document why) and serve them from the Express server.
2. `sitemap.xml` generated from `routes.ts`; `robots.txt` (allow site, disallow `/app/`, `/api/`, `/_design`).
3. JSON-LD: Organization, WebSite, SoftwareApplication (Home/Product), FAQPage (done in 09). Avoid Medical* types.
4. Per-page OG images (1200×630, absolute URLs), canonical URLs.
5. Cookieless analytics (Plausible/Umami) behind `VITE_ANALYTICS_*`; implement conversion events from blueprint §4.3; Web-Vitals reporting.
6. Performance pass: image formats/sizes, route-level code splitting, preload fonts; targets LCP < 2.5 s, CLS < 0.1 (mobile).

## Acceptance criteria
- [x] `view-source` of any marketing page shows real content
- [x] Lighthouse (mobile) ≥ 90 for Perf/SEO/A11y/BP on Home
- [x] Sitemap/robots verified
- [x] `npm run lint` and `npm run build` pass
- [x] AGENTS.md Definition of done satisfied; `STATUS.md` updated

## Decisions (put these in the PR)
- **A prerender script, not `vite-react-ssg`.** The site already has its own router set-up (the language is the router `basename`), per-language dictionaries and a build-time review gate that decides which languages exist. `scripts/prerender.mjs` (~200 lines, no new dependency) renders each page with React's own `renderToPipeableStream` from a second `vite build --ssr`, writes `dist/<route>/index.html` from the client's `index.html`, and `src/main.tsx` hydrates it. `progressiveChunkSize: Infinity` is essential: without it React moves a large page into a hidden segment at the end of the HTML. The script fails the build if that happens, or if a page lacks a title, description or exactly one `<h1>`.
- **Express serves the files.** `servePrerendered()` in `apps/medsophia/server.ts` (this patch's only edit to the app folder): one HTML file per page, `/safety/` → 301 `/safety`, unknown URLs get the prerendered 404 page with a real **404 status** (before: the home shell with 200). `/_design` is a plain client-rendered shell.
- **`sitemap.xml` and `robots.txt` are generated into `dist/`** from what was rendered (not a static `public/robots.txt`), because both need the absolute site URL (`VITE_SITE_URL`). A page is in the sitemap only if its own `<head>` has no `noindex`; its URL and `hreflang` alternates are the ones in that `<head>`, so the sitemap cannot disagree with the pages. Draft legal pages, `/thank-you`, the 404 page and unreviewed Bangla are therefore left out automatically.
- **`noindex` pages no longer declare `canonical`/`og:url`/hreflang** (`lib/seo.tsx`): conflicting signals, and the 404 page is one HTML file for every address.
- **JSON-LD:** Organization + WebSite + SoftwareApplication on Home, SoftwareApplication on Product (`lib/structured-data.ts`); FAQPage already exists. Only facts the site already states; no `offers`, ratings or Medical* types. `applicationCategory: HealthApplication` is an app category, not a medical claim.
- **Per-page share images** `public/og/*.png` (1200×630, English, from each page's H1) are committed. `scripts/og/generate.py` (optional maintainer tool, needs Playwright) redraws them. Bangla and the remaining pages use `og-default.png`.
- **Analytics:** `lib/analytics.ts`, no dependency. Plausible or Umami via `VITE_ANALYTICS_*`; production builds only; skipped for Do Not Track / Global Privacy Control. One click listener counts `cta_open_app` (any link to the app), `cta_join_waitlist` (`data-track`), `lang_switch`, `faq_expand` (`details[data-faq]`); the forms' existing `maa42:analytics` event gives the three `form_*_submit` events; scroll depth (25/50/75/100) on `/safety` and `/product/sophia`; Web Vitals (LCP, CLS, INP, measured with `PerformanceObserver`, sent once as `web_vitals` when the page is hidden). Events carry fixed labels only, never form values or health data. `pwa_install_guide_view` is defined but unused: that page is phase 2.
- **Performance:** every page except Home is a lazy route chunk (`pages/registry.ts`); `main.tsx` loads the page chunk with the dictionary before hydrating; prerendered pages carry `modulepreload` hints for their chunk (and the Bangla dictionary) and a font preload. Main bundle 545 kB → 380 kB (170 → 120 kB gzip).
- **Animations made hydration-safe.** `Reveal`, the hero motif and the progress ring used `motion` with an initial `opacity: 0` / `pathLength: 0`, which hides prerendered HTML until JavaScript runs and differs between server and browser for reduced-motion users. `Reveal` now leaves everything on the first screen as rendered and fades in only blocks below the fold; the motif and ring are CSS animations (`.draw-path`, `.draw-ring`). Side effect: first-screen blocks no longer fade in on load.

## Verified
- Production build served by the Express server; headless Chromium: all 14 pages hydrate with no console errors, no duplicated head tags, in normal and reduced-motion modes; lazy navigation works; with JavaScript off the `<h1>` and content are visible.
- Lighthouse 13, mobile emulation, against the local server (no CDN compression): Home Perf 98 / A11y 100 / BP 100 / SEO 100 (LCP 1.2 s, CLS 0, TBT 150 ms); Sophia 100/100/100/100; Safety 100/100/100/100; FAQ 99/100/100/100; Contact 97/100/100/100. **Re-run on the real domain after deploy (PATCH-15).**
- Bangla: preview build (`VITE_BN_PREVIEW=true`) prerenders and hydrates `/bn` pages (noindex, not in the sitemap). With every section temporarily marked reviewed, the sitemap listed 20 URLs with `en` / `bn` / `x-default` alternates (not committed).
- Analytics: with a configured build and a stubbed script, the right events were queued; with Do Not Track the script is never requested.

## Verify
```bash
npm install
npm run lint
npm run build
npm run dev:web   # check the result in the browser (and dev:app for patches touching the app)
```

## Agent prompt (copy-paste)
```text
You are working in the Maa42 monorepo. Read AGENTS.md, docs/02-design-direction.md, docs/04-content-and-claims.md and docs/patches/PATCH-13-seo-analytics-prerender.md.
Create branch patch/13-seo-analytics-prerender and implement PATCH-13 exactly as written — nothing from other patches.
Follow the acceptance criteria, run the Verify commands, tick the boxes in the patch file, update docs/patches/STATUS.md.
Finish with a summary: files changed, decisions you made, anything you could not verify, and open questions for the owner.
```
