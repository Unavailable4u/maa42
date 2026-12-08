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
      ring: { title: '42-day recovery', day: 9, total: 42 },
    },
  },
};

export type HeroContent = typeof home.hero;
export type HeroPhoneContent = HeroContent['phone'];
