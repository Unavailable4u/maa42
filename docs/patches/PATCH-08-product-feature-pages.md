# PATCH-08 — Recovery Tracker, Care Circle & MaterniBot pages

**Status:** `review`  ·  **Branch:** `patch/08-product-feature-pages`  ·  **Size:** L  ·  **Depends on:** PATCH-07

## Goal
The remaining three feature pages.

## Read first
- docs/01-blueprint.md §7.4–7.6
- docs/05-decisions.md (D3, D5)
- `apps/medsophia/src/components/{TrackerScreen,CareCircleScreen,BotScreen}.tsx`

## Scope (you may touch)
- `apps/web/src/pages/{RecoveryTracker,CareCircle,MaterniBot}.tsx`
- `apps/web/src/components/product/*`
- `apps/web/src/content/*`

## Out of scope
- App code changes

## Steps
1. `/product/recovery-tracker`: '42 days. One gentle roadmap.', respectful **Why 42 days?** explainer (`CLINICIAN_REVIEW`), progress ring (reuse hero ring), 4-stage milestone timeline from the app, daily check-in, pregnancy side (40 weeks, baby-size), mood check-ins with a 'tell someone' note, breathing demo (small real component), kick counter/hydration/affirmations.
2. `/product/care-circle`: who's in the circle (illustrated placeholders), SOS/triage (**only describe what the configured SOS really does**), vitals log (user-entered), AI-drafted summary → PDF (no 'signed'), partner features, community messaging & blocking, 'private by design' box.
3. `/product/maternibot`: build the copy variant for D3 (prototype/waitlist by default): readings, reminders, symptom log, languages (EN/BN/JA as in code), app sync, 'not medical-grade' note, waitlist CTA.
4. Each page: 2–3 FAQs, CTA band, `Seo`.

## Acceptance criteria
- [ ] Each claim traceable to app code or LinkedIn text
- [ ] MaterniBot page has no price/specs/hardware claims unless D3 answered
- [ ] All pages pass a11y + responsive checks
- [x] `npm run lint` and `npm run build` pass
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
You are working in the Maa42 monorepo. Read AGENTS.md, docs/02-design-direction.md, docs/04-content-and-claims.md and docs/patches/PATCH-08-product-feature-pages.md.
Create branch patch/08-product-feature-pages and implement PATCH-08 exactly as written — nothing from other patches.
Follow the acceptance criteria, run the Verify commands, tick the boxes in the patch file, update docs/patches/STATUS.md.
Finish with a summary: files changed, decisions you made, anything you could not verify, and open questions for the owner.
```
