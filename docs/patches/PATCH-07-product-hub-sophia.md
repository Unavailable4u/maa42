# PATCH-07 — Product overview + Sophia page

**Status:** `review`  ·  **Branch:** `patch/07-product-hub-sophia`  ·  **Size:** M  ·  **Depends on:** PATCH-05

## Goal
Explain the whole system, then Sophia in depth.

## Read first
- docs/01-blueprint.md §7.2, §7.3, §8
- `apps/medsophia/server.ts` (/api/chat behaviour)
- docs/02-design-direction.md

## Scope (you may touch)
- `apps/web/src/pages/Product*.tsx`, `Sophia.tsx`
- `apps/web/src/components/product/*`
- `apps/web/src/content/{product,sophia,faq}.ts`

## Out of scope
- Other feature pages (PATCH-08)

## Steps
1. `/product`: hero, care-loop diagram (SVG), 6-tile feature grid, **pregnancy vs postpartum** comparison, app tour (PhoneFrame carousel), PWA-install note, CTA.
2. `/product/sophia`: hero, **scripted** (not live) conversation demo, annotated 'anatomy of a Sophia reply' (validation → stage context → triage → relief steps → see-your-doctor), stage-aware explainer, red-flag escalation list marked `// CLINICIAN_REVIEW`, 'What Sophia won't do' callout, fallback-reliability note, 3 FAQs, CTA.
3. All UI shown must be React-rendered replicas of the real app UI (copy taken from the app), not invented features.

## Acceptance criteria
- [ ] Content matches real app behaviour (reviewer cross-checks server.ts)
- [ ] No claims beyond docs/04
- [ ] Responsive + a11y checks pass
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
You are working in the Maa42 monorepo. Read AGENTS.md, docs/02-design-direction.md, docs/04-content-and-claims.md and docs/patches/PATCH-07-product-hub-sophia.md.
Create branch patch/07-product-hub-sophia and implement PATCH-07 exactly as written — nothing from other patches.
Follow the acceptance criteria, run the Verify commands, tick the boxes in the patch file, update docs/patches/STATUS.md.
Finish with a summary: files changed, decisions you made, anything you could not verify, and open questions for the owner.
```
