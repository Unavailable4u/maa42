import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { site } from '@/content/site';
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
  const mainRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  const previousPath = useRef(pathname);

  const dark = site.header.darkHeroPaths.includes(pathname);
  const showStrip = site.emergency.stripPaths.includes(pathname);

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
        Skip to content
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
        <Outlet />
      </main>

      <Footer ref={footerRef} />
      <MobileCtaBar footerRef={footerRef} />
    </div>
  );
}
