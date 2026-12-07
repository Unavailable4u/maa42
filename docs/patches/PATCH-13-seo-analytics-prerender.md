# PATCH-13 — SEO, prerendering, analytics & performance

**Status:** `todo`  ·  **Branch:** `patch/13-seo-analytics-prerender`  ·  **Size:** M  ·  **Depends on:** PATCH-09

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
- [ ] `view-source` of any marketing page shows real content
- [ ] Lighthouse (mobile) ≥ 90 for Perf/SEO/A11y/BP on Home
- [ ] Sitemap/robots verified
- [ ] `npm run lint` and `npm run build` pass
- [ ] AGENTS.md Definition of done satisfied; `STATUS.md` updated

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
