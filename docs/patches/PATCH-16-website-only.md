# PATCH-16 — Website only: the app lives in its own repo

**Status:** `review`  ·  **Branch:** `patch/16-website-only`  ·  **Size:** M  ·  **Depends on:** PATCH-10

## Goal
This repo is the website. The MedSophia app stays in `shaikh-dotcom/Maa42`, already deployed at
https://medsophia-maa42.onrender.com/. The website links to it. Supersedes PATCH-03 (app mounted at `/app`).

## Scope (you may touch)
`apps/web/**`, root `package.json`, CI, `render.yaml`, docs. Removes `apps/medsophia`.

## What changed
1. `apps/medsophia` removed. The app's safety fixes (PATCH-06) go to the app repo as a separate patch.
2. `leads.ts` (+ tests) moved to `apps/web/server/`, with a small Express server (`server/index.ts`) that serves `dist/` and `POST /api/leads`.
3. `config.appUrl` defaults to the live app address; `VITE_APP_URL` overrides it. No `/app/` links remain.
4. Vite dev proxy forwards only `/api` (to the website server). `robots.txt` no longer mentions `/app/`.
5. Root scripts: `dev` (web + server), `build`, `start`, `lint`, `test`. CI runs the forms tests.
6. `render.yaml`: the website as one Node web service.

## Acceptance criteria
- [x] `npm ci`, `npm run lint`, `npm test`, `npm run build` pass
- [x] `npm start` serves `/`, `/safety`, a real 404, `/api/health`, and `POST /api/leads` (503 with no webhook, 200 with one)
- [x] Every "Open the app" link points at `config.appUrl`
- [ ] Owner: create the Render service from `render.yaml`, set `LEADS_WEBHOOK_URL`, point the domain at it
- [ ] Owner: confirm the PATCH-06 patch has been merged into the app repo before launch

## Verify
```bash
npm ci
npm run lint
npm test
npm run build
npm start   # then open http://localhost:3000
```
