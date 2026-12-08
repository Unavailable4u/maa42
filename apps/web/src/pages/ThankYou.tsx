import { useLocation } from 'react-router-dom';
import { PillButton } from '@/components/ui/PillButton';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { thankYou as t } from '@/content/contact';
import { site } from '@/content/site';
import { Seo } from '@/lib/seo';
import type { LeadType } from '@/lib/forms';

export default function ThankYou() {
  const type = (useLocation().state as { type?: LeadType } | null)?.type;
  const sent = type ? t.sent[type] : undefined;
  return (
    <>
      <Seo {...site.seo.pages['/thank-you']} />
      <Section padding="lg" container="narrow" className="min-h-[60dvh]">
        <SectionHeading as="h1" size="display" description={sent ?? t.direct}>
          {t.title}
        </SectionHeading>
        {sent && <p className="mt-4">{t.next}</p>}
        <p className="mt-4 text-ink-600">{`${site.emergency.lead} ${site.emergency.body}`}</p>
        <ul className="mt-8 flex flex-wrap gap-4">
          {t.links.map((link, i) => (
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
