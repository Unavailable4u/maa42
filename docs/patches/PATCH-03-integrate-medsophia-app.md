# PATCH-03 — Integrate the MedSophia app at /app (single deployable site)

**Status:** `review`  ·  **Branch:** `patch/03-integrate-medsophia-app`  ·  **Size:** L  ·  **Depends on:** PATCH-00

## Goal
Make the existing MedSophia frontend + server part of the website: `/` marketing, `/app/` product, `/api/*` backend.

## Read first
- docs/03-architecture.md (all)
- `apps/medsophia/server.ts`, `vite.config.ts`, `public/manifest.json`, `public/sw.js`, `index.html`, `src/main.tsx`

## Scope (you may touch)
- `apps/medsophia/{vite.config.ts,index.html,server.ts,public/*,src/main.tsx}` and asset references
- `apps/web/vite.config.ts` (proxy), root scripts

## Out of scope
- Visual redesign of the app
- Fixing app content/claims (PATCH-06)
- New app features

## Steps
1. Set Vite `base: '/app/'` in the app; replace root-absolute asset URLs (`/week4.png`, `/logo.svg`, `/icons/*`, `/assets/aistudio/*`) with `import.meta.env.BASE_URL`-based paths or imports.
2. Update `manifest.json` (`id`, `start_url`, `scope` = `/app/`, icons paths); register the service worker at `/app/sw.js` with scope `/app/`; keep the shell-only caching policy; make sure it never caches `/api` or marketing pages.
3. Add `<meta name="robots" content="noindex">` to the app's `index.html`; keep theme colours consistent with the website tokens.
4. Server: in production serve `apps/web/dist` at `/`, `apps/medsophia/dist` at `/app/` (with its own fallback) and keep `/api/*`. Build order: web → app → server bundle. In dev keep the Vite middleware (with `base`).
5. Make `npm run build` produce a single runnable output and `npm start` serve everything; add a root `start` script.
6. Confirm Vite proxy so `http://localhost:5173/app/` works in dev; confirm the marketing 'Open the app' links go to `/app/` and back-links from the app go to `/`.
7. Smoke-test: load `/app/`, sign in/out, open Sophia (API reachable), install PWA, refresh on `/app/`, 404 on `/app/nope` falls back to the app.

## Acceptance criteria
- [x] Dev: `localhost:5173/app/` loads the app
- [x] Prod: `npm run build && npm start` serves `/`, `/product` (SPA fallback), `/app/`, `/api/health`
- [x] PWA installs from `/app/` and does not cache marketing pages
- [x] No root-absolute asset URL left in the app (grep proves it)
- [x] `apps/medsophia` diff is limited to path/base/PWA/server changes
- [x] `npm run lint` and `npm run build` pass
- [x] AGENTS.md Definition of done satisfied; `STATUS.md` updated

## Verify
```bash
npm install
npm run lint
npm run build
npm run dev:web   # check the result in the browser (and dev:app for patches touching the app)
```

## Agent prompt (copy-paste)
```text
You are working in the Maa42 monorepo. Read AGENTS.md, docs/02-design-direction.md, docs/04-content-and-claims.md and docs/patches/PATCH-03-integrate-medsophia-app.md.
Create branch patch/03-integrate-medsophia-app and implement PATCH-03 exactly as written — nothing from other patches.
Follow the acceptance criteria, run the Verify commands, tick the boxes in the patch file, update docs/patches/STATUS.md.
Finish with a summary: files changed, decisions you made, anything you could not verify, and open questions for the owner.
```
