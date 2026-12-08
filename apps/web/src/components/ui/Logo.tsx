import type { ImgHTMLAttributes } from 'react';
import lockupDark from '../../../../../brand/logo-lockup.svg';
import lockupLight from '../../../../../brand/logo-lockup-light.svg';
import { cx } from './cx';

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt'> & {
  /**
   * `dark`  = dark-teal wordmark, for LIGHT surfaces (default).
   * `light` = white wordmark, for DARK surfaces. (Same meaning as the `light` prop of the old Layout logo.)
   * The mark itself is the official artwork and is never recoloured (AGENTS.md).
   */
  variant?: 'dark' | 'light';
};

/** Official lockup (mark + "Maa42"), from `brand/logo-lockup*.svg` — wordmark is outlined, so no font dependency. */
export function Logo({ variant = 'dark', className, ...rest }: Props) {
  return (
    <img
      src={variant === 'light' ? lockupLight : lockupDark}
      alt="Maa42"
      width={120}
      height={36}
      className={cx('h-9 w-auto', className)}
      {...rest}
    />
  );
}
