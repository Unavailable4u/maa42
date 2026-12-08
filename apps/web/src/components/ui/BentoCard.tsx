import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { cx } from './cx';
import { IconChip, type IconChipTone } from './IconChip';

export type BentoTone = 'white' | 'ivory' | 'dark' | 'accent';

const tones: Record<BentoTone, { box: string; body: string; chip: IconChipTone }> = {
  white: { box: 'bg-white text-ink-900 border border-line', body: 'text-ink-600', chip: 'teal' },
  ivory: { box: 'bg-ivory-100 text-ink-900', body: 'text-ink-600', chip: 'white' },
  dark: { box: 'bg-teal-950 text-white', body: 'text-teal-200', chip: 'dark' },
  accent: { box: 'bg-coral-400 text-teal-950', body: 'text-teal-950', chip: 'white' },
};

type Props = {
  tone?: BentoTone;
  title?: string;
  /** Heading level for `title` (default 3). */
  headingLevel?: 2 | 3 | 4;
  icon?: LucideIcon;
  /** Visual area (image, mini-UI, gauge) pushed to the bottom of the card. */
  media?: ReactNode;
  /** Grid placement (e.g. `lg:col-span-5 lg:row-span-2`). The grid itself is composed by the page. */
  className?: string;
  children?: ReactNode;
};

/** Card for the asymmetric bento grid: optional icon chip + title + text, with a media slot at the bottom. */
export function BentoCard({ tone = 'white', title, headingLevel = 3, icon, media, className, children }: Props) {
  const t = tones[tone];
  const Heading = `h${headingLevel}` as 'h2' | 'h3' | 'h4';
  return (
    <div className={cx('flex flex-col gap-4 overflow-hidden rounded-card p-7', t.box, className)}>
      {icon && <IconChip icon={icon} tone={t.chip} />}
      {title && <Heading className="text-2xl font-bold leading-tight">{title}</Heading>}
      {children && <div className={cx('leading-relaxed', t.body)}>{children}</div>}
      {media && <div className="mt-auto pt-2">{media}</div>}
    </div>
  );
}
