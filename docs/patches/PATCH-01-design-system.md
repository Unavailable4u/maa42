# PATCH-01 — Design system & UI primitives

**Status:** `review`  ·  **Branch:** `patch/01-design-system`  ·  **Size:** M  ·  **Depends on:** PATCH-00

## Goal
Turn the tokens into reusable, accessible components that reproduce the Xenon-style feel in Maa42 colours.

## Read first
- docs/02-design-direction.md (all)
- docs/reference/*
- apps/web/src/styles/tokens.css

## Scope (you may touch)
- `apps/web/src/components/ui/*`
- `apps/web/src/styles/*`
- `apps/web/src/pages/DesignKit.tsx` (route `/_design`, `noindex`)
- `brand/` (lockup SVG)

## Out of scope
- Header/footer (PATCH-02)
- Any real page content

## Steps
1. Finalize tokens; confirm contrast pairs (document them in tokens.css comments).
2. Build: `PillButton` (+arrow chip; variants coral/teal/ghost-light/ghost-dark; renders `<a>`/`<Link>`/`<button>` correctly), `Badge/Pill`, `IconChip`, `Card`, `BentoCard`, `Container`, `Section`.
3. Build `SectionHeading` with props `eyebrow`, `bold` (ExtraBold word), `accent` (coral-underlined word), `align`.
4. Build `Tabs` (pill tabs, keyboard accessible, ARIA tablist pattern), `Carousel` (scroll-snap + prev/next buttons), `DottedList` (connected bullets), `StatChip`, `PhoneFrame`, `TriageGauge` (3 levels = icon + text + colour), `ImagePlaceholder`, `Reveal` (motion fade-up honouring reduced motion).
5. Create `/_design` page showing every component, desktop + mobile widths, with `<meta name="robots" content="noindex">`.
6. Create `brand/logo-lockup.svg` (mark + 'Maa42' text converted to outlines or using the font) and a `<Logo>` component with `light` / `dark` variants.

## Acceptance criteria
- [x] All components typed, keyboard & screen-reader friendly
- [x] No raw hex values in components
- [x] `/_design` renders all components without console errors
- [x] Contrast of every text/background pair ≥ AA (note exceptions)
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
You are working in the Maa42 monorepo. Read AGENTS.md, docs/02-design-direction.md, docs/04-content-and-claims.md and docs/patches/PATCH-01-design-system.md.
Create branch patch/01-design-system and implement PATCH-01 exactly as written — nothing from other patches.
Follow the acceptance criteria, run the Verify commands, tick the boxes in the patch file, update docs/patches/STATUS.md.
Finish with a summary: files changed, decisions you made, anything you could not verify, and open questions for the owner.
```
