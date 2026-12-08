import type { ReactNode } from 'react';
import { Container } from './Container';
import { cx } from './cx';

export type SectionTone = 'default' | 'tint' | 'dark';

const tones: Record<SectionTone, string> = {
  default: '', // sits on the page background (ivory-50)
  tint: 'bg-ivory-100 text-ink-900',
  dark: 'bg-teal-950 text-white',
};
const paddings = { none: '', md: 'py-16 md:py-20', lg: 'py-20 md:py-28' } as const;
const rounding = { none: '', 'hero-bottom': 'rounded-b-hero', card: 'rounded-hero' } as const;

type Props = {
  tone?: SectionTone;
  padding?: keyof typeof paddings;
  rounded?: keyof typeof rounding;
  /** Wrap children in <Container>. Pass false for full-bleed content. Default true. */
  container?: boolean | 'narrow';
  id?: string;
  /** id of the section's heading — gives the <section> an accessible name. */
  'aria-labelledby'?: string;
  className?: string;
  children: ReactNode;
};

/** Page band: tone (default / tint / dark), vertical rhythm, optional rounded shape, optional container. */
export function Section({
  tone = 'default',
  padding = 'md',
  rounded = 'none',
  container = true,
  id,
  'aria-labelledby': labelledBy,
  className,
  children,
}: Props) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cx(tones[tone], paddings[padding], rounding[rounded], className)}
    >
      {container ? <Container size={container === 'narrow' ? 'narrow' : 'default'}>{children}</Container> : children}
    </section>
  );
}
