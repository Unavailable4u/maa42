// The first four show on the home page.
export const faq = [
  {
    q: 'Is Maa42 a replacement for my doctor?',
    a: 'No. Maa42 gives supportive information and does not diagnose or treat. Keep your appointments and ask your own doctor about any concern.',
  },
  {
    q: 'Can I use it in an emergency?',
    a: 'No. Maa42 is not an emergency service. If you think you or your baby are in danger, call your local emergency number or go to the nearest hospital now.',
  },
  {
    q: 'Who is it for?',
    a: 'Mothers in pregnancy and the 42 days after birth, and the family members who support them.',
  },
  { q: 'Is it free?', a: 'It is free during the beta.' },
];

export const sophiaFaq = [
  { q: 'Is Sophia a doctor?', a: 'No. Sophia is an AI companion that gives supportive information.' },
  { q: 'Can Sophia be wrong?', a: 'Yes. Check anything that worries you with your own doctor.' },
  { q: 'Does Sophia alert my family or doctor?', a: 'No. Contact them yourself.' },
];

export const trackerFaq = [
  {
    q: 'Does the tracker diagnose anything?',
    a: 'No. It shows your day or week and helps you notice how you feel. It gives supportive information, not a diagnosis. Talk to your own doctor about any concern.',
  },
  {
    q: 'Are my check-ins saved?',
    a: 'Mood check-ins and baby kick sessions are saved to your account. In this beta the daily check-in sliders and the hydration counter are not saved.',
  },
  {
    q: 'What if I am past day 42?',
    a: 'The 42 days are a guide, not a deadline, and healing can continue after day 42. Keep your appointments and ask your own doctor how you are doing.',
  },
];

export const careCircleFaq = [
  {
    q: 'Who can see my information?',
    a: 'Your care contacts and vitals logs can be read only by your own signed-in account, and nothing goes to your contacts automatically. When you ask for a summary, your latest entry is sent to an AI service to draft it. You decide whether to download and share the PDF.',
  },
  {
    q: 'Does the emergency screen call for help?',
    a: 'No. It lists warning signs and tells you to call your local emergency number or go to the nearest hospital. It does not alert your care circle or anyone else. Maa42 is not an emergency service.',
  },
  {
    q: 'Can my doctor see my logs in Maa42?',
    a: 'No. There is no doctor account or shared view. You can download an AI-drafted summary as a PDF and share it yourself.',
  },
];

export const maternibotFaq = [
  {
    q: 'Can I buy MaterniBot?',
    a: 'MaterniBot is a prototype. The waitlist is the way to ask about it.',
  },
  {
    q: 'Are MaterniBot readings medical-grade?',
    a: 'No. Readings give general wellbeing context only. MaterniBot does not diagnose, so talk to your own doctor about anything that worries you.',
  },
  {
    q: 'What if MaterniBot is offline?',
    a: 'It can take up to two minutes to wake up. The app shows a waking-up screen, then a Try Again button if it cannot connect.',
  },
];

// ---------------------------------------------------------------------------------------------------------------
// The /faq page (docs/01-blueprint.md §7.9, drafts in §15.2). Answers must match apps/medsophia. Re-check on change.
// "⚠️ CONFIRM" marks an answer the owner still has to confirm (docs/open-questions.md).
// The page also publishes these answers as FAQPage JSON-LD, so each answer is plain text.
// ---------------------------------------------------------------------------------------------------------------

export type FaqItem = { id: string; q: string; a: string };
export type FaqGroup = { id: string; title: string; items: FaqItem[] };

// Reuse an answer already shown elsewhere, so the two copies cannot drift apart.
function reuse(list: { q: string; a: string }[], question: string, id: string): FaqItem {
  const found = list.find((item) => item.q === question);
  if (!found) throw new Error(`FAQ question not found: ${question}`);
  return { id, ...found };
}

