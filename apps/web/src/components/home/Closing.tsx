import { ChevronDown, ShieldCheck } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Carousel } from '@/components/ui/Carousel';
import { Container } from '@/components/ui/Container';
import { PillButton } from '@/components/ui/PillButton';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import type { Sections } from '@/content/en/home';
import { useI18n } from '@/lib/i18n';

export function HowItWorks({ title, steps }: Sections['how']) {
  const { num } = useI18n();
  return (
    <Section id="how" aria-labelledby="how-title">
      <SectionHeading id="how-title" align="center">
        {title}
      </SectionHeading>
      <ol className="mt-10 grid gap-4 md:grid-cols-3">
        {steps.map((s, i) => (
          <Card as="li" key={s.title}>
            <span aria-hidden className="text-h2 font-extrabold text-coral-700">
              {num(i + 1)}
            </span>
            <h3 className="mt-3 text-xl font-bold text-teal-900">{s.title}</h3>
            <p className="mt-2 text-ink-600">{s.text}</p>
          </Card>
        ))}
      </ol>
    </Section>
  );
}

export function Scenarios({ title, tag, items }: Sections['scenarios']) {
  return (
    <Section aria-labelledby="scenarios-title">
      <SectionHeading id="scenarios-title" className="mb-10">
        {title}
      </SectionHeading>
      <Carousel label={title}>
        {items.map((s) => (
          <Card key={s.title} tone="ivory" className="h-full">
            <Badge tone="coral">{tag}</Badge>
            <h3 className="mt-4 text-xl font-bold text-teal-900">{s.title}</h3>
            <p className="mt-2 text-ink-600">{s.text}</p>
          </Card>
        ))}
      </Carousel>
    </Section>
  );
}

export function SafetyPromise({ title, principles, link }: Sections['safety']) {
  return (
    <Container>
      <Section tone="dark" rounded="card" container={false} aria-labelledby="safety-title" className="px-6 text-center">
        <SectionHeading id="safety-title" align="center" tone="dark">
          {title}
        </SectionHeading>
        <ul className="my-8 flex flex-wrap justify-center gap-3">
          {principles.map((p) => (
            <li key={p}>
              <Badge tone="dark" icon={ShieldCheck}>
                {p}
              </Badge>
            </li>
          ))}
        </ul>
        <PillButton to={link.to}>{link.label}</PillButton>
      </Section>
    </Container>
  );
}

export function Faq({ title, link, items }: Sections['faq'] & { items: { q: string; a: string }[] }) {
  if (!items.length) return null;
  return (
    <Section container="narrow" aria-labelledby="faq-title">
      <SectionHeading id="faq-title" align="center">
        {title}
      </SectionHeading>
      <div className="mt-8 space-y-3">
        {items.slice(0, 4).map((f) => (
          <details key={f.q} data-faq className="group rounded-card border border-line bg-white px-6">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold text-teal-900">
              {f.q}
              <ChevronDown aria-hidden className="shrink-0 group-open:rotate-180" />
            </summary>
            <p className="pb-5 text-ink-600">{f.a}</p>
          </details>
        ))}
      </div>
      <div className="mt-6 text-center">
        <PillButton to={link.to} variant="ghost-dark">
          {link.label}
        </PillButton>
      </div>
    </Section>
  );
}

export function EarlyAccess({ title, text, link }: Sections['cta']) {
  return (
    <Container>
      <Section tone="tint" rounded="card" container={false} aria-labelledby="cta-title" className="px-6 text-center">
        <SectionHeading id="cta-title" align="center">
          {title}
        </SectionHeading>
        <p className="mx-auto my-6 max-w-xl text-ink-600">{text}</p>
        {/* data-track: counted by lib/analytics.ts (event name only). */}
        <PillButton to={link.to} data-track="cta_join_waitlist">
          {link.label}
        </PillButton>
      </Section>
    </Container>
  );
}
