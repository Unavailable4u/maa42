import { useEffect, useState, type RefObject } from 'react';
import { PillButton } from '@/components/ui/PillButton';
import { cx } from '@/components/ui/cx';
import { useContent } from '@/lib/i18n';
import { useScrolled } from './useScrolled';

/**
 * Sticky bottom "Open the app · Beta" bar for small screens. Appears after the first scroll and slides away
 * when the footer comes into view. While hidden it is removed from the tab order and the accessibility tree.
 */
export function MobileCtaBar({ footerRef }: { footerRef: RefObject<HTMLElement | null> }) {
  const scrolled = useScrolled(120);
  const { site, ui } = useContent();
  const [nearFooter, setNearFooter] = useState(false);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer || !('IntersectionObserver' in window)) return;
    // The bottom margin makes the footer count as "visible" a little before it reaches the bar.
    const observer = new IntersectionObserver(([entry]) => setNearFooter(entry.isIntersecting), {
      rootMargin: '0px 0px 96px 0px',
    });
    observer.observe(footer);
    return () => observer.disconnect();
  }, [footerRef]);

  const visible = scrolled && !nearFooter;

  return (
    <section
      aria-label={ui.openApp}
      aria-hidden={!visible}
      inert={!visible}
      className={cx(
        'fixed inset-x-0 bottom-0 z-30 border-t border-line bg-ivory-50/95 px-4 pt-3 backdrop-blur transition-[transform,visibility] duration-300 lg:hidden',
        'pb-[max(0.75rem,env(safe-area-inset-bottom))]',
        visible ? 'visible translate-y-0' : 'invisible translate-y-full',
      )}
    >
      <PillButton to={site.appCta.to} external variant="coral" className="w-full justify-between">
        {site.appCta.label}
      </PillButton>
    </section>
  );
}
