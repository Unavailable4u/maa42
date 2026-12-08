# 04 — Content & claims rules (health product)

Maa42's own LinkedIn line is the anchor: **"Our focus is not diagnosis but safer, clearer, and more accessible maternal support beyond hospital visits."** Every sentence on the site must be compatible with it. (Not legal advice — counsel reviews before public launch; decision D12.)

## 1. Voice
Warm, steady, plain language (≈ grade 8), short sentences. Speak to the mother ("you") and her family. Confident about what the product does, humble about what it doesn't. Culturally respectful, never exoticising. No fear-selling or scary statistics.

## 2. Say / don't say
| Don't write | Write instead |
|---|---|
| diagnose, diagnosis tool, clinical engine, clinical AI | supportive guidance, symptom awareness, "when to seek care" |
| clinical oversight, monitored by doctors, doctor-approved, clinically validated, medically proven | share updates with **your own** doctor and family |
| prevents complications, makes pregnancy safer, saves lives | helps you notice warning signs and know when to get help |
| 24/7 doctor / triage hotline | one-tap call to **your chosen** emergency contact (unless a real line exists) |
| "signed / audited by AI" | "AI-drafted summary to share with your doctor" |
| your data is fully secure / unhackable | specific, true statements that match the Privacy Policy |
| any rating, award, user count, partner, testimonial, "as seen in" | nothing — unless it's real, dated, sourced and consented (see §3) |
| solfeggio/"healing frequency" claims for audio | describe the audio as relaxation content only |

## 2b. Always-present statements
- Footer: *"Maa42 provides supportive information and is not a substitute for professional medical advice, diagnosis, or treatment. Not an emergency service."*
- Wherever symptoms/triage appear: *"If you think you or your baby are in danger, call your local emergency number or go to the nearest hospital now."*
- Where the app is promoted: **Beta** label.
- Forms: *"Please don't share medical details here."*

## 3. Gated content (renders only when real)
Files in `apps/web/src/content/en/`: `team.ts`, `testimonials.ts`, `recognition.ts`, `stories.ts`, `stats.ts`, `partners.ts`. All start as **empty arrays**. Each entry requires:
```ts
{ ..., source: 'who/where it came from', consentRef: 'link or note proving permission', verifiedOn: '2027-01-15' }
```
Components return `null` for an empty array — no heading, no placeholder, no empty box. A review rejects any entry missing those fields. **Team** is the one exception: names + roles from LinkedIn are pre-filled with `photo: undefined, bio: undefined`; photos/bios appear only once added.

## 4. Medical content
Lists of warning signs, milestone text, and the 42-day explainer are **"pending clinician review"**. Mark them in code with `// CLINICIAN_REVIEW` and show no "reviewed by" claim. When a clinician reviews, record name/date/scope in `docs/clinical-review.md` and only then may the site say so (D4).

## 5. Statistics & sources
Any number needs a visible source + date beside it. Prefer no numbers.

## 6. Claims checklist (run on every change that touches text)
- [ ] Can we prove it? If not, delete it.
- [ ] Does it imply diagnosis, treatment, or prevention? Reword.
- [ ] Does it imply a real doctor/clinic/partner is involved? Only if true + consented.
- [ ] Does it promise an outcome? Reword to "support".
- [ ] Is there a statistic without source/date? Remove or source it.
- [ ] Is any testimonial/avatar/logo real and consented? Otherwise gated out.
- [ ] Does the page carry the beta label and the not-an-emergency line where needed?

## 7. Language
English first; strings are i18n-ready (PATCH-12). Bangla health copy must be reviewed by a native speaker **and** a clinician — no unreviewed machine translation in production.
