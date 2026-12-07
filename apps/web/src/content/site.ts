// Single source of truth for site-wide content. Keep copy OUT of components (see docs/04-content-and-claims.md).
export const site = {
  name: 'Maa42',
  tagline: 'AI-assisted care for the moments mothers need it most.',
  // The MedSophia app is part of this repo and mounted at /app (PATCH-03). Override in dev with VITE_APP_URL.
  appUrl: (import.meta.env.VITE_APP_URL as string | undefined) ?? '/app/',
  beta: true,
  social: { linkedin: 'https://www.linkedin.com/company/maa42/' },
  email: '', // decision D10 — leave empty until confirmed; components must hide empty values
  nav: [
    { label: 'Product', to: '/product' },
    { label: 'Safety', to: '/safety' },
    { label: 'About', to: '/about' },
    { label: 'FAQ', to: '/faq' },
  ],
  footer: {
    product: [
      { label: 'Overview', to: '/product' },
      { label: 'Sophia', to: '/product/sophia' },
      { label: 'Recovery Tracker', to: '/product/recovery-tracker' },
      { label: 'Care Circle', to: '/product/care-circle' },
      { label: 'MaterniBot', to: '/product/maternibot' },
    ],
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
  disclaimer: 'Maa42 provides supportive information and is not a substitute for professional medical advice, diagnosis, or treatment. Not an emergency service.',
} as const;
