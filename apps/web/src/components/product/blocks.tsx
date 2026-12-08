import type { ReactNode } from 'react';
import { PillButton } from '@/components/ui/PillButton';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { site } from '@/content/site';

export function Hero({ title, text }: { title: string; text: string }) {
  return (
    <Section>
      <SectionHeading as="h1" align="center" description={text}>
        {title}
      </SectionHeading>
      <div className="mt-8 text-center">
        <PillButton to={site.appCta.to} external>
          {site.appCta.label}
        </PillButton>
      </div>
    </Section>
  );
}

export function Block({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <Section aria-labelledby={id}>
      <SectionHeading id={id} className="mb-8">
        {title}
      </SectionHeading>
      {children}
    </Section>
  );
}

export function List({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  );
}
