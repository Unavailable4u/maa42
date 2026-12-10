import { Suspense, useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { config } from '@/content/config';
import { useScrollDepth } from '@/lib/analytics';
import { useI18n } from '@/lib/i18n';
import { EmergencyStrip } from './EmergencyStrip';
import { Footer } from './Footer';
import { Header, HEADER_HEIGHT_CLASS } from './Header';
import { MobileCtaBar } from './MobileCtaBar';

// Space to leave above an element we scroll to, so it does not hide under the fixed header (80px + breathing room).
const SCROLL_OFFSET = 88;

function scrollToElement(el: HTMLElement) {
  window.scrollTo({
    top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET),
    left: 0,
    behavior: 'instant',
  });
}

/**
 * Site chrome shared by every page: skip link, header, optional emergency strip, <main>, footer, mobile CTA bar.
 * Pages render their own <Seo /> and exactly one <h1>.
 */
export function Layout() {
  const { pathname, hash } = useLocation();
  const { locale, content } = useI18n();
  const mainRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  const previousPath = useRef(pathname);
  useScrollDepth(pathname);

  const dark = config.darkHeroPaths.includes(pathname);
  const showStrip = config.stripPaths.includes(pathname);

  // Route change: scroll to the top (or to the #hash target) and move focus into the new page so keyboard and
  // screen-reader users start at its <h1>. Skipped on first load so the browser keeps its natural behaviour.
  useEffect(() => {
    const pathChanged = previousPath.current !== pathname;
    previousPath.current = pathname;

    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) scrollToElement(target);
      return;
    }
    if (!pathChanged) return;

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    const main = mainRef.current;
    const heading = main?.querySelector<HTMLElement>('h1');
    if (heading) heading.tabIndex = -1;
    (heading ?? main)?.focus({ preventScroll: true });
  }, [pathname, hash]);

  const skipToContent = (e: React.MouseEvent) => {
    // Move focus without adding "#main" to the URL.
    e.preventDefault();
    const main = mainRef.current;
    if (!main) return;
    main.focus({ preventScroll: true });
    scrollToElement(main);
  };

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        onClick={skipToContent}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-6 focus:py-3 focus:font-semibold focus:text-teal-900 focus:shadow-soft"
      >
        {content.ui.skipToContent}
      </a>

      <Header dark={dark} />
      {/* The header is fixed; the light variant reserves its height so content starts below it. The dark variant overlays the hero. */}
      {!dark && <div aria-hidden className={HEADER_HEIGHT_CLASS} />}
      {showStrip && <EmergencyStrip />}

      <main
        id="main"
        ref={mainRef}
        tabIndex={-1}
        className="flex-1 focus:outline-none focus:shadow-none [&_h1:focus-visible]:shadow-none [&_h1:focus-visible]:outline-none"
      >
        {/* Pages are loaded on demand (pages/registry.ts). Navigation keeps the old page on screen until the new one is ready. */}
        <Suspense fallback={null}>
          <Outlet />
        </Suspense>
      </main>

      <Footer ref={footerRef} />
      <MobileCtaBar footerRef={footerRef} />

      {/* Never reaches production by default: unreviewed Bangla is only in development and preview builds. */}
      {locale === 'bn' && !__BN_REVIEWED__ && (
        // An <aside>, so the notice is inside a landmark like the rest of the page (axe "region").
        <aside
          aria-label={content.ui.unreviewedTranslation}
          className="pointer-events-none fixed inset-x-0 top-0 z-50 bg-triage-mid px-2 text-center text-[0.6875rem] font-semibold leading-4 text-triage-mid-text lg:inset-x-auto lg:bottom-3 lg:left-3 lg:top-auto lg:rounded-full lg:border-2 lg:border-triage-mid-accent lg:px-3 lg:py-1 lg:text-xs"
        >
          {content.ui.unreviewedTranslation}
        </aside>
      )}
    </div>
  );
}
