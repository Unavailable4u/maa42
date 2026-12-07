# PATCH-14 — Accessibility, responsive & end-to-end QA

**Status:** `todo`  ·  **Branch:** `patch/14-a11y-qa`  ·  **Size:** M  ·  **Depends on:** PATCH-10, PATCH-11

## Goal
Prove it works for everyone, on cheap phones.

## Read first
- AGENTS.md (a11y rules)
- docs/01-blueprint.md §11.3

## Scope (you may touch)
- `apps/web/e2e/*`, test config, small fixes anywhere in `apps/web`

## Out of scope
- New features

## Steps
1. Add Playwright smoke tests (all routes load, nav, CTA → /app/, forms) and axe checks on every route.
2. Manual keyboard + screen-reader pass (header, tabs, carousel, forms, menu).
3. Check 360/768/1024/1280 and a throttled low-end profile; fix overflow, tap-target and contrast issues.
4. Verify `prefers-reduced-motion`, zoom to 200 %, no `user-scalable=no`.
5. Run the claims checklist over every page; record result in `docs/qa-report.md`.

## Acceptance criteria
- [ ] axe: 0 serious/critical on all routes
- [ ] e2e suite green in CI
- [ ] `docs/qa-report.md` committed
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
You are working in the Maa42 monorepo. Read AGENTS.md, docs/02-design-direction.md, docs/04-content-and-claims.md and docs/patches/PATCH-14-a11y-qa.md.
Create branch patch/14-a11y-qa and implement PATCH-14 exactly as written — nothing from other patches.
Follow the acceptance criteria, run the Verify commands, tick the boxes in the patch file, update docs/patches/STATUS.md.
Finish with a summary: files changed, decisions you made, anything you could not verify, and open questions for the owner.
```
