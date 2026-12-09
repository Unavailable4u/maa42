import { useEffect, useRef, type ReactNode } from 'react';

type Props = {
  children: ReactNode;
  /** Seconds. Use small steps (0.05–0.1) to stagger siblings. */
  delay?: number;
  /** Start offset in px (default 16). */
  y?: number;
  className?: string;
};

/**
 * Fade-up when scrolled into view (400 ms, once) for content BELOW the first screen.
 *
 * The page is prerendered, so everything is visible in the HTML before any script runs. After hydration, only the blocks
 * that are still below the fold are hidden and then revealed on scroll: what the visitor already sees is never hidden
 * again, so there is no flash and no wait for JavaScript before the hero is readable (LCP). The hiding is done on the DOM
 * element, not through React, so React's HTML is reused as it is. With `prefers-reduced-motion` nothing is hidden or moved.
 */
export function Reveal({ children, delay = 0, y = 16, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof el.animate !== 'function' || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return; // already on screen, or above it

    el.style.opacity = '0';
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        el.animate(
          [
            { opacity: 0, transform: `translateY(${y}px)` },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 400, delay: delay * 1000, easing: 'ease-out', fill: 'backwards' },
        );
        el.style.opacity = '';
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      el.style.opacity = '';
    };
  }, [delay, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
