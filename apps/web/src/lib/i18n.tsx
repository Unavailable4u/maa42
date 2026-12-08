// Minimal i18n: one React context holding the language and its dictionary. No library: the copy is typed objects,
// there is no plural or message syntax to parse, and TypeScript reports a missing translation.
// The language comes from the URL and is fixed for the life of the page; switching is a normal page load.
import { createContext, useContext, useMemo, type ReactNode } from 'react';
import type { Dictionary } from '@/content/types';
import { dictionary as en } from '@/content/en';
import { DEFAULT_LOCALE, formatNumber, localePath, type Locale } from './i18n-paths';

type I18n = {
  locale: Locale;
  content: Dictionary;
  /** Localised digits for numbers the components print. */
  num: (value: number | string) => string;
  /** Language prefix for plain <a href>. <Link> does not need it. */
  path: (to: string) => string;
};

function create(locale: Locale, content: Dictionary): I18n {
  return {
    locale,
    content,
    num: (value) => formatNumber(locale, value),
    path: (to) => localePath(locale, to),
  };
}

const I18nContext = createContext<I18n>(create(DEFAULT_LOCALE, en));

export function I18nProvider({
  locale,
  content,
  children,
}: {
  locale: Locale;
  content: Dictionary;
  children: ReactNode;
}) {
  const value = useMemo(() => create(locale, content), [locale, content]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18n {
  return useContext(I18nContext);
}

/** The copy for the current language. */
export function useContent(): Dictionary {
  return useContext(I18nContext).content;
}

/**
 * The dictionary for a language. Bangla is a separate chunk, and when the review gate is closed the build drops the
 * import altogether, so unreviewed text is not even in the published files.
 */
export async function loadDictionary(locale: Locale): Promise<Dictionary> {
  if (__BN_AVAILABLE__ && locale === 'bn') return (await import('@/content/bn')).dictionary;
  return en;
}
