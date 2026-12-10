# PATCH-14 — Accessibility, responsive & end-to-end QA

**Status:** `review`  ·  **Branch:** `patch/14-a11y-qa`  ·  **Size:** M  ·  **Depends on:** PATCH-10, PATCH-11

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
1. Add Playwright smoke tests (all routes load, nav, CTA → the app, forms) and axe checks on every route.
2. Manual keyboard + screen-reader pass (header, tabs, carousel, forms, menu).
3. Check 360/768/1024/1280 and a throttled low-end profile; fix overflow, tap-target and contrast issues.
4. Verify `prefers-reduced-motion`, zoom to 200 %, no `user-scalable=no`.
5. Run the claims checklist over every page; record result in `docs/qa-report.md`.

## Acceptance criteria
- [x] axe: 0 serious/critical on all routes (0 violations at any impact level, desktop and 360 px phone, plus interactive states)
- [ ] e2e suite green in CI (green locally: 242 passed, 76 skipped by design, 0 failed; **confirm on the first CI run**)
- [x] `docs/qa-report.md` committed
- [x] `npm run lint` and `npm run build` pass (and `npm test`, `npm run format:check`)
- [x] AGENTS.md Definition of done satisfied; `STATUS.md` updated

## Decisions (put these in the PR)
- **The suite tests the production build through the real server.** `playwright.config.ts` starts `npm start` (prerendered pages, `/api/leads`) and a 40-line webhook stub (`e2e/support/webhook-stub.mjs`) as `LEADS_WEBHOOK_URL`, so the forms are tested end to end, including exactly which fields reach the lead store. Each test sends its own `X-Forwarded-For` (the server already supports `TRUST_PROXY_HOPS`), so the 5-per-10-minutes limit is counted per test.
- **PATCH-16 changed the target.** The app is a separate site now, so "CTA → /app/" became: every "Open the app" link has the same address and says Beta, and a click goes there (the app's address is answered by the test; nothing reaches the real app).
- **Two projects:** desktop 1280×800 and a 360×740 phone profile. Specs skip the project they do not apply to.
- **Axe is strict:** any violation at any impact fails. `ACCEPTED_RULES` in `e2e/support/helpers.ts` (empty) is where a knowingly accepted rule would be listed, with a reason, instead of weakening the check. A page is scanned at rest and again after scrolling (blocks below the fold fade in on scroll).
- **Waiting matters:** colours are measured only after CSS animations finish, and focus is judged only after smooth scrolling stops. Both caused false results while building the suite.
- **Contrast over the dark hero is measured directly** (axe answers "could not determine" there); a self-test proves the measurement can fail.
- **Claims checks are a guard, not a judge** (`e2e/claims.spec.ts`, see the report): forbidden wording from docs/04 §2 (with sentence-level negation), always-present statements, gated-content provenance.
- **Bangla is tested when it is in the build.** Routes come from `src/routes.ts` and `dist/bn`, so a new page or a Bangla build is covered automatically; `VITE_BN_PREVIEW=true npm run build && npm run test:e2e` checks it.
- **Playwright pinned exactly (1.63.0)**, with `playwright-core` pinned as well: `@axe-core/playwright` otherwise installs its own newer `playwright-core` and the types stop matching. New dev dependencies, one line each: `@playwright/test` (the runner), `@axe-core/playwright` (WCAG rules), `playwright-core` (one shared copy). Nothing ships to visitors.
- **Fixes made (8)**, all small and in `apps/web`: focus scroll-padding for the fixed header and bottom bar (WCAG 2.4.11), the 320 px reflow on Home, the carousel landmark, `min-w-11` on short footer/legal links, the Bangla language switcher (name "EN (English)", 44 px links), the Bangla preview notice as an `<aside>`, and two regressions from PATCH-17 caught on rebase: the MaterniBot mock-up status text contrast (3.5:1 → solid `text-teal-200`) and the new public e-mail address pushing every page sideways at 320 px (footer grid + wrapping). Details in `docs/qa-report.md` §3.
- **Added outside the listed scope:** `ci.yml` (browser install, e2e step, report upload; job timeout 15 → 30 min: the e2e suite is the slow part, about 8 minutes on a laptop with 3 workers), `eslint.config.js` and `.prettierignore` (the new folders), root and `apps/web` scripts (`test:e2e`; `lint` now also type-checks `e2e/`).

## Verified
- Production build, Chromium 1243 (Playwright 1.63): 242 passed, 76 skipped by design, 0 failed across smoke, axe, navigation, forms, keyboard, responsive, low-end and claims.
- Without the focus scroll-padding the "focus is never hidden" tests fail on every page; with it they pass (checked by removing the rule and rebuilding).
- Throttled phone profile: LCP 1.2–2.9 s (the high end on a heavily loaded machine), CLS 0, usable after 3.3–6.9 s.
- Bangla preview build: all 14 `/bn` pages pass smoke, axe and layout checks.
- `npm ci`, `npm run lint`, `npm test`, `npm run build`, `npm run format:check` pass.
- **Not verified:** real screen readers, Safari and Firefox, real devices, CI runners. See `docs/qa-report.md` §5.

## Verify
```bash
npm ci
npm run lint
npm test
npm run build
npx playwright install --with-deps chromium   # once
npm run test:e2e
```

## Agent prompt (copy-paste)
```text
You are working in the Maa42 monorepo. Read AGENTS.md, docs/02-design-direction.md, docs/04-content-and-claims.md and docs/patches/PATCH-14-a11y-qa.md.
Create branch patch/14-a11y-qa and implement PATCH-14 exactly as written — nothing from other patches.
Follow the acceptance criteria, run the Verify commands, tick the boxes in the patch file, update docs/patches/STATUS.md.
Finish with a summary: files changed, decisions you made, anything you could not verify, and open questions for the owner.
```
