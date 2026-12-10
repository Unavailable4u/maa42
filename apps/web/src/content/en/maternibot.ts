// MaterniBot page copy. Must match apps/medsophia (BotScreen.tsx, server.ts /api/bot/*, types.ts). Re-check when they change.
//
// Decision D3 (docs/05-decisions.md): until the owner answers, MaterniBot is a PROTOTYPE with a waitlist.
// That means no price, no hardware specifications, no device photo and no release date. To switch the page to another
// variant (a real device in a pilot, or software only), add an entry below with owner-confirmed facts, point `variant`
// at it, and update `seo.pages['/product/maternibot']` in content/en/site.ts (and the same two in content/bn) to match.
// Claims rules: docs/04-content-and-claims.md.

const prototype = {
  hero: {
    badge: 'Prototype',
    title: 'MaterniBot, a companion in prototype',
    text: 'MaterniBot works alongside the Maa42 app for reminders, symptom logs and readings. It is a prototype.',
    cta: { label: 'Join the MaterniBot waitlist', to: '/contact' },
  },

  // Source: BotScreen.tsx (readings tiles, reminder categories, symptom log with red_flag marking, language list).
  what: {
    title: 'What it does today',
    items: [
      {
        title: 'Latest readings',
        text: 'When a MaterniBot prototype is connected, the app shows its most recent heart rate, SpO2, room temperature and humidity, and when they were taken.',
      },
      {
        title: 'Reminders',
        text: 'Set reminders in the app for medicine (with name, dose and how often), water, vitamins, appointments or anything else. Remove them when you are done.',
      },
      {
        title: 'Symptom log',
        text: 'Type a symptom to log it. Entries the companion flags are marked, with a note to consider contacting your provider. It can miss things and it is not a diagnosis.',
      },
      {
        title: 'Languages',
        text: 'A language setting offers English, Bangla or Japanese.',
      },
    ],
  },

  // Source: BotScreen.tsx "Pregnancy Profile Sync" (due date + language sent to the bot; both weeks shown side by side).
  sync: {
    title: 'Stays in step with the app',
    text: 'The app can send your due date and language to MaterniBot, and shows your week on the app and on MaterniBot, side by side. Set your due date in your profile first.',
  },

  // Source: BotScreen.tsx dashboard (connection banner, "Pregnancy Profile Sync" card, "Live Readings" tiles, "Reminders").
  // Reading values are left as "—" and the sync card shows the app's own empty states ("No due date set", "Not set yet"), so
  // no health numbers or dates are shown that could be mistaken for real data. Strings the app itself shows are copied as they
  // are in the app (English).
  preview: {
    title: 'A look at the dashboard',
    tag: 'Example screen',
    label:
      'Illustrative example of the MaterniBot screen in the Maa42 app: a connected status, the profile sync card, four reading tiles with no values yet, and one reminder.',
    name: 'MaterniBot',
    status: 'Connected to your desktop companion',
    sync: {
      title: 'Pregnancy Profile Sync',
      onApp: 'On this app',
      onBot: 'On MaterniBot',
      appValue: 'Day 9',
      noDueDate: 'No due date set',
      notSet: 'Not set yet',
      language: 'English',
      button: 'Sync to Bot',
    },
    readingsTitle: 'Live Readings',
    lastReading: 'Last reading never',
    tiles: ['Heart Rate', 'SpO2', 'Room Temp', 'Humidity'],
    empty: '—',
    caption: 'Values appear here when a MaterniBot prototype is connected.',
    remindersTitle: 'Reminders',
    add: 'Add',
    reminder: { text: 'Drink some water', kind: 'Water' },
  },

  // Source: BotScreen.tsx (waking screen "up to two minutes on a cold start", unreachable screen with Try Again,
  // online/offline banner) and server.ts callBot / keep-alive notes.
  reliability: {
    title: 'If it is asleep or offline',
    text: 'MaterniBot can take up to two minutes to wake up. The app shows a waking-up screen, then a Try Again button if it cannot connect, and a connected or unreachable status after that.',
  },

  readings: {
    title: 'What the readings mean, and what they do not',
    text: 'Readings give general wellbeing context only. They are not medical-grade measurements and they are not a diagnosis. If you feel unwell, or something worries you, contact your own doctor.',
  },

  cta: {
    title: 'Hear more about MaterniBot',
    text: 'MaterniBot is a prototype. Please don’t share medical details when you contact us.',
    link: { label: 'Join the MaterniBot waitlist', to: '/contact' },
  },
};

const variants = { prototype };
const variant: keyof typeof variants = 'prototype';

export const maternibot = variants[variant];
