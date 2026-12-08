// Home page copy (docs/01-blueprint.md §7.1). Keep copy OUT of components (AGENTS.md); claims rules: docs/04-content-and-claims.md.
// Gated content (stats, awards, testimonials, partners) must NOT appear in the hero — those files stay empty until real.
import { site } from './site';

export const home = {
  hero: {
    badge: 'Now in beta · Pregnancy to day 42',

    /** H1 = before + accent + after. The accent word is the one ExtraBold word (docs/02 §3). */
    title: {
      before: 'AI-assisted care for the',
      accent: 'moments',
      after: 'mothers need it most.',
    },

    sub: 'Understand what you’re feeling, notice warning signs, and know when to see a doctor — through pregnancy and the 42 days after birth.',

    ctas: {
      /** "Beta" label is mandatory wherever the app is promoted (AGENTS.md) → comes from site.appCta ("Open the app · Beta"). */
      primary: { label: site.appCta.label, to: site.appCta.to },
      /** `/#how` is the "How it works" section built in PATCH-05 (`id="how"`). */
      secondary: { label: 'See how it works', to: '/#how' },
    },

    trustLine: 'Not a diagnosis tool. Built to guide you to human care when it matters.',
    /** Always-present statement wherever symptoms / triage appear (docs/04 §2b). Reuses the footer wording. */
    emergencyLine: `${site.emergency.lead} ${site.emergency.body}`,

    // docs/02 §2: "Understand what you feel" → "Spot danger signs early" → "Know when to see a doctor".
    bullets: [
      { title: 'Understand what you feel' },
      { title: 'Spot danger signs early' },
      { title: 'Know when to see a doctor' },
    ],

    // Bottom chips. Both are true statements from the owner's LinkedIn (docs/02 §2). No user counts, awards or avatars.
    chips: {
      left: { value: 'Built in Dhaka', label: 'Founded 2025' },
      right: { value: 'Pregnancy → Day 42' },
    },

    // Illustrative phone mock, rendered in React (not a screenshot). It mirrors the app's real afterpains example
    // (apps/medsophia SophiaScreen.tsx) and is labelled "Example screen" so it is never mistaken for real user data.
    phone: {
      exampleTag: 'Example screen',
      label:
        'Illustrative example of the Maa42 app. A mother asks Sophia about cramping on day 9 after birth. Sophia explains it is often afterpains, lists three simple comfort steps and says to talk to a doctor if it gets worse. The level shown is routine monitoring, with day 9 of 42 on the recovery ring.',
      assistant: { name: 'Sophia', role: 'AI companion' },
      userMessage: 'I’ve had some cramping today. Is this normal on day 9?',
      // CLINICIAN_REVIEW — medical wording pending clinician review (docs/04 §4). No "reviewed by" claim is made.
      reply: {
        intro:
          'Mild cramping after birth is often your uterus tightening back down (afterpains), especially while breastfeeding.',
        steps: ['A warm compress on your lower belly', 'Empty your bladder regularly', 'Rest lying down between feeds'],
        closing: 'If it gets worse, or you feel unwell, talk to your doctor.',
      },
      // CLINICIAN_REVIEW — level name from docs/01 §7.1 (Routine monitoring → Talk to your doctor → Seek care now).
      triageLabel: 'Routine monitoring',
      ring: {
        title: '42-day recovery',
        day: 9,
        total: 42,
        progress: (day: string, total: string) => `Day ${day} of ${total}`,
      },
    },
  },
};

export type HeroContent = typeof home.hero;
export type HeroPhoneContent = HeroContent['phone'];

