// Language codes and URL rules. English lives at "/", Bangla under "/bn".

export const LOCALES = [
  { code: 'en', label: 'EN', name: 'English', ogLocale: 'en_US' },
  { code: 'bn', label: 'বাংলা', name: 'বাংলা', ogLocale: 'bn_BD' },
] as const;

export type Locale = (typeof LOCALES)[number]['code'];

export const DEFAULT_LOCALE: Locale = 'en';

/** The language a browser URL asks for. "/bn" and "/bn/…" are Bangla; "/bnx" is not. */
export function localeFromPathname(pathname: string): Locale {
  return /^\/bn(\/|$)/.test(pathname) ? 'bn' : DEFAULT_LOCALE;
}

/** The path without the language prefix ("/bn/safety" → "/safety", "/bn" → "/"). */
export function stripLocale(pathname: string): string {
  return pathname.replace(/^\/bn(?=\/|$)/, '') || '/';
}

/** React Router `basename` for a language, so every internal <Link> stays in that language by itself. */
export function basenameFor(locale: Locale): string {
  return locale === DEFAULT_LOCALE ? '/' : `/${locale}`;
}

/** Add the language prefix to a path that has none ("/safety" → "/bn/safety"). For plain <a>, canonical, hreflang. */
export function localePath(locale: Locale, path: string): string {
  if (locale === DEFAULT_LOCALE) return path;
  if (path === '/') return `/${locale}`;
  // "/#how" and "/?x" belong to the home page.
  return /^\/[#?]/.test(path) ? `/${locale}${path.slice(1)}` : `/${locale}${path}`;
}

const BANGLA_DIGITS = '০১২৩৪৫৬৭৮৯';

/** Numbers the interface prints itself (steps, day counts, the year). Numbers inside copy are written in the copy. */
export function formatNumber(locale: Locale, value: number | string): string {
  const text = String(value);
  return locale === 'bn' ? text.replace(/\d/g, (d) => BANGLA_DIGITS[Number(d)]) : text;
}
