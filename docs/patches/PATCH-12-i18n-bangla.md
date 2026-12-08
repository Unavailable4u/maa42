# PATCH-12 — Internationalisation (English + বাংলা)

**Status:** `review`  ·  **Branch:** `patch/12-i18n-bangla`  ·  **Size:** M  ·  **Depends on:** PATCH-09

## Goal
Bangla version of the site without duplicating components.

## Read first
- docs/01-blueprint.md §10.7
- docs/04-content-and-claims.md §7

## Scope (you may touch)
- `apps/web/src/lib/i18n*`, `content/{en,bn}/*`, router, `Seo`, language switcher

## Out of scope
- App (`apps/medsophia`) translation

## Steps
1. Pick a minimal i18n approach (lightweight context or react-i18next) and justify in the PR.
2. Locale routes: `/` (en) and `/bn/*`; keep `lang`/`dir`, `hreflang`, canonical; switcher keeps the current page.
3. Move all copy to locale content files; add `needsReview: true` flag per string/file for unreviewed translations; production hides `/bn` until all required files are `reviewed`.
4. Bangla typography: Hind Siliguri (self-hosted), larger line-height; verify layouts with longer strings.

## Acceptance criteria
- [x] Switching language works on every page
- [x] Unreviewed Bangla never ships by default
- [x] No layout breakage in Bangla
- [x] `npm run lint` and `npm run build` pass
- [x] AGENTS.md Definition of done satisfied; `STATUS.md` updated

## Decisions (put these in the PR)
- **No i18n library.** There are two languages, the language comes from the URL and the copy is already structured TypeScript. A small context gives type-checked dictionaries with no new runtime code to maintain; react-i18next would mean flattening the copy into string keys.
- **Routing:** the router uses `basename="/bn"`, so every internal link stays in the current language. Switching is a full page load that keeps path, query and `#section`.
- **Review gate:** one flag per dictionary section (`content/bn/review.ts`), checked at build time. Unless all are signed off, the Bangla copy is not in the bundle and `/bn` is a 404 page.
- **New dependency:** `@fontsource/hind-siliguri`, to self-host the Bangla font the design asks for.
- The legal pages are translated too, so that "switching works on every page". `/design` stays in English.
- Non-translated settings moved to `content/config.ts`. `npm run lint` now also runs `scripts/check-i18n.mjs`.

## Verify
```bash
npm install
npm run lint
npm run build
npm run dev:web   # check the result in the browser (and dev:app for patches touching the app)
```

## Agent prompt (copy-paste)
```text
You are working in the Maa42 monorepo. Read AGENTS.md, docs/02-design-direction.md, docs/04-content-and-claims.md and docs/patches/PATCH-12-i18n-bangla.md.
Create branch patch/12-i18n-bangla and implement PATCH-12 exactly as written — nothing from other patches.
Follow the acceptance criteria, run the Verify commands, tick the boxes in the patch file, update docs/patches/STATUS.md.
Finish with a summary: files changed, decisions you made, anything you could not verify, and open questions for the owner.
```
