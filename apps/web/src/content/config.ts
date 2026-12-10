// Settings that are the same in every language: URLs, switches and facts that are not copy.
// Words people read live in content/en/* and content/bn/*.

const beta = true;
// The MedSophia app is its own site and its own repo (shaikh-dotcom/Maa42); the website only links to it (PATCH-16).
// Change the address with VITE_APP_URL when it moves (for example to app.maa42.com). Empty counts as not set.
const DEFAULT_APP_URL = 'https://medsophia-maa42.onrender.com/';
const appUrl = (import.meta.env.VITE_APP_URL as string | undefined)?.trim() || DEFAULT_APP_URL;
// Public origin of the marketing site. Used for canonical + Open Graph absolute URLs (lib/seo.tsx).
const siteUrl = ((import.meta.env.VITE_SITE_URL as string | undefined) ?? 'https://maa42.com').replace(/\/+$/, '');

export const config = {
  name: 'Maa42',
  url: siteUrl,
  appUrl,
  beta,
  social: { linkedin: 'https://www.linkedin.com/company/maa42/' },
  email: 'mdemonchawdhury72@gmail.com', // decision D10 — owner-provided public contact; components still hide it if emptied
  ogImage: '/og-default.png', // 1200×630, public/og-default.png
  /**
   * Share images of single pages (1200×630, public/og/, English). Keyed by route path; every other page, and every page in
   * Bangla, uses `ogImage`. They are drawn from each page's H1 with scripts/og/generate.py: redo them when that H1 changes.
   */
  ogImages: {
    '/product': '/og/product.png',
    '/product/sophia': '/og/sophia.png',
    '/product/recovery-tracker': '/og/recovery-tracker.png',
    '/product/care-circle': '/og/care-circle.png',
    '/product/maternibot': '/og/maternibot.png',
    '/safety': '/og/safety.png',
    '/about': '/og/about.png',
    '/faq': '/og/faq.png',
    '/contact': '/og/contact.png',
  } as Readonly<Record<string, string>>,

  /**
   * The app's own bottom navigation and screen titles, copied from the app repo (apps/medsophia: BottomNav.tsx, Header.tsx).
   * The app is in English, so these are NOT translated, in Bangla too (docs/translation-review.md). Used by the phone
   * mock-ups (components/ui/AppChrome.tsx). When the app's tabs change, change this list.
   * `resources` opens a panel in the app instead of a screen, so it has no title below.
   */
  appNav: [
    { id: 'home', label: 'Home' },
    { id: 'sophia', label: 'Sophia' },
    { id: 'tracker', label: 'Tracker' },
    { id: 'bot', label: 'MaterniBot' },
    { id: 'resources', label: 'Resources' },
    { id: 'messages', label: 'Messages' },
    { id: 'circle', label: 'Care Circle' },
  ] as const,
  appTitles: {
    home: 'Home Dashboard',
    sophia: 'Sophia AI Chat',
    tracker: 'Maa42 Tracker',
    bot: 'MaterniBot',
    messages: 'Messages',
    circle: 'Care Circle',
  } as const,
  /** Sub-title the app shows under the screen title. Same example mother in every mock-up: day 9 after birth. */
  appExampleSubtitle: 'Fourth Trimester • Day 9 of 42',

  /** Routes (without the language prefix) whose first section is a dark hero: the header is transparent over it. */
  darkHeroPaths: ['/'] as readonly string[],
  /** Routes that show the slim emergency strip under the header (symptom / triage pages). The footer always shows it. */
  stripPaths: [
    '/product/sophia',
    '/product/recovery-tracker',
    '/product/care-circle',
    '/product/maternibot',
    '/safety',
  ] as readonly string[],
  // Decision D5: wording stays generic until the owner confirms local numbers. Entries render automatically; never guess
  // one. Each needs a label in both languages, so a number can never appear in English only.
  localNumbers: [] as ReadonlyArray<{ label: { en: string; bn: string }; number: string }>,

  /** Legal pages: 'draft' shows the banner and keeps them out of search. Must be 'final' before launch (PATCH-15). */
  legalStatus: 'draft' as 'draft' | 'final',
};
