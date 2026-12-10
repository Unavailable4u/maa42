# Open questions

## Data deletion (PATCH-06)
- Limitation: `firestore.rules` forbid clients deleting `users`, `vitalsLogs` and `publicProfiles` documents.
- Interim: "Request data deletion" link (`VITE_FEEDBACK_URL`). Owner must confirm this, name who handles requests and set a response time. The link is hidden while unset.
- Full solution: authenticated server endpoint using the Firebase Admin SDK to delete the user's documents, subcollections, social records and Auth account.

## Other
- Feedback address or form: answered by D10 (PATCH-17). Confirm the mailbox is monitored and fine to publish (it is a personal Gmail address).
- Emergency number (D5).
- Remove demo care-team entries already seeded into existing accounts.

## Sophia urgent-message detection
- Fixed: `src/utils/redFlags.ts` checks messages on the device and the server before the AI is used.
- Open: clinician review of phrases and replies; English only (no Bangla or Banglish); keyword matching will miss some wording.
- Open: add a verified crisis line to the self-harm reply.

## Feature pages (PATCH-08)
- App claims to fix (not repeated on the site): `CareCircleScreen.tsx` still says "Connect instantly with on-call triage" and shows a "24/7" badge on Emergency help. No such service exists (docs/04).
- App demo leftovers: "Upcoming Care Schedule" shows a hard-coded session (2 Nov, 2:00 PM); "Love Tap" is an `alert()` for a seeded contact id that can no longer exist; the tracker's "Update Daily Log" shows a "logged" message but saves nothing; hydration starts at 6 of 8 and is not saved. The pages describe only what really works.
- App kick counter text cites "ACOG Standard" and a "healthy 10-count benchmark". Source it or reword. The site leaves the number out.
- Blueprint §7.5 item 6 (partner alerts, shared appointments, Love Tap) is not built, so the Care Circle page says so instead of promising it.
- `// CLINICIAN_REVIEW`: "Why 42 days?", the four stage notes, trimester bands, baby-size list and warning-sign list. The 5-1-1 numbers are left out until a clinician-approved source exists.
- D5: no verified local mental-health helpline, so the mood note uses generic wording.
- D3: the MaterniBot waitlist button links to `/contact`. PATCH-10 should include a way to join that waitlist.
- Confirm the deployed `firestore.rules` match the repo, and whether `VITE_EMERGENCY_NUMBER` is set in production. The Care Circle page says the call button appears only if a number is set up.
- Reused the hero progress ring: exported `ProgressRing` from `components/home/HeroPhone.tsx` (adds an optional `className`; the hero is unchanged). `App.tsx` was edited only to wire the three routes.

## Trust pages (PATCH-09)
Found in the app while checking page claims (not fixed here, the app is out of scope):
- **Fix before launch:** MaterniBot data is not per user. `/api/bot/*` has no authentication and sends no user id, so reminders, symptom entries and the synced due date are shared. `/safety` and `/faq` say so; update both when it is fixed.
- `/api/chat` and `/api/clinical-summary` have no authentication or rate limit.
- `firestore.rules` let any signed-in user create a conversation or friendship that includes another user, without an accepted request.
- The app does not move the pregnancy week or postpartum day forward by itself. `/faq` says so; check the tracker and home copy.
- Sign-up asks users to agree to Terms and a Privacy Policy that do not exist yet (PATCH-11).
- Home page says "Always points to human care", but some prepared fallback replies (for example, sleep) do not mention a doctor.

Owner to answer or provide:
- Founding story (150–250 words) for `content/about.ts` → `story.paragraphs`. The section is absent in production until then.
- D9: the team list was replaced by the owner's list (PATCH-17). Shuaib supplied his own photo. Emon's photo was supplied by Shuaib: record Emon's own confirmation. Jannatul shows a blank placeholder until her photo arrives, and her consent is still to be recorded.
- The official LinkedIn text says "culturally localized guidance". It is quoted word for word, but the app does not show this today.
- D10: answered (PATCH-17): "Report a safety concern" now opens an email to `config.email`.
- Confirm the FAQ answers marked "⚠️ CONFIRM" in `content/faq.ts` (processors and hosting, deletion, MaterniBot status and readings, pricing, languages).
- `// CLINICIAN_REVIEW`: the "When to seek care now" list, Sophia's level names and "Why 42 days?". Numeric thresholds are left out.
- `/safety` links to `/privacy`, which is a stub until PATCH-11.

