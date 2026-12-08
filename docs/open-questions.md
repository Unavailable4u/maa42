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
