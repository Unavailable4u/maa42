// Route-level code splitting (PATCH-13). Every page except Home is its own chunk, so a visitor downloads only the page
// they open. Home stays in the main bundle: it is the entry for most visits and its content is the largest paint.
import type { ComponentType } from 'react';

type Loader = () => Promise<{ default: ComponentType }>;

/** Route path (no language prefix) → the page's file name in this folder, and how to load it. */
export const lazyPages: Record<string, { file: string; load: Loader }> = {
  '/product': { file: 'Product', load: () => import('./Product') },
  '/product/sophia': { file: 'Sophia', load: () => import('./Sophia') },
  '/product/recovery-tracker': { file: 'RecoveryTracker', load: () => import('./RecoveryTracker') },
  '/product/care-circle': { file: 'CareCircle', load: () => import('./CareCircle') },
  '/product/maternibot': { file: 'MaterniBot', load: () => import('./MaterniBot') },
  '/safety': { file: 'Safety', load: () => import('./Safety') },
  '/about': { file: 'About', load: () => import('./About') },
  '/faq': { file: 'Faq', load: () => import('./Faq') },
  '/contact': { file: 'Contact', load: () => import('./Contact') },
  '/thank-you': { file: 'ThankYou', load: () => import('./ThankYou') },
  '/privacy': { file: 'Privacy', load: () => import('./Privacy') },
  '/terms': { file: 'Terms', load: () => import('./Terms') },
  '/medical-disclaimer': { file: 'MedicalDisclaimer', load: () => import('./MedicalDisclaimer') },
};

/** Route path → source file of its chunk, as named in the Vite manifest. The prerender script uses it to add a modulepreload hint. */
export const pageChunks: Record<string, string> = Object.fromEntries(
  Object.entries(lazyPages).map(([path, page]) => [path, `src/pages/${page.file}.tsx`]),
);

/**
 * Start loading the chunk of the page a URL shows. main.tsx waits for it before hydrating, so the first render
 * already has the page and the prerendered HTML is reused as is. `path` has no language prefix.
 */
export async function preloadPage(path: string): Promise<void> {
  const clean = path.length > 1 ? path.replace(/\/+$/, '') : path;
  await lazyPages[clean]?.load();
}