Notes:
- `App.tsx` was edited only to wire the three routes. Safety was already in the header and footer.
- The web bundle is now just over Vite's 500 kB warning (about 511 kB, 161 kB gzip). Route splitting fits PATCH-13.

## Contact and lead capture (PATCH-10)
Before the forms go live:
- Set `LEADS_WEBHOOK_URL` on the server (name who receives the leads). Without it, production forms report an error.
- Publish the Privacy Policy (PATCH-11): the forms collect personal details. Then refer to it in the consent sentence (`content/contact.ts`) and bump `CONSENT_VERSION` (`apps/medsophia/leads.ts`).
- Set `TRUST_PROXY_HOPS` to match the host (PATCH-15). If it is wrong behind a proxy, all visitors can share one rate limit.

Owner to answer:
- "I am: expecting / a new mother" comes from blueprint §7.10, but it reveals pregnancy status. Keep it, or drop those two choices? (D12, counsel.)
- Reply time (`contact.details.replyTime`) is empty, so it is hidden. The public email (D10) is now set.

Notes:
- Rate limit: 5 sends per IP per 10 minutes, in memory. Mobile networks often share IP addresses, so watch for real visitors being limited.
- `maternibot` checkbox on the early access form covers the D3 waitlist.
- Analytics: forms dispatch a `maa42:analytics` window event with the event name only. PATCH-13 should listen for it.
- `/safety` "Report a safety concern" still points to LinkedIn or email; it could now point to `/contact` (outside this patch).
- Added outside the listed scope: `content/contact.ts` (copy), `apps/medsophia/leads.ts` and `leads.test.ts` (so `server.ts` stays small and testable), and two routes in `App.tsx`.
- Tests are not part of `npm run lint` or CI. Run `npx tsx --test leads.test.ts src/utils/redFlags.test.ts` in `apps/medsophia`.

## Legal pages (PATCH-11)
The three pages are drafts. Placeholders and launch steps are in `docs/legal-checklist.md`.

For counsel (D12). From secondary summaries of the Personal Data Protection Act, 2026 (Act No. 63 of 2026), so check the Act itself:
- It is reported as passed in April 2026 and mostly deemed in force from 6 November 2025, with the complaints and fines sections waiting for a government notice.
- Health data is reported as sensitive, and anyone under 18 as a child who needs a parent's or guardian's consent. The app has no age check and no parental consent.
- Check the rules on notices, consent, rights, retention, breach notice and sending data abroad.

Found in the app (not fixed here, the app is out of scope):
- **Fix before launch:** the sign-up box says "Terms of Service" and "Privacy Policy" but neither is a link (`AuthModal.tsx`). The same sentence says health data "remains secure and private", which docs/04 does not allow.
- Care contacts without a picture link send the contact's name to `api.dicebear.com` (`CareTeamModal.tsx`). Draw the initials on the device instead, then remove DiceBear from the policy.
- The app loads Google Fonts (`index.html`), although docs/03 §8 says fonts are self-hosted.
- "Delete for everyone" leaves the 80-character preview in the other person's notifications.
- "Remember me" does nothing.
- There is no report button for messages.

Owner to answer:
- The MaterniBot service's code is not in this repo. Confirm what it keeps, for how long, who runs it and whether it sends data anywhere else.
- Set `VITE_FEEDBACK_URL`, or the in-app deletion link the policy mentions stays hidden.

Notes:
- Added outside the listed scope: `components/legal/LegalPage.tsx`, print rules in `styles/index.css`, three routes in `App.tsx`, `docs/legal-checklist.md`.
- Follow-up left by PATCH-10: the consent sentence now mentions the Privacy Policy, the forms link to it and `CONSENT_VERSION` is `2026-12-08`.
- Draft pages are `noindex`.

## English and Bangla (PATCH-12)
Content files named in the sections above are now in `content/en/`, and settings such as the public email are in `content/config.ts`.

Before Bangla can go live (`docs/translation-review.md`):
- Name a native Bangla speaker and a clinician. All sections are unreviewed.
- Counsel (D12): review the Bangla legal pages and consent sentence, and say which language wins if the two differ.

Owner to answer:
- A lead record stores `CONSENT_VERSION` but not the language the person agreed in. Add it in `apps/medsophia/leads.ts` before Bangla goes live?
- The app and the share image (Open Graph) are in English only. Is a Bangla website acceptable while Sophia's urgent-word check does not catch Bangla or Banglish?

