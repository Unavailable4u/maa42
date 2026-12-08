import type { LucideIcon } from 'lucide-react';
import { cx } from './cx';

export type IconChipTone = 'teal' | 'coral' | 'dark' | 'white';
export type IconChipSize = 'sm' | 'md' | 'lg';

const tones: Record<IconChipTone, string> = {
  teal: 'bg-teal-50 text-teal-900',
  coral: 'bg-coral-400 text-teal-950',
  dark: 'bg-teal-900 text-teal-200',
  white: 'bg-white text-teal-900',
};
const sizes: Record<IconChipSize, { box: string; icon: number }> = {
  sm: { box: 'size-9', icon: 18 },
  md: { box: 'size-12', icon: 22 },
  lg: { box: 'size-16', icon: 28 },
};

type Props = {
  icon: LucideIcon;
  tone?: IconChipTone;
  size?: IconChipSize;
  shape?: 'circle' | 'square';
  /** Only set when the icon carries meaning by itself. Omit for decorative chips (hidden from screen readers). */
  label?: string;
  className?: string;
};

/** Icon in a soft round/rounded-square chip. Decorative unless `label` is given. */
export function IconChip({ icon: Icon, tone = 'teal', size = 'md', shape = 'circle', label, className }: Props) {
  const s = sizes[size];
  return (
    <span
      className={cx(
        'grid shrink-0 place-items-center',
        s.box,
        shape === 'circle' ? 'rounded-full' : 'rounded-2xl',
        tones[tone],
        className,
      )}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
      <Icon size={s.icon} strokeWidth={1.75} aria-hidden />
    </span>
  );
}
