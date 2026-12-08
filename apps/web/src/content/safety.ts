// Safety page copy (docs/01-blueprint.md §7.7). Must match apps/medsophia (server.ts, SophiaScreen.tsx, SosModal.tsx,
// BotScreen.tsx, hooks/useAuth.ts, hooks/useMessages.ts, utils/redFlags.ts, firestore.rules). Re-check this page when
// they change. Claims rules: docs/04-content-and-claims.md.

/** Decision D4: filled only when a real, consented reviewer exists (and docs/clinical-review.md records the review). */
export type Oversight = {
  title: string;
  text: string;
  source: string;
  consentRef: string;
  verifiedOn: string;
};

const oversight: Oversight | null = null;

export const safety = {
  hero: {
    title: 'Supportive care, honest limits',
    text: 'What Maa42 is built to do, where it can fall short, and when to get help from a person. The app is in beta.',
  },

  promise: {
    title: 'Our promise',
    items: [
      {
        title: 'We support, we don’t diagnose',
        text: 'Maa42 gives information. Your own doctor decides what it means.',
      },
      {
        title: 'We point you to human care',
        text: 'We aim to say when to see a doctor or get urgent help. Software can miss it, so never wait for the app.',
      },
      {
        title: 'Your logs, not made-up ones',
        text: 'The summary for your doctor is meant to use only what you logged. Check it before you share it.',
      },
      {
        title: 'You choose what to share',
        text: 'Nothing is sent to your care contacts automatically. The limits are listed under data and privacy below.',
      },
    ],
  },

  sophia: {
    title: 'How Sophia is designed to behave',
    items: [
      {
        title: 'Matched to your stage',
        text: 'Your week of pregnancy or day after birth, as set in your profile, is sent with each question.',
      },
      {
        title: 'Urgent words are checked first',
        text: 'Some English words and phrases get a fixed reply telling you to get help, without asking the AI. This check can miss things, and it can also flag things that are not urgent.',
      },
      {
        title: 'Warm and plain',
        text: 'The AI is asked to acknowledge how you feel, explain in plain language and suggest a few comfort steps.',
      },
      {
        // CLINICIAN_REVIEW: level names are the ones in the app's instructions to the AI (server.ts).
        title: 'Levels of concern',
        text: 'When relevant, the AI is asked to say Low Risk / Routine Monitoring, Moderate, or Seek Care Now. A level is not a diagnosis.',
      },
      {
        title: 'Back to your own doctor',
        text: 'The AI is told not to diagnose, never to claim it has alerted anyone, and to remind you to see your doctor about sudden or severe changes.',
      },
      {
        title: 'When the AI is unreachable',
        text: 'You may get a short prepared reply. It may not answer your question.',
      },
    ],
    note: 'These are instructions and checks, not guarantees. AI replies vary.',
  },

  // CLINICIAN_REVIEW: warning signs gathered from the app (SosModal.tsx, server.ts, utils/redFlags.ts) and pending
  // clinician review. The app's numeric thresholds are left out until a clinician-approved source exists.
  seekCare: {
    title: 'When to seek care now',
    intro: 'Get medical care now for signs like these. This list is not complete.',
    signs: [
      'Any bleeding or leaking fluid during pregnancy',
      'Heavy bleeding or large clots after birth',
      'Severe headache, or changes in your vision',
      'Sudden, severe swelling of your face, hands or feet',
      'Sharp or severe belly pain that does not ease',
      'Regular, painful contractions before your baby is due',
      'Your baby moving less than usual, or not at all',
      'Fever after birth',
      'Redness, warmth or discharge from a caesarean wound or a tear',
      'Trouble breathing, chest pain, a seizure or fainting',
      'Thoughts of harming yourself or your baby',
    ],
    note: 'If something feels wrong and it is not on this list, still get care.',
  },

  limits: {
    title: 'The limits of AI',
    items: [
      'It can be wrong, even when it sounds sure.',
      'It cannot examine you or your baby.',
      'It cannot call anyone or send help.',
      'The urgent-word check works in English only.',
      'It is not an emergency service.',
    ],
  },

  data: {
    title: 'Data and privacy, in short',
    items: [
      {
        title: 'What your account holds',
        text: 'Your email sign-in, name and stage, plus what you add: mood check-ins, kick sessions, care contacts, vitals logs and messages.',
      },
      {
        title: 'Where it is kept',
        text: 'The app uses Firebase, a Google service, for sign-in and its database.',
      },
      {
        title: 'Who can read it',
        text: 'Database rules limit your private profile, care contacts and vitals logs to your signed-in account, and messages to the people in the chat. These rules apply to app users, not to whoever manages the database.',
      },
      {
        title: 'What others can find',
        text: 'Signed-in members can find your name and Maa42 ID. That searchable profile holds no health data.',
      },
      {
        title: 'What goes to an AI service',
        text: 'A question to Sophia goes with your name and stage, unless the urgent-word check answers it first. A summary request sends your latest vitals entry and stage. The Sophia chat is not saved to your account.',
      },
      {
        title: 'MaterniBot is shared',
        text: 'What you enter on the MaterniBot screen goes to a prototype service and is not tied to your account. Other app users may see it, so don’t enter anything private.',
      },
      {
        title: 'Deleting your data',
        text: 'There is no delete-account button yet, and saved vitals logs cannot be edited or deleted in the app. If you see a “Request data deletion” link in the app, use it to ask.',
      },
    ],
    link: { label: 'Privacy Policy', to: '/privacy' },
  },

  oversight: oversight as Oversight | null,

  // Contact comes from config (content/site.ts): email if set (decision D10), otherwise LinkedIn.
  report: {
    title: 'Report a safety concern',
    text: 'Tell us if something on this site or in the app seems wrong or unsafe. This is not for emergencies, and please don’t share medical details.',
    emailLabel: 'Email a safety concern',
    emailSubject: 'Safety concern',
    linkedinLabel: 'Reach us on LinkedIn',
    newTab: '(opens in a new tab)',
  },
};
