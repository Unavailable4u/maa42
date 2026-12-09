import { ChevronDown } from 'lucide-react';
import { useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { EarlyAccess } from '@/components/home/Closing';
import { Block, Hero } from '@/components/product/blocks';
import { Container } from '@/components/ui/Container';
import { useI18n } from '@/lib/i18n';
import { Seo } from '@/lib/seo';

const anchorClass =
  'inline-flex min-h-11 items-center rounded-full border border-teal-600 px-4 font-semibold text-teal-900 hover:bg-teal-900/5';

export default function Faq() {
  const { hash } = useLocation();
  const { locale, content } = useI18n();
  const { site, sections, faqPage: f } = content;

  // FAQPage structured data, built from the same entries the page shows. "<" is escaped so no answer can close the tag.
  const jsonLd = useMemo(
    () =>
      JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        inLanguage: locale,
        mainEntity: f.groups.flatMap((group) =>
          group.items.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: { '@type': 'Answer', text: item.a },
          })),
        ),
      }).replace(/</g, '\\u003c'),
    [f, locale],
  );

  // A link to a single answer (/faq#emergency) opens it. Layout does the scrolling.
  useEffect(() => {
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (target instanceof HTMLDetailsElement) target.open = true;
  }, [hash]);

  return (
    <>
      <Seo {...site.seo.pages['/faq']} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <Hero {...f.hero} />

      <Container size="narrow">
        <p className="mb-6 text-center font-semibold">{`${site.emergency.lead} ${site.emergency.body}`}</p>
        <nav aria-label={f.groupsLabel}>
          <ul className="flex flex-wrap justify-center gap-2">
            {f.groups.map((group) => (
              <li key={group.id}>
                <a href={`#${group.id}`} className={anchorClass}>
                  {group.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Container>

      {f.groups.map((group) => (
        // scroll-mt keeps the heading clear of the fixed header when an anchor link is used.
        <div key={group.id} id={group.id} className="mx-auto max-w-3xl scroll-mt-24">
          <Block id={`${group.id}-title`} title={group.title}>
            <div className="space-y-3">
              {group.items.map((item) => (
                <details
                  key={item.id}
                  id={item.id}
                  data-faq
                  className="group scroll-mt-24 rounded-card border border-line bg-white px-6"
                >
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold text-teal-900">
                    <h3>{item.q}</h3>
                    <ChevronDown aria-hidden className="shrink-0 group-open:rotate-180" />
                  </summary>
                  <p className="text-ink-600">{item.a}</p>
                  <a
                    href={`#${item.id}`}
                    aria-label={`${f.permalink}: ${item.q}`}
                    className="inline-flex min-h-11 items-center text-sm text-teal-600 underline underline-offset-4"
                  >
                    {f.permalink}
                  </a>
                </details>
              ))}
            </div>
          </Block>
        </div>
      ))}

      <EarlyAccess {...sections.cta} />
    </>
  );
}
