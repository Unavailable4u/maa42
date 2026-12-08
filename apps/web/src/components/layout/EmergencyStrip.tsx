import { LifeBuoy } from 'lucide-react';
import { site } from '@/content/site';
import { Container } from '@/components/ui/Container';
import { cx } from '@/components/ui/cx';

type Props = {
  /** band = slim full-width strip (under the header) · panel-dark = rounded box for dark surfaces (footer, menu). */
  variant?: 'band' | 'panel-dark';
  className?: string;
};

/**
 * Calm, always-visible reminder that Maa42 is not an emergency service (docs/04 §2b).
 * Icon + text, never colour alone. Local emergency numbers render only if the owner has confirmed them (decision D5).
 */
export function EmergencyStrip({ variant = 'band', className }: Props) {
  const { lead, body, localNumbers } = site.emergency;
  const dark = variant === 'panel-dark';

  const content = (
    <div className="flex items-start gap-3">
      <LifeBuoy
        size={20}
        strokeWidth={1.75}
        aria-hidden
        className={cx('mt-0.5 shrink-0', dark ? 'text-coral-300' : 'text-teal-600')}
      />
      <p>
        <strong className="font-semibold">{lead}</strong> {body}
        {localNumbers.length > 0 && (
          <>
            {' '}
            {localNumbers.map((n, i) => (
              <span key={n.number}>
                {i > 0 && ' · '}
                {n.label}:{' '}
                <a href={`tel:${n.number.replace(/\s+/g, '')}`} className="font-semibold underline underline-offset-4">
                  {n.number}
                </a>
              </span>
            ))}
          </>
        )}
      </p>
    </div>
  );

  if (dark) {
    return (
      <div
        role="note"
        aria-label="Emergency information"
        className={cx('rounded-card bg-teal-900 px-5 py-4 text-sm text-teal-200', className)}
      >
        {content}
      </div>
    );
  }
  // The band sits at the top level of the page, so it is a complementary landmark (the panel lives inside the footer).
  return (
    <aside aria-label="Emergency information" className={cx('bg-teal-50 py-2.5 text-sm text-teal-900', className)}>
      <Container>{content}</Container>
    </aside>
  );
}
