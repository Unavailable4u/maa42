import { cx } from './cx';

export type DottedItem = { title: string; description?: string };

type Props = {
  items: DottedItem[];
  /** Surface the list sits on. */
  tone?: 'light' | 'dark';
  className?: string;
};

/**
 * Bullets joined by a thin vertical line with dots (the template's hero motif). A plain <ul> for assistive tech —
 * the line and dots are decorative (coral-500 on light is < 3:1, which is fine for decoration that carries no meaning).
 */
export function DottedList({ items, tone = 'light', className }: Props) {
  const dark = tone === 'dark';
  return (
    <ul className={cx('m-0 list-none p-0', className)}>
      {items.map((item) => (
        <li
          key={item.title}
          className={cx(
            'relative pb-7 pl-9 last:pb-0',
            // connector: from this dot down to the next one
            'before:absolute before:left-[0.4375rem] before:top-4 before:-bottom-2 before:w-0.5 last:before:hidden',
            dark ? 'before:bg-teal-600' : 'before:bg-teal-600/50',
          )}
        >
          <span aria-hidden className="absolute left-0 top-1.5 size-4 rounded-full bg-coral-500" />
          <p className={cx('text-lg font-semibold', dark ? 'text-white' : 'text-teal-900')}>{item.title}</p>
          {item.description && (
            <p className={cx('mt-1', dark ? 'text-teal-200' : 'text-ink-600')}>{item.description}</p>
          )}
        </li>
      ))}
    </ul>
  );
}
