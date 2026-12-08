import type { LucideIcon } from 'lucide-react';
import { cx } from './cx';
import { IconChip } from './IconChip';

type Props = {
  /** The headline fact, e.g. "Pregnancy → Day 42". Only ever put TRUE, sourced facts here (docs/04 §3, §5). */
  value: string;
  /** Optional small line under the value. */
  label?: string;
  icon?: LucideIcon;
  tone?: 'light' | 'dark';
  className?: string;
};

/** Small floating fact chip (the template's "12M active users" slot). No avatars, ratings or invented numbers. */
export function StatChip({ value, label, icon, tone = 'light', className }: Props) {
  const dark = tone === 'dark';
  return (
    <div
      className={cx(
        'inline-flex items-center gap-3 rounded-full py-2 pl-2 pr-6',
        dark ? 'bg-teal-900 text-white' : 'bg-white text-teal-900 shadow-soft',
        className,
      )}
    >
      {icon && <IconChip icon={icon} tone={dark ? 'coral' : 'teal'} size="sm" />}
      <div className={cx(!icon && 'pl-4')}>
        <p className="font-bold leading-tight">{value}</p>
        {label && <p className={cx('text-sm leading-tight', dark ? 'text-teal-200' : 'text-ink-600')}>{label}</p>}
      </div>
    </div>
  );
}
