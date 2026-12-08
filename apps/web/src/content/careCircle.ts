// Care Circle page copy. Must match apps/medsophia (CareCircleScreen.tsx, CareTeamModal.tsx, ContactMemberModal.tsx,
// SosModal.tsx, PdfPreviewModal.tsx, hooks/useVitals.ts, hooks/useFriends.ts, ChatModal.tsx, types.ts, firestore.rules,
// server.ts /api/clinical-summary). Re-check this page when they change.
// Claims rules: docs/04-content-and-claims.md. Describe only what the app really does today.
export const careCircle = {
  hero: {
    title: 'The people who care for you, in one place',
    text: 'Save your partner, family and your own doctor as contacts. Log how you are doing and prepare a summary for your visit. The app is in beta.',
  },

  // Source: CareTeamModal.tsx (name, role, facility, next-appointment note) and ContactMemberModal.tsx
  // ("Maa42 can’t call or message this contact from here yet"). The people shown are examples, not real users.
  circle: {
    title: 'Who is in your circle',
    text: 'You decide who to add. Each person is a name, a role, where they are and a short note, such as their next appointment.',
    tag: 'Illustration',
    people: [
      { title: 'Partner or main helper', text: 'The person closest to you day to day.' },
      { title: 'Family and friends', text: 'Anyone who helps at home.' },
      { title: 'Your own doctor', text: 'For example, your OB-GYN.' },
      { title: 'Another specialist', text: 'Anyone else involved in your care.' },
    ],
    limits:
      'Contacts are saved for your reference. They do not need an account and they are not notified. Maa42 cannot call or message them from inside the app yet, so use your phone.',
  },

  // Source: SosModal.tsx. The app's call button renders only if VITE_EMERGENCY_NUMBER is set at build time
  // (apps/medsophia/.env.example leaves it empty). Re-check this block when D5 is answered or that variable is set.
  // CLINICIAN_REVIEW: the warning-sign list is copied from the app and is pending clinician review. Numbers from the app
  // (the 5-1-1 rule, "soaking a pad in an hour") are left out until a clinician-approved source exists.
  sos: {
    title: 'The urgent help screen',
    text: 'From the Care Circle screen you can open two tools.',
    parts: [
      {
        title: 'Contraction timer',
        text: 'Tap when a contraction starts and again when it ends, and pick Mild, Moderate or Intense. The screen also reminds you of a common rule of thumb for when to call your doctor or go to the hospital.',
      },
      {
        title: 'Emergency help',
        text: 'Lists warning signs and tells you to call your local emergency number or go to the nearest hospital now. It does not alert your care circle or anyone else. A call button appears only if a local emergency number has been set up in the app.',
      },
    ],
    signsTitle: 'Warning signs the app lists',
    signsIntro: 'Get medical care now for signs like these. This list is not complete.',
    signs: [
      'Heavy vaginal bleeding',
      'Sudden, severe swelling in hands, feet or face, with flashes in your vision',
      'Sharp belly pain that does not ease',
      'A noticeable drop in your baby’s movements, or none',
      'A gush or steady trickle of watery fluid',
    ],
  },

  // Source: CareCircleScreen.tsx, hooks/useVitals.ts, firestore.rules (vitalsLogs: create and read only).
  vitals: {
    title: 'Log your own vitals',
    text: 'Type in your blood pressure, weight change and any symptoms. You enter these yourself. MaterniBot does not measure blood pressure or weight.',
    points: [
      'Entries are saved to your account.',
      'Entries cannot be edited or deleted after saving, so check them before you save.',
    ],
  },

  // Source: server.ts /api/clinical-summary (the AI is told to use only what was logged and to give no diagnosis;
  // a plain list of the logged values is returned if the AI is unreachable), CareCircleScreen.tsx (only the latest
  // entry is used), PdfPreviewModal.tsx (preview, PDF download, "AI-drafted summary ... review with your doctor").
  summary: {
    title: 'An AI-drafted summary for your visit',
    steps: [
      { title: 'You log', text: 'Save an entry in the Care Circle screen.' },
      {
        title: 'AI drafts',
        text: 'Tap Regenerate Summary. Your latest entry is sent to an AI service, which is asked to write short bullet points from only what you logged.',
      },
      {
        title: 'You review and share',
        text: 'Preview it, download it as a PDF and read it before you share it. AI can make mistakes.',
      },
    ],
    note: 'If the AI cannot be reached, you get a plain list of what you logged instead.',
  },

  // Source: CareCircleScreen.tsx (the "Love Tap" button is a placeholder alert for a seeded contact id that no longer
  // exists, so it is not described), hooks/useFriends.ts, types.ts NotificationType (only friend request, accepted, message).
  partner: {
    title: 'For your partner and family',
    items: [
      { title: 'Save them as contacts', text: 'Add their name, role and a short note.' },
      { title: 'Share your summary', text: 'Download the PDF and send it yourself, if you choose.' },
      {
        title: 'Connect in the app',
        text: 'If they use Maa42 too, you can find each other by name or Maa42 ID and chat.',
      },
    ],
    notYet:
      'Maa42 does not yet send alerts or appointments to your partner, and it cannot call or message saved contacts from inside the app.',
  },

  // Source: hooks/useFriends.ts (search by name or Maa42 ID, requests, block), ChatModal.tsx (delete for everyone,
  // block confirmation text), types.ts PublicProfile ("Never put health data here"), firestore.rules.
  community: {
    title: 'Messages and community',
    items: [
      'Search for other Maa42 members by name or Maa42 ID.',
      'Send a connection request, then chat one to one.',
      'Delete a message you sent, for everyone in the chat.',
      'Block anyone. The conversation disappears for both of you, and you can unblock them later from your Profile.',
    ],
    note: 'Only your name and Maa42 ID are searchable. Your searchable profile holds no health data.',
  },

  // Source: firestore.rules (careTeam and vitalsLogs readable only by the owner; vitalsLogs append-only; publicProfiles
  // hold no health data). Same wording style as the home page "Private by design" card. Re-check that the deployed rules
  // match the file (docs/open-questions.md).
  privacy: {
    title: 'Private by design',
    items: [
      'Database rules limit your care contacts and vitals logs to your own signed-in account.',
      'Nothing is sent to your contacts automatically.',
      'The only other step is the AI service that drafts your summary from your latest entry, when you ask for it.',
      'Your searchable profile has no health data.',
    ],
  },
};
