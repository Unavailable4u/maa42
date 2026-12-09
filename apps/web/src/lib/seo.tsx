import { useLocation } from 'react-router-dom';
import { config } from '@/content/config';
import { useI18n } from '@/lib/i18n';
import { DEFAULT_LOCALE, localePath, LOCALES, type Locale } from '@/lib/i18n-paths';

/** Turn a site path ("/safety") into an absolute URL on the public origin. Absolute URLs pass through. */
export function absoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${config.url}${pathOrUrl.startsWith('/') ? '' : '/'}${pathOrUrl}`;
}

// Canonical URLs never carry a query, a hash or a trailing slash (except the home page).
function cleanPath(pathname: string): string {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  return path || '/';
}

/** The absolute URL of a page in one language. `path` has no language prefix. */
function urlFor(locale: Locale, path: string): string {
  return absoluteUrl(localePath(locale, path));
}

export type SeoProps = {
  /** Page title. " | Maa42" is appended unless it already contains "Maa42". Omit for the site default. */
  title?: string;
  /** Meta description (≤ 155 characters). Omit for the site default. */
  description?: string;
  /** Path ("/safety", without the language prefix) or absolute URL. Defaults to the current route without query, hash or trailing slash. */
  canonical?: string;
  /** Path or absolute URL of a 1200×630 image. Defaults to the page's image in config.ogImages (English), else /og-default.png. */
  ogImage?: string;
  /** Alt text for `ogImage`. Defaults to the site's default alt text. */
  ogImageAlt?: string;
  /** Ask search engines not to index the page (thank-you, 404, internal pages). */
  noindex?: boolean;
  type?: 'website' | 'article';
};

/**
 * Per-page metadata using React 19 document metadata: the tags below are hoisted into <head> by React.
 * It reads the current language: canonical points to this language's URL, indexable pages list their `hreflang`
 * alternates (only once Bangla is reviewed), and unreviewed Bangla is never indexed. <html lang/dir> is set in main.tsx.
 * Render it once per page, anywhere in the page's tree. Every page must render exactly one.
 *
 * ```tsx
 * <Seo title="Safety & responsible AI" description="…" />
 * ```
 *
 * The build prerenders every page (scripts/prerender.mjs), so these tags are in the HTML that crawlers and link previews
 * read, and React keeps them in sync after hydration. A page kept out of search (`noindex`, unreviewed Bangla, the 404
 * page) declares no canonical URL, `og:url` or hreflang: it has nothing to point at, and the 404 page is the same HTML for
 * every address that is not found, so these tags must not depend on the address.
 */
export function Seo({
  title,
  description,
  canonical,
  ogImage,
  ogImageAlt,
  noindex = false,
  type = 'website',
}: SeoProps) {
  const { pathname } = useLocation(); // without the language prefix
  const { locale, content } = useI18n();
  const { site } = content;
  const fullTitle = !title
    ? site.seo.defaultTitle
    : title.includes(site.name)
      ? title
      : `${title}${site.seo.titleSuffix}`;
  const desc = description ?? site.seo.defaultDescription;
  const path = cleanPath(pathname);
  const hidden = noindex || (locale === 'bn' && !__BN_REVIEWED__);
  const url = !canonical
    ? urlFor(locale, path)
    : canonical.startsWith('/')
      ? urlFor(locale, canonical)
      : absoluteUrl(canonical);
  // hreflang must only point at public, indexable pages.
  const alternates = __BN_REVIEWED__ && !hidden && !canonical;
  // Image: the caller's, else this page's own (English only), else the site default. Only our own images have known sizes.
  const pageImage = ogImage === undefined && locale === DEFAULT_LOCALE ? config.ogImages[path] : undefined;
  const image = absoluteUrl(ogImage ?? pageImage ?? config.ogImage);
  const imageAlt = ogImageAlt ?? (ogImage !== undefined || pageImage !== undefined ? fullTitle : site.seo.ogImageAlt);
  const knownSize = ogImage === undefined;

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      {!hidden && <link rel="canonical" href={url} />}
      {alternates &&
        LOCALES.map((l) => <link key={l.code} rel="alternate" hrefLang={l.code} href={urlFor(l.code, path)} />)}
      {alternates && <link rel="alternate" hrefLang="x-default" href={urlFor('en', path)} />}
      {hidden && <meta name="robots" content="noindex, follow" />}

      <meta property="og:site_name" content={site.name} />
      <meta property="og:type" content={type} />
      <meta property="og:locale" content={LOCALES.find((l) => l.code === locale)?.ogLocale} />
      {alternates &&
        LOCALES.filter((l) => l.code !== locale).map((l) => (
          <meta key={l.code} property="og:locale:alternate" content={l.ogLocale} />
        ))}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      {!hidden && <meta property="og:url" content={url} />}
      <meta property="og:image" content={image} />
      <meta property="og:image:alt" content={imageAlt} />
      {knownSize && <meta property="og:image:width" content="1200" />}
      {knownSize && <meta property="og:image:height" content="630" />}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={imageAlt} />
    </>
  );
}

/**
 * Structured data (schema.org, JSON-LD). `<` is escaped so no string can close the tag. Pass one object or a list.
 * Never put anything a visitor typed, or any health data, in it (AGENTS.md).
 */
export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
