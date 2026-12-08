import '@fontsource-variable/plus-jakarta-sans';
// Bangla script only. The browser downloads these files only when Bangla text is on screen (unicode-range).
import '@fontsource/hind-siliguri/bengali-300.css';
import '@fontsource/hind-siliguri/bengali-400.css';
import '@fontsource/hind-siliguri/bengali-500.css';
import '@fontsource/hind-siliguri/bengali-600.css';
import '@fontsource/hind-siliguri/bengali-700.css';
import './styles/index.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { I18nProvider, loadDictionary } from '@/lib/i18n';
import { basenameFor, DEFAULT_LOCALE, localeFromPathname, type Locale } from '@/lib/i18n-paths';
import type { Dictionary } from '@/content/types';

function render(locale: Locale, content: Dictionary) {
  document.documentElement.lang = locale;
  document.documentElement.dir = 'ltr'; // English and Bangla both read left to right
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <I18nProvider locale={locale} content={content}>
        <BrowserRouter basename={basenameFor(locale)}>
          <App />
        </BrowserRouter>
      </I18nProvider>
    </StrictMode>,
  );
}

// "/bn/…" is Bangla only while Bangla is available. Otherwise it is an unknown English URL and shows the 404 page.
const locale = __BN_AVAILABLE__ ? localeFromPathname(window.location.pathname) : DEFAULT_LOCALE;

loadDictionary(locale).then(
  (content) => render(locale, content),
  () => {
    // The Bangla file did not load (bad connection, new deploy): show the same page in English instead of nothing.
    window.location.replace(window.location.pathname.replace(/^\/bn(?=\/|$)/, '') || '/');
  },
);