export const faqPage = {
  hero: {
    title: 'Common questions',
    text: 'Short answers about the Maa42 beta, what it does and what it cannot do.',
  },
  groupsLabel: 'Question topics',
  permalink: 'Link to this answer',

  groups: [
    {
      id: 'getting-started',
      title: 'Getting started',
      items: [
        {
          id: 'what-is-maa42',
          q: 'What is Maa42?',
          a: 'An AI-assisted care companion, in beta, for pregnancy and the 42 days after birth. It helps you note how you feel, learn warning signs and know when to see a doctor.',
        },
        reuse(faq, 'Who is it for?', 'who-is-it-for'),
        {
          id: 'how-do-i-start',
          q: 'How do I start?',
          a: 'Open the app and create an account with your name, email and a password. Say whether you are pregnant or after birth, then enter your due date or your day.',
        },
      ],
    },
    {
      id: 'safety',
      title: 'Safety and medical',
      items: [
        reuse(faq, 'Is Maa42 a replacement for my doctor?', 'is-it-a-doctor'),
        reuse(faq, 'Can I use it in an emergency?', 'emergency'),
        {
          id: 'can-i-trust-sophia',
          q: 'Can I trust Sophia’s answers?',
          a: 'Not on their own. AI can make mistakes. Sophia checks for some urgent English words first, but that check can miss things. Ask your own doctor about anything that worries you.',
        },
        {
          // CLINICIAN_REVIEW: same explainer as the tracker page.
          id: 'why-42-days',
          q: 'Why 42 days?',
          a: 'In many families the weeks after a birth are a traditional time of rest and help. Maa42 uses 42 days, which is six weeks, as a gentle frame. It is a guide, not a deadline.',
        },
      ],
    },
    {
      id: 'privacy',
      title: 'Privacy and data',
      items: [
        {
          id: 'who-can-see-my-information',
          q: 'Who can see my health information?',
          a: 'Database rules limit your private profile, care contacts and vitals logs to your signed-in account. These rules apply to app users, not to whoever manages the database. Text you send to Sophia or use for a summary goes to an AI service. MaterniBot entries are shared.',
        },
        {
          // ⚠️ CONFIRM: the full list of processors, hosting included, and where data is stored (PATCH-11).
          id: 'where-is-my-data',
          q: 'Where is my data kept, and who processes it?',
          a: 'Sign-in and the database use Firebase, a Google service. Questions for Sophia and summary requests are processed by an AI service. MaterniBot has its own prototype service.',
        },
        {
          // ⚠️ CONFIRM: who handles deletion requests, how to send one and the response time.
          id: 'delete-my-data',
          q: 'Can I delete my data?',
          a: 'Not by yourself yet. The app has no delete-account button, and saved vitals logs cannot be edited or deleted in the app. If you see a “Request data deletion” link in the app, use it to ask. No response time is published.',
        },
        {
          id: 'maternibot-privacy',
          q: 'Is what I enter on the MaterniBot screen private?',
          a: 'No. It is not tied to your account and other app users may see it. MaterniBot is a prototype, so don’t enter anything private there.',
        },
      ],
    },
    {
      id: 'sophia',
      title: 'Sophia',
      items: [
        reuse(sophiaFaq, 'Is Sophia a doctor?', 'is-sophia-a-doctor'),
        {
          id: 'does-sophia-know-my-stage',
          q: 'Does Sophia know my stage?',
          a: 'It is sent the week or postpartum day saved in your profile. The app does not move this forward by itself yet, so update it in your profile.',
        },
        {
          id: 'does-sophia-remember',
          q: 'Does Sophia remember what I said earlier?',
          a: 'No. Each question is answered on its own, so include what matters each time.',
        },
        reuse(sophiaFaq, 'Does Sophia alert my family or doctor?', 'does-sophia-alert-anyone'),
      ],
    },
    {
      id: 'tracker',
      title: '42-day tracker',
      items: [
        reuse(trackerFaq, 'Are my check-ins saved?', 'are-check-ins-saved'),
        reuse(trackerFaq, 'What if I am past day 42?', 'past-day-42'),
      ],
    },
    {
      id: 'maternibot',
      title: 'MaterniBot',
      items: [
        {
          // ⚠️ CONFIRM (D3): MaterniBot's status.
          id: 'what-is-maternibot',
          q: 'What is MaterniBot?',
          a: 'A prototype companion that works with the app for reminders, symptom logs and readings.',
        },
        reuse(maternibotFaq, 'Can I buy MaterniBot?', 'can-i-buy-maternibot'),
        // ⚠️ CONFIRM: that the readings are not medical-grade.
        reuse(maternibotFaq, 'Are MaterniBot readings medical-grade?', 'maternibot-readings'),
        reuse(maternibotFaq, 'What if MaterniBot is offline?', 'maternibot-offline'),
      ],
    },
    {
      id: 'care-circle',
      title: 'Care Circle and community',
      items: [
        {
          id: 'connect-with-mothers',
          q: 'How do I connect with other mothers?',
          a: 'Search by name or Maa42 ID and send a request. You can block anyone.',
        },
        {
          id: 'can-my-partner-use-it',
          q: 'Can my partner use it?',
          a: 'There is no separate partner account or shared view yet. You can save your partner as a contact and send them a summary yourself. If they have an account, you can connect and chat.',
        },
        {
          id: 'what-is-the-summary',
          q: 'What is the summary for my doctor?',
          a: 'An AI-drafted summary of your latest vitals entry: blood pressure, weight change and symptoms. The AI is asked to use only what you logged. Check it before you share it.',
        },
        reuse(careCircleFaq, 'Can my doctor see my logs in Maa42?', 'can-my-doctor-see-logs'),
        reuse(careCircleFaq, 'Does the emergency screen call for help?', 'emergency-screen'),
      ],
    },
    {
      id: 'pricing',
      title: 'Pricing and access',
      items: [
        // ⚠️ CONFIRM (D8): pricing during and after the beta.
        reuse(faq, 'Is it free?', 'is-it-free'),
      ],
    },
    {
      id: 'technical',
      title: 'Install and languages',
      items: [
        {
          id: 'install',
          q: 'Do I need to install anything?',
          a: 'No. The app runs in your browser, and you can add it to your phone’s home screen. Sophia needs a connection.',
        },
        {
          // ⚠️ CONFIRM: language coverage in the app and on MaterniBot.
          id: 'languages',
          q: 'What languages are supported?',
          a: 'The app is in English. The MaterniBot screen also has a language setting for English, Bangla or Japanese.',
        },
      ],
    },
  ] as FaqGroup[],
};
