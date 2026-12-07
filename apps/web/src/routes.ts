// The sitemap (docs/01-blueprint.md §5). `patch` = the patch that implements the page (docs/patches/).
export const routes = [
  { path: '/', title: 'Home', patch: 'PATCH-04, PATCH-05' },
  { path: '/product', title: 'Product', patch: 'PATCH-07' },
  { path: '/product/sophia', title: 'Sophia', patch: 'PATCH-07' },
  { path: '/product/recovery-tracker', title: '42-Day Recovery Tracker', patch: 'PATCH-08' },
  { path: '/product/care-circle', title: 'Care Circle', patch: 'PATCH-08' },
  { path: '/product/maternibot', title: 'MaterniBot', patch: 'PATCH-08' },
  { path: '/safety', title: 'Safety & Responsible AI', patch: 'PATCH-09' },
  { path: '/about', title: 'About', patch: 'PATCH-09' },
  { path: '/faq', title: 'FAQ', patch: 'PATCH-09' },
  { path: '/contact', title: 'Contact & Early Access', patch: 'PATCH-10' },
  { path: '/thank-you', title: 'Thank you', patch: 'PATCH-10' },
  { path: '/privacy', title: 'Privacy Policy', patch: 'PATCH-11' },
  { path: '/terms', title: 'Terms of Service', patch: 'PATCH-11' },
  { path: '/medical-disclaimer', title: 'Medical Disclaimer', patch: 'PATCH-11' },
] as const;
