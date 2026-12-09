import '@fontsource-variable/plus-jakarta-sans';
// Bangla script only. The browser downloads these files only when Bangla text is on screen (unicode-range).
import '@fontsource/hind-siliguri/bengali-300.css';
import '@fontsource/hind-siliguri/bengali-400.css';
import '@fontsource/hind-siliguri/bengali-500.css';
import '@fontsource/hind-siliguri/bengali-600.css';
import '@fontsource/hind-siliguri/bengali-700.css';
import './styles/index.css';
import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { initAnalytics } from '@/lib/analytics';
import { I18nProvider, loadDictionary } from '@/lib/i18n';
import { basenameFor, DEFAULT_LOCALE, localeFromPathname, stripLocale, type Locale } from '@/lib/i18n-paths';
import { preloadPage } from '@/pages/registry';
import type { Dictionary } from '@/content/types';

function render(locale: Locale, content: Dictionary) {
  document.documentElement.lang = locale;
  document.documentElement.dir = 'ltr'; // English and Bangla both read left to right
  const container = document.getElementById('root')!;
  const app = (
    <StrictMode>
      <I18nProvider locale={locale} content={content}>
        <BrowserRouter basename={basenameFor(locale)}>
          <App />
        </BrowserRouter>
      </I18nProvider>
    </StrictMode>
  );
  // A prerendered page (scripts/prerender.mjs) is hydrated: its HTML stays on screen and React attaches to it. The dev
  // server, the design kit and the 404 page (data-render="client") have no HTML to reuse, so they are rendered from scratch.
  if (container.hasChildNodes() && container.dataset.render !== 'client') hydrateRoot(container, app);
  else {
    document.head.querySelectorAll('[data-prerendered]').forEach((tag) => tag.remove()); // React adds the page's own
    createRoot(container).render(app);
  }
  initAnalytics();
}

// "/bn/…" is Bangla only while Bangla is available. Otherwise it is an unknown English URL and shows the 404 page.
const locale = __BN_AVAILABLE__ ? localeFromPathname(window.location.pathname) : DEFAULT_LOCALE;
const path = locale === DEFAULT_LOCALE ? window.location.pathname : stripLocale(window.location.pathname);

// Load the page's own chunk with the dictionary, so the first render already has it and matches the prerendered HTML.
// A failed page chunk is not fatal here: the prerendered page stays readable.
const pageReady = preloadPage(path).catch(() => undefined);

loadDictionary(locale).then(
  async (content) => {
    await pageReady;
    render(locale, content);
  },
  () => {
    // The Bangla file did not load (bad connection, new deploy): show the same page in English instead of nothing.
    window.location.replace(stripLocale(window.location.pathname));
  },
);
