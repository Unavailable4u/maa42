import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { cx } from './cx';

type Props = {
  /** Accessible name of the carousel, e.g. "Moments Maa42 is made for". */
  label: string;
  /** Each child is one slide. */
  children: ReactNode;
  /** Slide width (flex-basis). Default: 85% on phones, 2-up on tablets, 3-up on desktop. */
  itemClassName?: string;
  /** Control labels. Default: the current language's (content/<locale>/ui.ts). */
  prevLabel?: string;
  nextLabel?: string;
  slideLabel?: (index: number, total: number) => string;
  className?: string;
};

/**
 * Scroll-snap carousel with prev/next buttons. Swipe, trackpad and keyboard (focus the track, then ←/→) all scroll it.
 * Slides are clipped by the scroll container, so avoid large drop shadows on them (use a border or `bg-` contrast).
 * The buttons use `aria-disabled` (not `disabled`) at either end so keyboard focus is never dropped.
 */
export function Carousel({
  label,
  children,
  itemClassName = 'basis-[85%] sm:basis-[calc(50%-0.5rem)] lg:basis-[calc((100%-2rem)/3)]',
  prevLabel,
  nextLabel,
  slideLabel,
  className,
}: Props) {
  const { content, num } = useI18n();
  const t = content.ui.carousel;
  const nameSlide = slideLabel ?? ((i: number, n: number) => t.slide(num(i), num(n)));
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: true });
  const slides = Children.toArray(children);

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft <= 1, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 1 });
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const ro = new ResizeObserver(measure); // fires once on observe, so the initial state is measured here
    ro.observe(el);
    return () => ro.disconnect();
  }, [measure]);

  const scrollByPage = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: reduce ? 'auto' : 'smooth' });
  };

  const btn =
    'grid size-12 place-items-center rounded-full border border-teal-600 text-teal-900 transition-colors hover:bg-teal-50 aria-disabled:cursor-default aria-disabled:opacity-40 aria-disabled:hover:bg-transparent';

  return (
    // A named group, not a <section>: a <section> with a name is a "region" landmark, and here it would repeat the name of
    // the section that holds the carousel (landmarks must have unique names). ARIA APG allows either role for a carousel.
    <div role="group" aria-roledescription="carousel" aria-label={label} className={className}>
      <div
        ref={track}
        // The scroll container itself must be keyboard-focusable (WCAG 2.1.1) so ←/→ can scroll it.
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
        role="group"
        aria-label={t.slides(label)}
        onScroll={measure}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((slide, i) => (
          <div
            key={i}
            role="group"
            aria-roledescription="slide"
            aria-label={nameSlide(i + 1, slides.length)}
            className={cx('shrink-0 snap-start', itemClassName)}
          >
            {slide}
          </div>
        ))}
      </div>
      <div className="mt-6 flex justify-end gap-3">
        <button
          type="button"
          className={btn}
          aria-label={prevLabel ?? t.previous}
          aria-disabled={edges.start}
          onClick={() => !edges.start && scrollByPage(-1)}
        >
          <ChevronLeft size={22} strokeWidth={1.75} aria-hidden />
        </button>
        <button
          type="button"
          className={btn}
          aria-label={nextLabel ?? t.next}
          aria-disabled={edges.end}
          onClick={() => !edges.end && scrollByPage(1)}
        >
          <ChevronRight size={22} strokeWidth={1.75} aria-hidden />
        </button>
      </div>
    </div>
  );
}
