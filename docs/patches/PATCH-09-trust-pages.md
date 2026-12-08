# PATCH-09 — Safety, About & FAQ pages

**Status:** `review`  ·  **Branch:** `patch/09-trust-pages`  ·  **Size:** M  ·  **Depends on:** PATCH-05

## Goal
The pages that earn trust.

## Read first
- docs/01-blueprint.md §7.7–7.9, §3.5
- docs/04-content-and-claims.md
- docs/05-decisions.md (D4, D9, D11)

## Scope (you may touch)
- `apps/web/src/pages/{Safety,About,Faq}.tsx`
- `apps/web/src/content/{safety,about,team,faq}.ts`

## Out of scope
- Legal pages (PATCH-11)

## Steps
1. `/safety`: promise (4 bullets), how Sophia behaves, **when to seek care now** (`CLINICIAN_REVIEW`, emergency line), limits of AI, data & privacy summary, human-oversight section **only if** D4 true (else omitted), 'report a safety concern' (form or mail from config), CTA.
2. `/about`: official LinkedIn About text, founding story placeholder block (clearly marked `[OWNER TO WRITE]` in content, hidden in prod build if empty), values, team cards from `team.ts` (names/roles pre-filled, photo/bio gated), timeline from verified dates only, recognition/advisors gated.
3. `/faq`: grouped accordion from `content/faq.ts` (drafts in blueprint §15.2; ⚠️ items flagged), anchor links, **FAQPage JSON-LD**.

## Acceptance criteria
- [x] No unverifiable claim (owner to confirm one line in the quoted LinkedIn text, see docs/open-questions.md)
- [x] Placeholders never render in production builds
- [x] FAQ JSON-LD validates (parsed and checked against the visible answers locally; run validator.schema.org after deploy)
- [x] Safety page prominent in nav/footer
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
You are working in the Maa42 monorepo. Read AGENTS.md, docs/02-design-direction.md, docs/04-content-and-claims.md and docs/patches/PATCH-09-trust-pages.md.
Create branch patch/09-trust-pages and implement PATCH-09 exactly as written — nothing from other patches.
Follow the acceptance criteria, run the Verify commands, tick the boxes in the patch file, update docs/patches/STATUS.md.
Finish with a summary: files changed, decisions you made, anything you could not verify, and open questions for the owner.
```
