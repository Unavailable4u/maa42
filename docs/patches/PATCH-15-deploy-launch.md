# PATCH-15 — Deploy & launch

**Status:** `todo`  ·  **Branch:** `patch/15-deploy-launch`  ·  **Size:** M  ·  **Depends on:** all

## Goal
Ship it safely.

## Read first
- docs/03-architecture.md §2, §8
- docs/05-decisions.md

## Scope (you may touch)
- `render.yaml` (or chosen host), server headers/CSP, `docs/launch-checklist.md`

## Out of scope
- Marketing campaigns

## Steps
1. Deploy as one service (build: `npm ci && npm run build`, start: `npm start`); env vars from docs/03 §7; health check `/api/health`.
2. Security headers + CSP in Express (self-hosted fonts; allow Firebase/Auth endpoints); HTTPS redirect; `www` → apex redirect.
3. Firebase Auth: add production domain to authorized domains; review Firestore rules unchanged.
4. MaterniBot backend: note free-tier cold start (up to ~2 min) — either upgrade hosting or keep the 'waking up' UX and say so on the page.
5. Uptime monitor for `/` and `/api/health`; error tracking optional; Search Console + Bing verification; submit sitemap.
6. **Launch gate** (`docs/launch-checklist.md`): PATCH-06 done · legal `status: final` · D10 answered (contact) · no placeholder strings in build (grep) · emergency number decision (D5) · rollback plan.

## Acceptance criteria
- [ ] Production URL serves `/`, `/app/`, `/api/health`
- [ ] Launch checklist fully ticked
- [ ] Rollback tested once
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
You are working in the Maa42 monorepo. Read AGENTS.md, docs/02-design-direction.md, docs/04-content-and-claims.md and docs/patches/PATCH-15-deploy-launch.md.
Create branch patch/15-deploy-launch and implement PATCH-15 exactly as written — nothing from other patches.
Follow the acceptance criteria, run the Verify commands, tick the boxes in the patch file, update docs/patches/STATUS.md.
Finish with a summary: files changed, decisions you made, anything you could not verify, and open questions for the owner.
```
