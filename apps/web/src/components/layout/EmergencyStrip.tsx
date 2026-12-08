import { LifeBuoy } from 'lucide-react';
import { config } from '@/content/config';
import { Container } from '@/components/ui/Container';
import { cx } from '@/components/ui/cx';
import { useI18n } from '@/lib/i18n';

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
  const { content: c, locale, num } = useI18n();
  const { lead, body } = c.site.emergency;
  const { localNumbers } = config;
  const dark = variant === 'panel-dark';

  const message = (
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
                {n.label[locale]}:{' '}
                <a href={`tel:${n.number.replace(/\s+/g, '')}`} className="font-semibold underline underline-offset-4">
                  {num(n.number)}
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
        aria-label={c.ui.emergencyInfo}
        className={cx('rounded-card bg-teal-900 px-5 py-4 text-sm text-teal-200', className)}
      >
        {message}
      </div>
    );
  }
  // The band sits at the top level of the page, so it is a complementary landmark (the panel lives inside the footer).
  return (
    <aside aria-label={c.ui.emergencyInfo} className={cx('bg-teal-50 py-2.5 text-sm text-teal-900', className)}>
      <Container>{message}</Container>
    </aside>
  );
}
