// Review status of every Bangla section. THIS FILE DECIDES WHETHER BANGLA IS PUBLISHED.
//
// The Bangla text is a machine-written draft. Until EVERY entry below is signed off, a production build leaves Bangla
// out completely (vite.config.ts), the language switcher stays hidden and "/bn" shows the 404 page.
//
// To sign off an entry: a native Bangla speaker reads the file, and for `health: true` a clinician reads it too
// (docs/04-content-and-claims.md §7). Then set needsReview: false and fill in { name, date: 'YYYY-MM-DD' }.
// When a translation OR its English source changes later, set needsReview back to true.
// How to review: docs/translation-review.md
import type { Review } from '../../lib/i18n-gate';
import type { Dictionary } from '../types';

const draft = (health: boolean): Review => ({ needsReview: true, health, nativeSpeaker: null, clinician: null });

// One entry per dictionary section, so a new section cannot be added without a status.
export const bnReview: Record<keyof Dictionary, Review> = {
  // site.ts
  site: draft(true),
  // ui.ts
  ui: draft(false),
  // home.ts
  home: draft(true),
  sections: draft(true),
  // product.ts, sophia.ts, tracker.ts, careCircle.ts, maternibot.ts, safety.ts
  product: draft(true),
  sophia: draft(true),
  tracker: draft(true),
  careCircle: draft(true),
  maternibot: draft(true),
  safety: draft(true),
  // about.ts
  about: draft(true),
  // faq.ts
  faq: draft(true),
  sophiaFaq: draft(true),
  trackerFaq: draft(true),
  careCircleFaq: draft(true),
  maternibotFaq: draft(true),
  faqPage: draft(true),
  // contact.ts (it has the emergency notice; the consent sentence also needs counsel)
  contact: draft(true),
  thankYou: draft(false),
  // legal/ (counsel must also approve these, decision D12)
  legal: draft(false),
  privacy: draft(true),
  terms: draft(true),
  disclaimer: draft(true),
  // team.ts, testimonials.ts, recognition.ts, stories.ts
  team: draft(false),
  testimonials: draft(false),
  recognition: draft(false),
  stories: draft(false),
};
