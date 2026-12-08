# PATCH-06 — MedSophia app: launch blockers & honesty fixes

**Status:** `in-progress`  ·  **Branch:** `patch/06-app-launch-blockers`  ·  **Size:** L  ·  **Depends on:** PATCH-03

## Goal
Fix everything in the imported app that would make the website (or app) say or do something untrue or unsafe. Calling it a public beta requires this patch.

## Read first
- docs/01-blueprint.md §2 (all)
- docs/04-content-and-claims.md
- `apps/medsophia/src/components/{SosModal,PdfPreviewModal,LandingScreen,CareCircleScreen,Maa42Logo}.tsx`, `src/data.ts`, `firestore.rules`, `public/manifest.json`

## Scope (you may touch)
- `apps/medsophia/**` (small, reviewable commits per item)

## Out of scope
- New features
- Re-theming the whole app

## Steps
1. **SOS**: the hotline is a fake US number (`+18005556224`). Move to config (`VITE_EMERGENCY_NUMBER` / a settings constant); if unset, hide the call button and show 'Call your local emergency number'. Remove seeded demo contraction records.
2. **Demo data**: remove seeded care team (Dr. Sharma/Vance/Rohan, 'Metro Maternal Health Center') and hot-linked `googleusercontent` avatars; replace with an empty state + 'Add your care contact'. Replace hot-linked article/image URLs with local assets.
3. **PDF summary**: remove 'Electronically Signed & Audited by Sophia AI Clinical Engine' and the fake clinic header; label 'AI-drafted summary of what you logged — review with your doctor'.
4. **Wording**: replace 'clinical oversight', 'Clinical AI/Action Plan', 'Guided by Dr. Ananya Sharma' etc. per docs/04; remove the invented testimonial ('Aaliyah M.') from the landing screen.
5. **Logo**: replace the approximate `logo.svg`/`favicon.svg`/PWA icons with `brand/logo-mark.svg` and `brand/exports/*`; update `Maa42Logo.tsx`.
6. **Beta + disclaimers**: add a 'Beta' badge, a 'Send feedback' link (mailto/form URL from config), and a persistent short 'not diagnosis / not an emergency service' note in Sophia and Care Circle.
7. **Accessibility**: remove `user-scalable=no`/`maximum-scale=1` from the viewport meta; fix obvious contrast issues; add labels to icon-only buttons you touch.
8. **Data deletion**: document the current limitation (rules forbid deleting user/vitals docs). Implement the minimum viable path agreed with the owner (e.g., 'Request deletion' → mail/form) and list the full solution (server-side delete with Admin SDK) in `docs/open-questions.md`.
9. **Hygiene**: replace the leftover AI Studio README in `apps/medsophia/README.md`; make sure `apps/medsophia/.env.example` lists all variables; theme-colour in manifest matches the site.

## Acceptance criteria
- [ ] No fake phone number, doctor, clinic, testimonial or 'signed/audited' text remains (grep list in PR)
- [ ] SOS button is hidden or dials a configured real number
- [ ] App shows Beta + disclaimers + feedback link
- [ ] Logo is the official one everywhere
- [x] Viewport allows zoom
- [ ] `npm run lint && npm run build` pass; manual smoke test of Home, Sophia, Tracker, Care Circle, SOS, PDF preview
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
You are working in the Maa42 monorepo. Read AGENTS.md, docs/02-design-direction.md, docs/04-content-and-claims.md and docs/patches/PATCH-06-app-launch-blockers.md.
Create branch patch/06-app-launch-blockers and implement PATCH-06 exactly as written — nothing from other patches.
Follow the acceptance criteria, run the Verify commands, tick the boxes in the patch file, update docs/patches/STATUS.md.
Finish with a summary: files changed, decisions you made, anything you could not verify, and open questions for the owner.
```
