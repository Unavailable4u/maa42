# PATCH-05 — Home page: tabs, bento, scenarios, safety, how-it-works, CTA

**Status:** `review`  ·  **Branch:** `patch/05-home-sections`  ·  **Size:** L  ·  **Depends on:** PATCH-04

## Goal
Finish the home page using the template's remaining sections with honest Maa42 content.

## Read first
- docs/02-design-direction.md §2 (rows 2–6)
- docs/reference/xenon-02…06
- docs/01-blueprint.md §7.1 sections 2–12

## Scope (you may touch)
- `apps/web/src/components/home/*`
- `apps/web/src/content/{home,faq,testimonials,recognition,stories,stats}.ts`

## Out of scope
- Feature pages (PATCH-07/08)

## Steps
1. Problem strip: 3 short scenarios (no scare stats).
2. Tabbed section 'Care between visits, with **Maa42**': Sophia · 42-Day Tracker · Care Circle · MaterniBot, each with 3 benefits and link to its page; right panel = product UI (React `PhoneFrame` content).
3. Bento 'Everything a mother needs, **gently**': Stage-aware guidance · Clear danger signs (`TriageGauge`) · Private by design (dark card) · Speaks your language · Share with your circle.
4. How it works (3 steps) with anchor `#how`.
5. 'Moments Maa42 is made for' scenario carousel — labelled *scenario*, not testimonials.
6. 'Our safety promise' dark banner with 3 principle badges + link to `/safety`.
7. Gated sections: Testimonials, Recognition, Stories → render **nothing** while their content arrays are empty.
8. FAQ top-4 accordion (reads `content/faq.ts`), early-access CTA band linking `/contact`.

## Acceptance criteria
- [ ] All sections responsive and keyboard accessible (tabs, carousel)
- [ ] Gated sections absent when arrays are empty; present with sample data in a test
- [ ] Copy passes the claims checklist
- [x] Home page total weight < 1 MB excluding fonts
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
You are working in the Maa42 monorepo. Read AGENTS.md, docs/02-design-direction.md, docs/04-content-and-claims.md and docs/patches/PATCH-05-home-sections.md.
Create branch patch/05-home-sections and implement PATCH-05 exactly as written — nothing from other patches.
Follow the acceptance criteria, run the Verify commands, tick the boxes in the patch file, update docs/patches/STATUS.md.
Finish with a summary: files changed, decisions you made, anything you could not verify, and open questions for the owner.
```
