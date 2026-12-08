import { ClipboardList, HeartHandshake, PhoneCall, Stethoscope, Timer, TriangleAlert, Users } from 'lucide-react';
import { EarlyAccess, Faq } from '@/components/home/Closing';
import { Block, Hero, List } from '@/components/product/blocks';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Container } from '@/components/ui/Container';
import { IconChip } from '@/components/ui/IconChip';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { careCircle as c } from '@/content/careCircle';
import { careCircleFaq } from '@/content/faq';
import { sections } from '@/content/home';
import { site } from '@/content/site';
import { Seo } from '@/lib/seo';

// Icons are presentation, not copy. They line up with `c.circle.people` and `c.sos.parts` by position.
const peopleIcons = [HeartHandshake, Users, Stethoscope, ClipboardList];
const sosIcons = [Timer, PhoneCall];

export default function CareCircle() {
  return (
    <>
      <Seo {...site.seo.pages['/product/care-circle']} />
      <Hero {...c.hero} />

      <Block id="circle" title={c.circle.title}>
        <p className="mb-6 max-w-2xl text-lead">{c.circle.text}</p>
        <Badge tone="coral">{c.circle.tag}</Badge>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {c.circle.people.map((p, i) => (
            <Card as="li" key={p.title} tone="ivory">
              <IconChip icon={peopleIcons[i]} tone="white" size="lg" />
              <h3 className="mt-4 text-xl font-bold text-teal-900">{p.title}</h3>
              <p className="mt-2 text-ink-600">{p.text}</p>
            </Card>
          ))}
        </ul>
        <p className="mt-6 max-w-3xl text-ink-600">{c.circle.limits}</p>
      </Block>

      <Block id="sos" title={c.sos.title}>
        <p className="mb-6 max-w-2xl text-lead">{c.sos.text}</p>
        <div className="grid gap-4 md:grid-cols-2">
          {c.sos.parts.map((part, i) => (
            <Card key={part.title} tone="ivory">
              <IconChip icon={sosIcons[i]} tone="white" />
              <h3 className="mt-4 text-xl font-bold text-teal-900">{part.title}</h3>
              <p className="mt-2 text-ink-600">{part.text}</p>
            </Card>
          ))}
        </div>
        {/* Warning level = icon + text + colour, never colour alone (docs/02). */}
        <div className="mt-6 rounded-card bg-triage-high p-7 text-triage-high-text">
          <h3 className="flex items-center gap-3 text-xl font-bold">
            <TriangleAlert aria-hidden className="shrink-0 text-triage-high-accent" />
            {c.sos.signsTitle}
          </h3>
          <p className="mt-3 font-semibold">{`${c.sos.signsIntro} ${site.emergency.body}`}</p>
          <ul className="mt-4 list-disc space-y-2 pl-5">
            {c.sos.signs.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </Block>

      <Block id="vitals" title={c.vitals.title}>
        <div className="max-w-2xl space-y-6">
          <p className="text-lead">{c.vitals.text}</p>
          <List items={c.vitals.points} />
        </div>
      </Block>

      <Block id="summary" title={c.summary.title}>
        <ol className="grid gap-4 md:grid-cols-3">
          {c.summary.steps.map((s, i) => (
            <Card as="li" key={s.title}>
              <span aria-hidden className="text-h2 font-extrabold text-coral-700">
                {i + 1}
              </span>
              <h3 className="mt-3 text-xl font-bold text-teal-900">{s.title}</h3>
              <p className="mt-2 text-ink-600">{s.text}</p>
            </Card>
          ))}
        </ol>
        <p className="mt-6 max-w-3xl text-ink-600">{c.summary.note}</p>
      </Block>

      <Block id="partner" title={c.partner.title}>
        <ul className="grid gap-4 md:grid-cols-3">
          {c.partner.items.map((p) => (
            <Card as="li" key={p.title} tone="ivory">
              <h3 className="text-xl font-bold text-teal-900">{p.title}</h3>
              <p className="mt-2 text-ink-600">{p.text}</p>
            </Card>
          ))}
        </ul>
        <p className="mt-6 max-w-3xl text-ink-600">{c.partner.notYet}</p>
      </Block>

      <Block id="community" title={c.community.title}>
        <div className="max-w-2xl space-y-6">
          <List items={c.community.items} />
          <p className="font-semibold text-teal-900">{c.community.note}</p>
        </div>
      </Block>

      <Container>
        <Section
          tone="dark"
          rounded="card"
          container={false}
          aria-labelledby="privacy-title"
          className="px-6 text-center"
        >
          <SectionHeading id="privacy-title" align="center" tone="dark">
            {c.privacy.title}
          </SectionHeading>
          <ul className="mx-auto mt-8 max-w-2xl list-disc space-y-3 pl-5 text-left text-teal-200">
            {c.privacy.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Section>
      </Container>

      <Faq {...sections.faq} items={careCircleFaq} />
      <EarlyAccess {...sections.cta} />
    </>
  );
}
