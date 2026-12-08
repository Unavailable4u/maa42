# Open questions

## Data deletion (PATCH-06)
- Limitation: `firestore.rules` forbid clients deleting `users`, `vitalsLogs` and `publicProfiles` documents.
- Interim: "Request data deletion" link (`VITE_FEEDBACK_URL`). Owner must confirm this, name who handles requests and set a response time. The link is hidden while unset.
- Full solution: authenticated server endpoint using the Firebase Admin SDK to delete the user's documents, subcollections, social records and Auth account.

## Other
- Feedback address or form (D10).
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
- D9: confirm all three people agree to be named; photos and bios need `consentRef` and `verifiedOn` in `content/team.ts`.
- The official LinkedIn text says "culturally localized guidance". It is quoted word for word, but the app does not show this today.
- D10: with no safety email, "Report a safety concern" links to LinkedIn. Confirm the page can receive messages, or set `site.email`.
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
- Reply time (`contact.details.replyTime`) and public email (D10) are empty, so both are hidden.

Notes:
- Rate limit: 5 sends per IP per 10 minutes, in memory. Mobile networks often share IP addresses, so watch for real visitors being limited.
- `maternibot` checkbox on the early access form covers the D3 waitlist.
- Analytics: forms dispatch a `maa42:analytics` window event with the event name only. PATCH-13 should listen for it.
- `/safety` "Report a safety concern" still points to LinkedIn or email; it could now point to `/contact` (outside this patch).
- Added outside the listed scope: `content/contact.ts` (copy), `apps/medsophia/leads.ts` and `leads.test.ts` (so `server.ts` stays small and testable), and two routes in `App.tsx`.
- Tests are not part of `npm run lint` or CI. Run `npx tsx --test leads.test.ts src/utils/redFlags.test.ts` in `apps/medsophia`.
