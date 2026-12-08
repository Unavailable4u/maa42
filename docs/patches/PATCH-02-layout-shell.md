# PATCH-02 — Layout shell: header, footer, SEO helper, 404

**Status:** `review`  ·  **Branch:** `patch/02-layout-shell`  ·  **Size:** M  ·  **Depends on:** PATCH-01

## Goal
Real site chrome used by every page.

## Read first
- docs/01-blueprint.md §5.3, §6
- docs/02-design-direction.md §4

## Scope (you may touch)
- `apps/web/src/components/layout/*`
- `apps/web/src/lib/seo.tsx`
- `apps/web/src/pages/NotFound.tsx`
- `apps/web/src/content/site.ts`

## Out of scope
- Home page sections
- i18n (PATCH-12)

## Steps
1. Header: transparent-over-dark variant (home) and light variant; sticky + shrink on scroll; desktop nav; **Product ▾** dropdown (5 links); primary CTA 'Open the app · Beta'.
2. Mobile: hamburger → full-screen sheet with focus trap, Esc to close, scroll lock; sticky bottom CTA bar after first scroll, hidden near footer.
3. Footer: deep-teal, 4 columns per blueprint §6.2; hide any empty value (e.g., email); bottom legal + not-an-emergency line.
4. `EmergencyStrip` (slim, calm) shown under the header on symptom/triage pages and in footer.
5. SEO helper component (`<Seo title description canonical ogImage />`) using React 19 document metadata; default OG image.
6. Language switcher component present but hidden behind `site.i18n.enabled` (PATCH-12).
7. Real 404 page (warm copy per blueprint §7.12) and use it for unknown routes; skip-link and focus management on route change.

## Acceptance criteria
- [x] Header/footer correct at 360/768/1280
- [x] Menu is fully keyboard operable
- [x] Every route sets a unique title/description
- [x] 404 works
- [x] No empty footer items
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
You are working in the Maa42 monorepo. Read AGENTS.md, docs/02-design-direction.md, docs/04-content-and-claims.md and docs/patches/PATCH-02-layout-shell.md.
Create branch patch/02-layout-shell and implement PATCH-02 exactly as written — nothing from other patches.
Follow the acceptance criteria, run the Verify commands, tick the boxes in the patch file, update docs/patches/STATUS.md.
Finish with a summary: files changed, decisions you made, anything you could not verify, and open questions for the owner.
```
