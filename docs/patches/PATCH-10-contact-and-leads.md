# PATCH-10 — Contact, early access & lead capture

**Status:** `review`  ·  **Branch:** `patch/10-contact-and-leads`  ·  **Size:** M  ·  **Depends on:** PATCH-02

## Goal
Working forms with a real backend endpoint.

## Read first
- docs/01-blueprint.md §7.10, §4.3
- docs/03-architecture.md §6

## Scope (you may touch)
- `apps/web/src/pages/{Contact,ThankYou}.tsx`, `components/forms/*`, `lib/forms.ts`
- `apps/medsophia/server.ts` (add `/api/leads` only)
- `.env.example`

## Out of scope
- CRM integrations
- Newsletter

## Steps
1. Three-tab form: Early access · Partner with us · General/press/safety concern; fields per blueprint; consent checkbox; line 'Please don't share medical details here.'
2. Client validation + accessible error messages; success → `/thank-you`.
3. Server `POST /api/leads`: validate, honeypot, per-IP rate limit, size limit, store through a `LeadStore` adapter (`webhook` via `LEADS_WEBHOOK_URL`, `console` for dev). Return generic errors.
4. Analytics hooks for `form_*_submit` (no PII in events).
5. Show contact email/LinkedIn only if present in `site.ts`.

## Acceptance criteria
- [x] Submitting each tab reaches the adapter (dev console shows payload)
- [x] Spam honeypot + rate limit tested
- [x] No health data fields anywhere (owner to confirm the "I am: expecting / new mother" choice, see docs/open-questions.md)
- [x] Forms usable by keyboard/screen reader (keyboard and markup checked; not tried with a real screen reader)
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
You are working in the Maa42 monorepo. Read AGENTS.md, docs/02-design-direction.md, docs/04-content-and-claims.md and docs/patches/PATCH-10-contact-and-leads.md.
Create branch patch/10-contact-and-leads and implement PATCH-10 exactly as written — nothing from other patches.
Follow the acceptance criteria, run the Verify commands, tick the boxes in the patch file, update docs/patches/STATUS.md.
Finish with a summary: files changed, decisions you made, anything you could not verify, and open questions for the owner.
```
