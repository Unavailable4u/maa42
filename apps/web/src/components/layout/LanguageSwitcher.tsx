import { useLocation } from 'react-router-dom';
import { cx } from '@/components/ui/cx';
import { useI18n } from '@/lib/i18n';
import { localePath, LOCALES } from '@/lib/i18n-paths';

type Props = {
  /** light = for light surfaces · dark = for dark surfaces. */
  tone?: 'light' | 'dark';
  className?: string;
};

/**
 * EN ⇄ বাংলা switcher. Two real links to the same page in each language, so it works with "open in new tab" and the
 * browser loads the right language, font and <html lang>. Renders nothing while Bangla is not available (review gate),
 * so no dead control ever reaches users.
 */
export function LanguageSwitcher({ tone = 'light', className }: Props) {
  const { locale, content } = useI18n();
  const { pathname, search, hash } = useLocation(); // without the language prefix
  if (!__BN_AVAILABLE__) return null;
  const dark = tone === 'dark';
  return (
    <div
      role="group"
      aria-label={content.ui.language}
      className={cx(
        'inline-flex items-center rounded-full border p-0.5',
        dark ? 'border-teal-300' : 'border-teal-600',
        className,
      )}
    >
      {LOCALES.map((l) => {
        const active = l.code === locale;
        return (
          <a
            key={l.code}
            href={`${localePath(l.code, pathname)}${search}${hash}`}
            hrefLang={l.code}
            data-track="lang_switch"
            lang={l.code}
            aria-current={active ? 'true' : undefined}
            // WCAG 2.5.3 (Label in Name): the accessible name must start with the visible text. "EN" alone is read as letters,
            // and a name of just "English" does not contain it, so speech control ("click EN") would miss the link.
            aria-label={l.label === l.name ? undefined : `${l.label} (${l.name})`}
            className={cx(
              'inline-flex min-h-11 min-w-11 items-center justify-center whitespace-nowrap rounded-full px-3 text-sm font-semibold transition-colors',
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
          </a>
        );
      })}
    </div>
  );
}
