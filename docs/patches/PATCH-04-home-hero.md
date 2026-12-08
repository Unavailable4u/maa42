# PATCH-04 — Home page: hero

**Status:** `review`  ·  **Branch:** `patch/04-home-hero`  ·  **Size:** M  ·  **Depends on:** PATCH-01, PATCH-02

## Goal
Recreate the template's hero (dark rounded panel, light headline + bold word, connected bullets, phone card, chips) for Maa42.

## Read first
- docs/02-design-direction.md §1–2 (Hero rows)
- docs/reference/xenon-01-desktop-hero.png & xenon-07-mobile-version.png
- docs/01-blueprint.md §7.1 (Hero)
- docs/04-content-and-claims.md

## Scope (you may touch)
- `apps/web/src/pages/Home.tsx`
- `apps/web/src/components/home/Hero*.tsx`
- `apps/web/src/content/home.ts`

## Out of scope
- Sections below the hero (PATCH-05)

## Steps
1. Copy into `content/home.ts`: badge 'Now in beta · Pregnancy to day 42'; H1 'AI-assisted care for the **moments** mothers need it most.'; sub-copy; CTAs ('Open the app' → `site.appUrl`, 'See how it works' → #how); trust line; 3 bullets; chips.
2. Dark `teal-950` panel with large rounded bottom, inset like the template; nav overlaid; faint line-art motif behind (SVG).
3. Right side: **React-built phone mock** (`PhoneFrame`) showing the Sophia exchange (afterpains example) + triage chip + 42-day ring, on a coral rounded card with subtle geometric shapes.
4. Three bullets joined by a thin vertical line with dots (`DottedList`).
5. Chips: bottom-left 'Built in Dhaka · Founded 2025'; bottom-right 'Pregnancy → Day 42'. **No** user counts, awards or avatar stacks (gated; `stats.ts`, `recognition.ts` empty).
6. Mobile layout per design doc §4. Entrance motion with reduced-motion fallback.

## Acceptance criteria
- [ ] Matches the template's structure (compare crops) in Maa42 colours
- [x] Looks right at 360 / 768 / 1280 (also 1024; no horizontal overflow)
- [ ] Lighthouse a11y ≥ 95 on `/`
- [x] No invented facts; beta + not-an-emergency line present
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
You are working in the Maa42 monorepo. Read AGENTS.md, docs/02-design-direction.md, docs/04-content-and-claims.md and docs/patches/PATCH-04-home-hero.md.
Create branch patch/04-home-hero and implement PATCH-04 exactly as written — nothing from other patches.
Follow the acceptance criteria, run the Verify commands, tick the boxes in the patch file, update docs/patches/STATUS.md.
Finish with a summary: files changed, decisions you made, anything you could not verify, and open questions for the owner.
```
