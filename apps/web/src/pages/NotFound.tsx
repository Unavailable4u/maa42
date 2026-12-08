import { PillButton } from '@/components/ui/PillButton';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useContent } from '@/lib/i18n';
import { Seo } from '@/lib/seo';

/** 404 — warm copy (docs/01 §7.12). Used by the router for every unknown URL. Copy lives in content/<locale>/site.ts. */
export default function NotFound() {
  const c = useContent().site.notFound;
  return (
    <>
      <Seo title={c.seoTitle} description={c.seoDescription} noindex />
      <Section padding="lg" container="narrow" className="min-h-[60dvh]">
        <SectionHeading as="h1" size="display" eyebrow={c.eyebrow} bold={c.boldWord} description={c.body}>
          {c.title}
        </SectionHeading>
        <ul className="mt-10 flex flex-wrap gap-4">
          {c.links.map((link, i) => (
            <li key={link.to}>
              <PillButton to={link.to} variant={i === 0 ? 'coral' : 'ghost-dark'} arrow={i === 0}>
                {link.label}
              </PillButton>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
