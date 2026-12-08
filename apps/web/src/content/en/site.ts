// Site-wide English copy. Keep copy OUT of components (see docs/04-content-and-claims.md).
// URLs and switches that do not change with the language are in content/config.ts.
import { config } from '../config';

// Shared by the header "Product" dropdown and the footer. `description` is only shown in the dropdown.
const productLinks = [
  { label: 'Overview', to: '/product', description: 'How the pieces fit together' },
  { label: 'Sophia', to: '/product/sophia', description: 'Your AI companion, for your week or day' },
  { label: 'Recovery Tracker', to: '/product/recovery-tracker', description: 'A gentle 42-day roadmap' },
  { label: 'Care Circle', to: '/product/care-circle', description: 'Share updates with family and your own doctor' },
  { label: 'MaterniBot', to: '/product/maternibot', description: 'A companion for reminders and symptom logs' },
];

export type PageMeta = {
  /** Page title. `<Seo>` appends " | Maa42" unless the title already contains "Maa42". Keep ≤ 60 characters in total. */
  title: string;
  /** Meta description, ≤ 155 characters. Claims rules apply (docs/04-content-and-claims.md). */
  description: string;
  noindex?: boolean;
};

export const site = {
  name: config.name,
  tagline: 'AI-assisted care for the moments mothers need it most.',
  /** Primary call to action. The "Beta" label is mandatory wherever the app is promoted (AGENTS.md). */
  appCta: { label: `Open the app${config.beta ? ' · Beta' : ''}`, to: config.appUrl },
  address: 'Dhaka, Bangladesh',

  nav: {
    product: { label: 'Product', to: '/product', items: productLinks },
    links: [
      { label: 'Safety', to: '/safety' },
      { label: 'About', to: '/about' },
      { label: 'FAQ', to: '/faq' },
    ],
    contact: { label: 'Contact', to: '/contact' },
  },

  footer: {
    product: productLinks,
    company: [
      { label: 'About', to: '/about' },
      { label: 'Safety', to: '/safety' },
      { label: 'FAQ', to: '/faq' },
      { label: 'Contact', to: '/contact' },
    ],
    legal: [
      { label: 'Privacy', to: '/privacy' },
      { label: 'Terms', to: '/terms' },
      { label: 'Medical disclaimer', to: '/medical-disclaimer' },
    ],
  },

  emergency: {
    lead: 'Maa42 is not an emergency service.',
    body: 'If you think you or your baby are in danger, call your local emergency number or go to the nearest hospital now.',
  },

  disclaimer:
    'Maa42 provides supportive information and is not a substitute for professional medical advice, diagnosis, or treatment. Not an emergency service.',

  seo: {
    defaultTitle: 'Maa42 — AI-assisted care for the moments mothers need it most',
    defaultDescription:
      'Helps mothers track symptoms, understand danger signs and know when to seek a doctor, from pregnancy to day 42. Supportive guidance, not diagnosis.',
    titleSuffix: ' | Maa42',
    ogImageAlt: 'Maa42 — AI-assisted care for the moments mothers need it most',
    /** Placeholder metadata for every route. Page patches move their own entry into their page's content file. */
    pages: {
      '/': {
        title: 'Maa42 — AI-assisted maternal care, pregnancy to 42 days postpartum',
        description:
          'Helps mothers track symptoms, understand danger signs and know when to seek a doctor, from pregnancy to day 42. Supportive guidance, not diagnosis.',
      },
      '/product': {
        title: 'Product — pregnancy and postpartum support',
        description:
          'How Maa42 supports mothers through pregnancy and the 42 days after birth: Sophia, the 42-day tracker, Care Circle and MaterniBot.',
      },
      '/product/sophia': {
        title: 'Sophia — AI pregnancy & postpartum companion',
        description:
          'Sophia is an AI companion that gives supportive guidance matched to your week of pregnancy or day after birth, and helps you know when to see a doctor.',
      },
      '/product/recovery-tracker': {
        title: '42-day postpartum recovery & pregnancy tracker',
        description:
          'A gentle roadmap through the 42 days after birth, plus week-by-week support in pregnancy. Daily check-ins, milestones and guided breathing.',
      },
      '/product/care-circle': {
        title: 'Care Circle — share updates with your circle',
        description:
          'Care Circle helps you share updates with your partner, family and your own doctor, and keep your logs and summaries in one place.',
      },
      '/product/maternibot': {
        title: 'MaterniBot — maternal care companion',
        description:
          'Meet MaterniBot, the companion for reminders and symptom logging that works alongside the Maa42 app. Currently a prototype.',
      },
      '/safety': {
        title: 'Safety & responsible AI',
        description:
          'How Maa42 approaches safety: supportive guidance, not diagnosis, clear danger-sign levels, and a steady reminder to seek human care when it matters.',
      },
      '/about': {
        title: 'About Maa42 — AI-assisted maternal care from Dhaka',
        description:
          'Maa42 is a Dhaka-based team, founded in 2025, building AI-assisted care continuity for mothers through pregnancy and postpartum.',
      },
      '/faq': {
        title: 'FAQ — common questions about Maa42',
        description: 'Answers to common questions about Maa42: who it is for, how it works and what it cannot do.',
      },
      '/contact': {
        title: 'Contact & early access',
        description:
          'Get in touch with Maa42, join early access or ask about partnerships. Please don’t share medical details in the form.',
      },
      '/thank-you': {
        title: 'Thank you',
        description: 'Thanks for getting in touch with Maa42.',
        noindex: true,
      },
      '/privacy': {
        title: 'Privacy Policy',
        description: 'How Maa42 handles information on this website and in the app.',
      },
      '/terms': {
        title: 'Terms of Service',
        description: 'The terms for using the Maa42 website and app.',
      },
      '/medical-disclaimer': {
        title: 'Medical Disclaimer',
        description:
          'Maa42 provides supportive information, not medical advice or diagnosis, and is not an emergency service.',
      },
    } as Record<string, PageMeta>,
  },

  notFound: {
    eyebrow: 'Error 404',
    title: 'Let’s get you back on track.',
    boldWord: 'track',
    body: 'We couldn’t find that page. It may have moved, or the link may have a typo.',
    seoTitle: 'Page not found',
    seoDescription: 'We couldn’t find that page on Maa42.',
    links: [
      { label: 'Go to the home page', to: '/' },
      { label: 'See the product', to: '/product' },
      { label: 'Contact us', to: '/contact' },
    ],
  },
};
