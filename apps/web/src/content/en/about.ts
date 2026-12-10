// About page copy (docs/01-blueprint.md §7.8). Claims rules: docs/04-content-and-claims.md.

/** Gated (docs/04 §3): advisors and partners appear only when real and consented (decision D4). */
export type Advisor = {
  name: string;
  role: string;
  source: string;
  consentRef: string;
  verifiedOn: string;
};

const advisors: Advisor[] = [];

export const about = {
  hero: {
    title: 'Built in Dhaka, for mothers',
    text: 'Maa42 is a small team founded in 2025. The app is in beta.',
  },

  mission: {
    title: 'What we are building',
    // The official LinkedIn "About" text, word for word (docs/01 §1.1). Change it only if LinkedIn changes.
    quote:
      'Maa42 is building AI-assisted care continuity for mothers through pregnancy and postpartum. We help mothers track symptoms, understand danger signs, receive culturally localized guidance, and know when to seek human medical support. Our focus is not diagnosis but safer, clearer, and more accessible maternal support beyond hospital visits.',
    attribution: 'From the Maa42 LinkedIn page',
    note: 'This is our direction, not a finished product. The app is in beta and in English today.',
  },

  story: {
    title: 'Why we started',
    /** The founders' own words, one string per paragraph. While empty, production builds omit the whole section. */
    paragraphs: [] as string[],
    // Development only: Vite replaces DEV with `false` in production, so this text is not even bundled.
    placeholder: import.meta.env.DEV
      ? '[OWNER TO WRITE] The founding story, 150–250 words, in the founders’ own words. Add it to `story.paragraphs` in content/en/about.ts. This box shows in development only.'
      : '',
  },

  values: {
    title: 'What we believe',
    items: [
      { title: 'Care continuity', text: 'Support should not stop between hospital visits.' },
      { title: 'Cultural respect', text: 'Family and tradition shape how mothers recover, and deserve respect.' },
      { title: 'Honesty about limits', text: 'We say what the product cannot do as plainly as what it can.' },
      { title: 'Privacy first', text: 'Health information is personal. We aim to be clear about where it goes.' },
    ],
  },

  team: {
    title: 'The team',
    photoPending: (name: string) => `Photo of ${name} to be added`,
    linkedinLabel: (name: string) => `LinkedIn profile of ${name} (opens in a new tab)`,
  },

  // Verified dates only. Add a milestone only with a date that can be proven.
  timeline: {
    title: 'Timeline',
    items: [{ date: '2025', text: 'Maa42 is founded in Dhaka.', source: 'Maa42 LinkedIn page (docs/01 §1.1)' }],
  },

  recognition: { title: 'Recognition' },

  advisors: { title: 'Advisors and partners', items: advisors },

  contact: {
    title: 'Get in touch',
    text: 'Questions, partnerships or joining the work. Please don’t share medical details.',
    link: { label: 'Contact us', to: '/contact' },
  },
};
