import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { cx } from './cx';

export type BadgeTone = 'neutral' | 'teal' | 'coral' | 'dark';

const tones: Record<BadgeTone, string> = {
  neutral: 'bg-ivory-200 text-ink-600',
  teal: 'bg-teal-50 text-teal-900',
  coral: 'bg-coral-200 text-coral-700',
  dark: 'bg-teal-900 text-teal-200',
};

type Props = { tone?: BadgeTone; icon?: LucideIcon; children: ReactNode; className?: string };

/** Small rounded label ("Beta", "Built in Dhaka"). Static text — not interactive. */
export function Badge({ tone = 'neutral', icon: Icon, children, className }: Props) {
  return (
    <span
      className={cx(
        'inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold',
        tones[tone],
        className,
      )}
    >
      {Icon && <Icon size={16} strokeWidth={1.75} aria-hidden />}
      {children}
    </span>
  );
}

export { Badge as Pill };
