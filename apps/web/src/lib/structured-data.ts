// schema.org structured data (PATCH-13). Only facts the site already states: name, URLs, logo, the public description
// and the LinkedIn page. No ratings, prices, addresses, founders or counts, and no Medical* types: Maa42 gives supportive
// guidance, not diagnosis (docs/04-content-and-claims.md). The text comes from the same dictionary as the page.
import { config } from '@/content/config';
import type { Dictionary } from '@/content/types';
import { absoluteUrl } from '@/lib/seo';
import type { Locale } from '@/lib/i18n-paths';

const SCHEMA = 'https://schema.org';
const ORGANIZATION_ID = `${config.url}/#organization`;

/** Organization: the company behind the site. The e-mail address appears only once the owner has confirmed one (decision D10). */
export function organizationSchema(content: Dictionary): Record<string, unknown> {
  return {
    '@context': SCHEMA,
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: content.site.name,
    url: `${config.url}/`,
    logo: absoluteUrl('/logo-mark-512.png'),
    description: content.site.seo.defaultDescription,
    sameAs: [config.social.linkedin],
    ...(config.email ? { email: config.email } : null),
  };
}

/** WebSite: the marketing site itself. */
export function websiteSchema(locale: Locale, content: Dictionary): Record<string, unknown> {
  return {
    '@context': SCHEMA,
    '@type': 'WebSite',
    '@id': `${config.url}/#website`,
    name: content.site.name,
    url: `${config.url}/`,
    inLanguage: locale,
    publisher: { '@id': ORGANIZATION_ID },
  };
}

/**
 * SoftwareApplication: the Maa42 web app. `HealthApplication` is a category of app, not a medical claim.
 * No `offers`, `aggregateRating` or `softwareVersion`: the price is not decided and there are no reviews.
 */
export function softwareApplicationSchema(locale: Locale, content: Dictionary): Record<string, unknown> {
  return {
    '@context': SCHEMA,
    '@type': 'SoftwareApplication',
    name: content.site.name,
    description: content.site.seo.defaultDescription,
    applicationCategory: 'HealthApplication',
    operatingSystem: 'Web',
    url: absoluteUrl(config.appUrl),
    inLanguage: locale,
    publisher: { '@id': ORGANIZATION_ID },
  };
}
