import type { ReactNode } from 'react';
import { Badge } from '@/components/ui/Badge';
import { PillButton } from '@/components/ui/PillButton';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useContent } from '@/lib/i18n';

type HeroProps = {
  title: string;
  text: string;
  /** Small label above the title, e.g. "Prototype". */
  badge?: string;
  /** Overrides the default "Open the app · Beta" button with an internal link. */
  cta?: { label: string; to: string };
};

export function Hero({ title, text, badge, cta }: HeroProps) {
  const { site } = useContent();
  return (
    <Section>
      {badge && (
        <p className="mb-5 text-center">
          <Badge tone="coral">{badge}</Badge>
        </p>
      )}
      <SectionHeading as="h1" align="center" description={text}>
        {title}
      </SectionHeading>
      <div className="mt-8 text-center">
        {cta ? (
          // The only page that overrides the button is MaterniBot's, which leads to the waitlist form (lib/analytics.ts counts it).
          <PillButton to={cta.to} data-track={cta.to.startsWith('/contact') ? 'cta_join_waitlist' : undefined}>
            {cta.label}
          </PillButton>
        ) : (
          <PillButton to={site.appCta.to} external>
            {site.appCta.label}
          </PillButton>
        )}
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
