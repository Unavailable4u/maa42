import type { ReactNode } from 'react';
import { cx } from './cx';

type Props = {
  /** Small coral label above the heading. */
  eyebrow?: string;
  /** Heading text. Pass a plain string to use `bold` / `accent`. */
  children: ReactNode;
  /** A word in `children` set in ExtraBold (the template's "one bold word"). First occurrence only. */
  bold?: string;
  /** A word in `children` with the coral underline accent. First occurrence only. */
  accent?: string;
  /** Optional intro paragraph under the heading. */
  description?: ReactNode;
  align?: 'left' | 'center';
  /** Surface the heading sits on: light (default) or dark. */
  tone?: 'light' | 'dark';
  /** Rendered element. One <h1> per page! Default h2. */
  as?: 'h1' | 'h2' | 'h3';
  /** display = hero scale (40–72px) · h2 = section scale (36–44px). Default h2. */
  size?: 'display' | 'h2';
  id?: string;
  className?: string;
};

type Mark = { start: number; end: number; kind: 'bold' | 'accent' };

// Find the first occurrence of each highlight word; ignore a word that is missing or overlaps an earlier mark.
function splitHighlights(text: string, bold?: string, accent?: string): ReactNode[] {
  const marks: Mark[] = [];
  for (const [word, kind] of [
    [bold, 'bold'],
    [accent, 'accent'],
  ] as const) {
    if (!word) continue;
    const start = text.indexOf(word);
    if (start === -1) {
      if (import.meta.env.DEV) console.warn(`SectionHeading: "${word}" (${kind}) not found in "${text}"`);
      continue;
    }
    marks.push({ start, end: start + word.length, kind });
  }
  marks.sort((a, b) => a.start - b.start);
  const out: ReactNode[] = [];
  let cursor = 0;
  for (const m of marks) {
    if (m.start < cursor) continue; // overlap
    if (m.start > cursor) out.push(text.slice(cursor, m.start));
    const word = text.slice(m.start, m.end);
    out.push(
      m.kind === 'bold' ? (
        <span key={m.start} className="font-extrabold">
          {word}
        </span>
      ) : (
        // Underline is decorative (coral-500 on light is < 3:1, which is fine: the word itself carries the meaning).
        <span
          key={m.start}
          className="underline decoration-coral-500 decoration-4 underline-offset-8 [text-decoration-skip-ink:none]"
        >
          {word}
        </span>
      ),
    );
    cursor = m.end;
  }
  if (cursor < text.length) out.push(text.slice(cursor));
  return out;
}

/** Section title: light-weight heading with an optional ExtraBold word and a coral-underlined word. */
export function SectionHeading({
  eyebrow,
  children,
  bold,
  accent,
  description,
  align = 'left',
  tone = 'light',
  as: Tag = 'h2',
  size = 'h2',
  id,
  className,
}: Props) {
  const dark = tone === 'dark';
  const center = align === 'center';
  return (
    <div className={cx(center && 'mx-auto text-center', 'max-w-3xl', className)}>
      {eyebrow && (
        <p
          className={cx('mb-3 text-sm font-bold uppercase tracking-widest', dark ? 'text-coral-300' : 'text-coral-700')}
        >
          {eyebrow}
        </p>
      )}
      <Tag
        id={id}
        className={cx(
          'text-balance font-light',
          size === 'display' ? 'text-display' : 'text-h2',
          dark ? 'text-white' : 'text-teal-900',
        )}
      >
        {typeof children === 'string' ? splitHighlights(children, bold, accent) : children}
      </Tag>
      {description && <p className={cx('mt-5 text-lead', dark ? 'text-teal-200' : 'text-ink-600')}>{description}</p>}
    </div>
  );
}
