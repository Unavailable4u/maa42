import type { ReactNode } from 'react';
import { cx } from './cx';

export type CardTone = 'white' | 'ivory' | 'dark';

export const cardTones: Record<CardTone, string> = {
  white: 'bg-white text-ink-900 border border-line',
  ivory: 'bg-ivory-100 text-ink-900',
  dark: 'bg-teal-950 text-white',
};
const paddings = { none: '', sm: 'p-5', md: 'p-7', lg: 'p-8 md:p-10' } as const;

type Props = {
  as?: 'div' | 'article' | 'section' | 'aside' | 'li';
  tone?: CardTone;
  padding?: keyof typeof paddings;
  /** Soft teal shadow (--shadow-soft). */
  shadow?: boolean;
  className?: string;
  children: ReactNode;
};

/** Rounded surface (28px radius). Layout inside is up to the caller. */
export function Card({ as: Tag = 'div', tone = 'white', padding = 'md', shadow = false, className, children }: Props) {
  return (
    <Tag className={cx('rounded-card', cardTones[tone], paddings[padding], shadow && 'shadow-soft', className)}>
      {children}
    </Tag>
  );
}
