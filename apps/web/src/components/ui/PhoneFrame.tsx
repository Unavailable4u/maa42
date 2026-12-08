import type { ReactNode } from 'react';
import { cx } from './cx';

type Props = {
  /**
   * Screen content — real app UI built from React components (docs/02 §3), not screenshots.
   * Give `label` when the mock is purely illustrative: it is then exposed as ONE image with that description and
   * its inner text is hidden from screen readers. Omit `label` when the content should be read as normal content.
   */
  children: ReactNode;
  label?: string;
  className?: string;
};

/** Phone mock-up frame (9:19). Width comes from `className` (default 17.5rem). */
export function PhoneFrame({ children, label, className }: Props) {
  return (
    <div
      className={cx(
        'relative mx-auto aspect-[9/19] w-[17.5rem] max-w-full overflow-hidden rounded-panel border-[10px] border-teal-950 bg-ivory-50 text-ink-900 shadow-soft',
        className,
      )}
      {...(label ? { role: 'img', 'aria-label': label } : null)}
    >
      <div aria-hidden className="absolute left-1/2 top-2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-teal-950" />
      <div className="h-full overflow-hidden pt-10">{children}</div>
    </div>
  );
}
