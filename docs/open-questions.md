# Open questions

## Data deletion (PATCH-06)
- Limitation: `firestore.rules` forbid clients deleting `users`, `vitalsLogs` and `publicProfiles` documents.
- Interim: "Request data deletion" link (`VITE_FEEDBACK_URL`). Owner must confirm this, name who handles requests and set a response time. The link is hidden while unset.
- Full solution: authenticated server endpoint using the Firebase Admin SDK to delete the user's documents, subcollections, social records and Auth account.

## Other
- Feedback address or form (D10).
- Emergency number (D5).
- Remove demo care-team entries already seeded into existing accounts.
