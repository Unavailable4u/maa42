import { useLocation } from 'react-router-dom';
import { site } from '@/content/site';

/** Turn a site path ("/safety") into an absolute URL on the public origin. Absolute URLs pass through. */
export function absoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${site.url}${pathOrUrl.startsWith('/') ? '' : '/'}${pathOrUrl}`;
}

// Canonical URLs never carry a query, a hash or a trailing slash (except the home page).
function canonicalFor(pathname: string): string {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  return absoluteUrl(path || '/');
}

function formatTitle(title?: string): string {
  if (!title) return site.seo.defaultTitle;
  return title.includes(site.name) ? title : `${title}${site.seo.titleSuffix}`;
}

export type SeoProps = {
  /** Page title. " | Maa42" is appended unless it already contains "Maa42". Omit for the site default. */
  title?: string;
  /** Meta description (≤ 155 characters). Omit for the site default. */
  description?: string;
  /** Path ("/safety") or absolute URL. Defaults to the current route without query, hash or trailing slash. */
  canonical?: string;
  /** Path or absolute URL of a 1200×630 image. Defaults to /og-default.png. */
  ogImage?: string;
  /** Alt text for `ogImage`. Defaults to the site's default alt text. */
  ogImageAlt?: string;
  /** Ask search engines not to index the page (thank-you, 404, internal pages). */
  noindex?: boolean;
  type?: 'website' | 'article';
};

/**
 * Per-page metadata using React 19 document metadata: the tags below are hoisted into <head> by React.
 * Render it once per page, anywhere in the page's tree. Every page must render exactly one.
 *
 * ```tsx
 * <Seo title="Safety & responsible AI" description="…" />
 * ```
 *
 * NOTE for PATCH-13 (prerender): these tags are produced on the client only until prerendering is added.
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
  const { pathname } = useLocation();
  const fullTitle = formatTitle(title);
  const desc = description ?? site.seo.defaultDescription;
  const url = canonical ? absoluteUrl(canonical) : canonicalFor(pathname);
  const customImage = ogImage !== undefined;
  const image = absoluteUrl(ogImage ?? site.seo.ogImage);
  const imageAlt = ogImageAlt ?? (customImage ? fullTitle : site.seo.ogImageAlt);

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={url} />
      {noindex && <meta name="robots" content="noindex, follow" />}

      <meta property="og:site_name" content={site.name} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:image:alt" content={imageAlt} />
      {!customImage && <meta property="og:image:width" content="1200" />}
      {!customImage && <meta property="og:image:height" content="630" />}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={imageAlt} />
    </>
  );
}
