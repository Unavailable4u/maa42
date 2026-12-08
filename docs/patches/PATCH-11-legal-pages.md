# PATCH-11 — Privacy, Terms & Medical Disclaimer

**Status:** `review`  ·  **Branch:** `patch/11-legal-pages`  ·  **Size:** S  ·  **Depends on:** PATCH-02

## Goal
Legal pages scaffolded from the blueprint with clear placeholders, ready for counsel.

## Read first
- docs/01-blueprint.md §12
- docs/05-decisions.md (D7, D12)

## Scope (you may touch)
- `apps/web/src/pages/{Privacy,Terms,MedicalDisclaimer}.tsx`
- `apps/web/src/content/legal/*.md|ts`

## Out of scope
- Giving legal advice — draft only

## Steps
1. Layout: plain-language summary, table of contents, last-updated + version, print styles.
2. Privacy: entities, website vs app data, health-data handling, **processors table** (Firebase/Google, LLM provider, hosting, analytics, email), retention, deletion process (match PATCH-06), rights, contact.
3. Terms: eligibility, accounts, acceptable use (community messaging), AI limits, no medical advice, beta disclaimer, liability, governing law placeholder.
4. Medical Disclaimer: per blueprint §12.3 (+ MaterniBot readings not medical-grade).
5. A visible `DRAFT — counsel review required` banner controlled by `legal.status` in content; must be 'final' before launch (PATCH-15 checks).

## Acceptance criteria
- [x] All three pages linked in footer
- [x] Placeholders `[ ]` are obvious and counted in a checklist (`docs/legal-checklist.md`)
- [x] Processors list matches actual code (hosting, form destination and MaterniBot host are not in the code, so they are placeholders)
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
You are working in the Maa42 monorepo. Read AGENTS.md, docs/02-design-direction.md, docs/04-content-and-claims.md and docs/patches/PATCH-11-legal-pages.md.
Create branch patch/11-legal-pages and implement PATCH-11 exactly as written — nothing from other patches.
Follow the acceptance criteria, run the Verify commands, tick the boxes in the patch file, update docs/patches/STATUS.md.
Finish with a summary: files changed, decisions you made, anything you could not verify, and open questions for the owner.
```
