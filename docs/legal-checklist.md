# Legal pages checklist (PATCH-11)

Draft text, not legal advice. Every `[placeholder]` in `apps/web/src/content/en/legal/` is listed here. Tick one when it is filled **everywhere** it appears, including the Bangla copy in `content/bn/legal/` (the same number of placeholders; `npm run lint` checks this).

| Page | Placeholders on the page |
|---|---|
| Privacy Policy | 25 |
| Terms of Service | 9 |
| Medical Disclaimer | 0 |

**28 different placeholders, 34 places.**

## To fill

- [ ] `[Legal entity name]` — Privacy, Terms
- [ ] `[Registered address in Dhaka]` — Privacy
- [ ] `[Privacy contact email]` — Privacy ×3
- [ ] `[Service that receives form messages]` — Privacy ×2
- [ ] `[Legal basis and consent method]` — Privacy
- [ ] `[AI provider data terms]` — Privacy
- [ ] `[Statement on selling or sharing data]` — Privacy
- [ ] `[Who can access the database]` — Privacy
- [ ] `[MaterniBot hosting provider]` — Privacy
- [ ] `[Hosting provider]` — Privacy
- [ ] `[Email provider]` — Privacy
- [ ] `[Database region]` — Privacy
- [ ] `[Transfer safeguards]` — Privacy
- [ ] `[Retention period for account data]` — Privacy
- [ ] `[Retention period for form messages]` — Privacy
- [ ] `[Retention period for server logs]` — Privacy
- [ ] `[Deletion process and response time]` — Privacy
- [ ] `[MaterniBot deletion process]` — Privacy
- [ ] `[Counsel wording on legal rights and complaints]` — Privacy
- [ ] `[Age and parental consent rule]` — Privacy, Terms
- [ ] `[Security and breach statement]` — Privacy
- [ ] `[Notice of changes]` — Privacy, Terms
- [ ] `[Content licence wording]` — Terms
- [ ] `[Intellectual property wording]` — Terms
- [ ] `[Suspension and closure rules]` — Terms
- [ ] `[Limitation of liability wording from counsel]` — Terms
- [ ] `[Governing law and courts]` — Terms
- [ ] `[Legal contact email]` — Terms

## Before `legalStatus` (`content/config.ts`) becomes `final`

- [ ] Counsel has reviewed all three pages, including the text with no placeholder (D12)
- [ ] A clinician has read the Medical Disclaimer
- [ ] Owner confirms that MaterniBot readings are not medical-grade
- [ ] Statements about data re-checked against the code (see the note at the top of `content/en/legal/privacy.ts`)
- [ ] No placeholder left (a page with one keeps its draft banner even if the status is `final`)
- [ ] Version, date and version history updated
- [ ] `CONSENT_VERSION` in `apps/medsophia/leads.ts` bumped
