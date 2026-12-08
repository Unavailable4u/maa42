import type { ReactNode } from 'react';
import { cx } from './cx';

type Props = {
  /** default = 1280px page width · narrow = 768px reading column */
  size?: 'default' | 'narrow';
  className?: string;
  children: ReactNode;
};

/** Centered page-width wrapper with responsive side padding. */
export function Container({ size = 'default', className, children }: Props) {
  return <div className={cx('mx-auto px-6', size === 'narrow' ? 'max-w-3xl' : 'max-w-7xl', className)}>{children}</div>;
}
