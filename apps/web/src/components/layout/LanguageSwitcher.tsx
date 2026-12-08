import { site } from '@/content/site';
import { cx } from '@/components/ui/cx';

type Props = {
  /** light = for light surfaces · dark = for dark surfaces. */
  tone?: 'light' | 'dark';
  /** Active locale code. PATCH-12 passes the real one from the i18n context. */
  current?: string;
  onChange?: (code: string) => void;
  className?: string;
};

/**
 * EN ⇄ বাংলা switcher. Built now, hidden behind `site.i18n.enabled` until PATCH-12 wires it to routing and <html lang>.
 * Renders nothing while disabled, so no dead control ever reaches users.
 */
export function LanguageSwitcher({ tone = 'light', current = site.i18n.defaultLocale, onChange, className }: Props) {
  if (!site.i18n.enabled) return null;
  const dark = tone === 'dark';
  return (
    <div
      role="group"
      aria-label="Language"
      className={cx(
        'inline-flex items-center rounded-full border p-1',
        dark ? 'border-teal-300' : 'border-teal-600',
        className,
      )}
    >
      {site.i18n.locales.map((l) => {
        const active = l.code === current;
        return (
          <button
            key={l.code}
            type="button"
            lang={l.code}
            aria-pressed={active}
            aria-label={l.name}
            onClick={() => onChange?.(l.code)}
            className={cx(
              'min-h-9 min-w-11 rounded-full px-3 text-sm font-semibold transition-colors',
              active
                ? dark
                  ? 'bg-white text-teal-950'
                  : 'bg-teal-900 text-white'
                : dark
                  ? 'text-teal-200 hover:text-white'
                  : 'text-ink-600 hover:text-teal-900',
            )}
          >
            {l.label}
          </button>
        );
      })}
    </div>
  );
}
