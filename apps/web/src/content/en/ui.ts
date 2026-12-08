// Small interface strings: accessible names, controls and labels that belong to no single page.
export const ui = {
  homeLink: 'Maa42 home',
  skipToContent: 'Skip to content',
  emergencyInfo: 'Emergency information',
  newTab: '(opens in a new tab)',
  mainNav: 'Main',
  footerNav: 'Footer',
  mobileNav: 'Mobile',
  menu: 'Menu',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  openApp: 'Open the app',
  language: 'Language',
  footerColumns: { product: 'Product', company: 'Company', legal: 'Legal' },
  carousel: {
    previous: 'Previous',
    next: 'Next',
    slide: (index: string, total: string) => `${index} of ${total}`,
    slides: (label: string) => `${label}: slides`,
  },
  currentLevel: 'Current level',
  notBuilt: 'Not built yet',
  builtIn: 'This page is built in',
  seePatches: 'see',
  /** Shown only on Bangla pages that are not reviewed yet (development and preview builds). */
  unreviewedTranslation: 'Draft translation — not reviewed',
};