Follow-ups:
- A comment in `apps/medsophia/leads.ts` still points to `content/contact.ts` (now `content/en/contact.ts`). Not edited: the app is out of scope.
- PATCH-13: prerendering and the sitemap must include `/bn` only when the review gate is open.

## SEO, prerender, analytics & performance (PATCH-13)
- Analytics: choose Plausible or Umami and set `VITE_ANALYTICS_*` on the production host (`.env.example`). Nothing is sent until then. In Plausible, add the event names from `lib/analytics.ts` as goals (and `metric`, `depth`, `place` as custom properties) to see them in the dashboard.
- Re-run Lighthouse on the deployed domain (PATCH-15). The numbers in the patch file come from a local server without CDN compression: enable gzip/brotli at the host or CDN (Express does not compress).
- Staging should not be indexed: `robots.txt` always allows the site. PATCH-15 should block crawlers on non-production hosts.
- The Home title is 66 characters (blueprint §11.1: ≤ 60). Changing it means changing the Bangla title too and resetting its review flag, so it was left alone.
- Per-page share images exist for English only. Bangla pages use `og-default.png` until Bangla is published; then add Bangla versions (`scripts/og/`). Redo an image when its page H1 changes.
- Search Console / Bing verification (blueprint §11.1) needs a meta tag or DNS record from the owner.
- `pwa_install_guide_view` is defined in `lib/analytics.ts`, but nothing calls it until the install guide page exists (phase 2).
- The Organization schema has no address or founding date. It now includes the e-mail (D10, PATCH-17). Add the others only from facts the owner confirms.
- First-screen blocks no longer fade in on load (needed so prerendered HTML is visible at once). If the owner wants the entrance animation back, it must be CSS-only.

## App visuals, contact and team (PATCH-17)
- Legal drafts still contain `[Privacy contact email]` and `[Legal contact email]`. Decide with counsel which address serves as the privacy and legal contact before filling them.
- The app repo (`shaikh-dotcom/Maa42`) still has the pre-PATCH-06 problems: a placeholder SOS number (`+18005556224`, "1-800-555-MAA42"), and the wording "Verified by Care Team" and "Clinically verified". The website mock-ups copy the app's layout but not that wording. Merge the PATCH-06 fixes into the app before promoting it.
- MaterniBot's backend forces English replies (`FORCE_ENGLISH_REPLIES = True` in `llm.py`), while the app's language setting offers English, Bangla and Japanese. Keep the website wording to "a language setting" until replies follow it.
- Not built, so not claimed on the site: a hands-free Bangla voice assistant, voice-tone distress detection, automatic call/SMS to family or a helpline, GPS location sharing. The MaterniBot backend has a `/voice` endpoint and a red-flag check; there is no device firmware in either repo. Add any of these to the copy only after they exist and the owner confirms.
- The phone mock-ups use the app's tab names and screen titles from `config.appNav` / `config.appTitles`. Update them when the app's navigation changes.

## Accessibility & QA (PATCH-14)
Full results and limits: `docs/qa-report.md`.

Owner to do before launch:
- Have a person use the site with **VoiceOver (iPhone) and TalkBack (Android)**, and test **Safari and Firefox**. The suite only runs Chromium and reads the accessibility tree; it cannot tell how the page sounds. Do the same on the Bangla build once it is reviewed.
- Read the copy against the claims checklist (`docs/04` §6). The test only blocks known-bad wording; "can we prove it?" needs a person.
- Watch the first CI run: the suite passes locally but has not run on GitHub's runners yet.

Owner to answer:
- "Open the app · Beta" opens another domain in the same tab. Keep it, or open a new tab / say so in the link text?
- On wide screens the carousel's arrows show but are both disabled (everything fits). Hide them then? (Needs care so phones do not jump.)
- Should `npm run test:e2e` be part of the Definition of done for every patch that touches UI? `AGENTS.md` now says so for pages, layout and styles.

Follow-ups:
- `docs/04` §3 lists `partners.ts`, which does not exist. Add it (with the gated fields) when partners exist, then add it to `e2e/claims.spec.ts`.
- If Bangla goes live, add `VITE_BN_PREVIEW=true` e2e to CI, or run the main suite against a build that includes Bangla.
- Non-text contrast (icons, field borders) is only checked where axe checks it.
