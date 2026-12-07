# PATCH-12 — Internationalisation (English + বাংলা)

**Status:** `todo`  ·  **Branch:** `patch/12-i18n-bangla`  ·  **Size:** M  ·  **Depends on:** PATCH-09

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
- [ ] Switching language works on every page
- [ ] Unreviewed Bangla never ships by default
- [ ] No layout breakage in Bangla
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
You are working in the Maa42 monorepo. Read AGENTS.md, docs/02-design-direction.md, docs/04-content-and-claims.md and docs/patches/PATCH-12-i18n-bangla.md.
Create branch patch/12-i18n-bangla and implement PATCH-12 exactly as written — nothing from other patches.
Follow the acceptance criteria, run the Verify commands, tick the boxes in the patch file, update docs/patches/STATUS.md.
Finish with a summary: files changed, decisions you made, anything you could not verify, and open questions for the owner.
```
