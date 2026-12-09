// Server entry for the build-time prerender (scripts/prerender.mjs). It is built with `vite build --ssr` and never ships
// to browsers. It lists every page to prerender and builds the React tree for one of them; the script renders the tree
// to HTML, so this file needs no Node types.
import { StrictMode, type ReactElement } from 'react';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { config } from '@/content/config';
import { I18nProvider, loadDictionary } from '@/lib/i18n';
import { basenameFor, DEFAULT_LOCALE, LOCALES, localePath, type Locale } from '@/lib/i18n-paths';
import { pageChunks } from '@/pages/registry';
import { routes } from '@/routes';

export type Target = {
  locale: Locale;
  /** Path without the language prefix ("/safety"). */
  path: string;
  /** Public URL path with the language prefix ("/bn/safety"). */
  url: string;
  /** File under dist/ ("bn/safety/index.html"). */
  file: string;
  kind: 'page' | 'not-found';
};

/** Bangla is prerendered only when the build includes it (translation review gate, vite.config.ts). */
const locales: Locale[] = LOCALES.map((l) => l.code).filter((code) => code === DEFAULT_LOCALE || __BN_AVAILABLE__);

const toFile = (locale: Locale, path: string) => {
  const prefix = locale === DEFAULT_LOCALE ? '' : `${locale}/`;
  return path === '/' ? `${prefix}index.html` : `${prefix}${path.slice(1)}/index.html`;
};

export function targets(): Target[] {
  const list: Target[] = [];
  for (const locale of locales) {
    for (const route of routes) {
      list.push({
        locale,
        path: route.path,
        url: localePath(locale, route.path),
        file: toFile(locale, route.path),
        kind: 'page',
      });
    }
    // Unknown URLs: the server answers them with this page and a 404 status.
    const prefix = locale === DEFAULT_LOCALE ? '' : `${locale}/`;
    list.push({ locale, path: '/404', url: localePath(locale, '/404'), file: `${prefix}404.html`, kind: 'not-found' });
  }
  return list;
}

/** The React tree for one target: the same providers as src/main.tsx, with a static router. */
export async function createTree(target: Target): Promise<ReactElement> {
  const content = await loadDictionary(target.locale);
  return (
    <StrictMode>
      <I18nProvider locale={target.locale} content={content}>
        <StaticRouter location={target.url} basename={basenameFor(target.locale)}>
          <App />
        </StaticRouter>
      </I18nProvider>
    </StrictMode>
  );
}

export const site = {
  url: config.url,
  bnReviewed: __BN_REVIEWED__,
  /** Routes that exist in both languages carry hreflang links, so the sitemap lists the alternates too. */
  locales: locales.map((code) => ({ code, prefix: localePath(code, '/') })),
  /** Route path → source file of its chunk (for modulepreload hints). */
  pageChunks,
};