export const sections = {
  problem: {
    title: 'Most of motherhood happens between appointments',
    items: [
      'A cramp at week 30, late at night.',
      'A warm forehead on day 9 after birth.',
      'A new feeling, and no idea if it is normal.',
    ],
  },
  features: {
    title: 'Care between visits, with Maa42',
    bold: 'Maa42',
    tabsLabel: 'Maa42 features',
    cta: (name: string) => `Learn about ${name}`,
    example: 'Example screen',
    tabs: [
      {
        id: 'sophia',
        label: 'Sophia',
        to: '/product/sophia',
        text: 'An AI companion for questions that come up at home.',
        benefits: [
          'Guidance matched to your week or day',
          'Plain-language explanations',
          'Reminds you when to talk to a doctor',
        ],
        screen: [
          'Day 9 after birth',
          'Is this cramping normal?',
          'It is often afterpains. If it gets worse, talk to your doctor.',
        ],
      },
      {
        id: 'tracker',
        label: '42-Day Tracker',
        to: '/product/recovery-tracker',
        text: 'A gentle roadmap through recovery after birth.',
        benefits: ['See which day you are on', 'Check in on how you feel', 'Keep your logs in one place'],
        screen: ['Day 9 of 42', 'Mood check-in', 'Hydration'],
      },
      {
        id: 'circle',
        label: 'Care Circle',
        to: '/product/care-circle',
        text: 'Keep the people who support you close.',
        benefits: [
          'Save your partner and doctor as contacts',
          'Prepare a summary for your visit',
          'You choose what to share',
        ],
        screen: ['Your care circle', 'Partner', 'Your own doctor'],
      },
      {
        id: 'bot',
        label: 'MaterniBot',
        to: '/product/maternibot',
        text: 'A companion device, currently a prototype.',
        benefits: ['Built for reminders', 'Built for symptom logs', 'Offers a Bangla language setting'],
        screen: ['MaterniBot prototype', 'Reminder', 'Symptom log'],
      },
    ],
  },
  bento: {
    title: 'Everything a mother needs, gently',
    bold: 'gently',
    stage: {
      title: 'Stage-aware guidance',
      text: 'Information that follows your week of pregnancy or your day after birth.',
    },
    // CLINICIAN_REVIEW: level names from docs/01 §7.1.
    triage: {
      title: 'Clear danger signs',
      text: 'Example of the three levels of guidance.',
      labels: { low: 'Routine monitoring', mid: 'Talk to your doctor', high: 'Seek care now' },
    },
    privacy: {
      title: 'Private by design',
      text: 'Database rules limit your private health profile and logs to your own signed-in account.',
    },
    language: {
      title: 'Speaks your language',
      text: 'The app is in English today. The MaterniBot screen also offers Bangla.',
    },
    share: { title: 'Share with your circle', text: 'Take a summary to your family and your own doctor.' },
  },
  how: {
    title: 'How it works',
    steps: [
      { title: 'Tell us where you are', text: 'Your due date or your day after birth.' },
      { title: 'Ask, log and track', text: 'Sophia gives supportive guidance for your stage.' },
      { title: 'Share and get care', text: 'Show your circle, and see a doctor with a clear summary.' },
    ],
  },
  scenarios: {
    title: 'Moments Maa42 is made for',
    tag: 'Scenario',
    items: [
      {
        title: 'A 3 AM cramp',
        text: 'You want to understand what you feel and know what would mean calling a doctor.',
      },
      {
        title: 'A fever worry on day 9',
        text: 'You need a clear nudge toward care, without waiting for the next visit.',
      },
      { title: 'A partner who wants to help', text: 'They want to know how you are doing and who to call.' },
    ],
  },
  safety: {
    title: 'Our safety promise',
    principles: ['Supportive, not diagnostic', 'Private by design', 'Always points to human care'],
    link: { label: 'Read about safety', to: '/safety' },
  },
  gated: { testimonials: 'In their words', recognition: 'Recognition', stories: 'Stories' },
  faq: { title: 'Common questions', link: { label: 'All questions', to: '/faq' } },
  cta: {
    title: 'Be part of early access',
    text: 'Maa42 is in beta. Please don’t share medical details when you contact us.',
    link: { label: 'Get early access', to: '/contact' },
  },
};
export type Sections = typeof sections;
