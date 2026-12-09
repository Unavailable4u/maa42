import { useState, type ReactNode } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CalendarDays, Heart, Lock, MapPin, Monitor, Smartphone, Sparkles } from 'lucide-react';
import { Badge, Pill } from '@/components/ui/Badge';
import { BentoCard } from '@/components/ui/BentoCard';
import { Card } from '@/components/ui/Card';
import { Carousel } from '@/components/ui/Carousel';
import { Container } from '@/components/ui/Container';
import { DottedList } from '@/components/ui/DottedList';
import { IconChip } from '@/components/ui/IconChip';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { Logo } from '@/components/ui/Logo';
import { PhoneFrame } from '@/components/ui/PhoneFrame';
import { PillButton } from '@/components/ui/PillButton';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { StatChip } from '@/components/ui/StatChip';
import { Tabs } from '@/components/ui/Tabs';
import { TriageGauge } from '@/components/ui/TriageGauge';
import { config } from '@/content/config';

// Internal design-kit page (route /_design, noindex). ALL copy here is demo filler — it is not site content and
// makes no claims. Real copy lives in src/content/* (AGENTS.md).

const swatches = [
  ['teal-950', 'bg-teal-950'],
  ['teal-900', 'bg-teal-900'],
  ['teal-800', 'bg-teal-800'],
  ['teal-600', 'bg-teal-600'],
  ['teal-300', 'bg-teal-300'],
  ['teal-200', 'bg-teal-200'],
  ['teal-50', 'bg-teal-50'],
  ['coral-500', 'bg-coral-500'],
  ['coral-400', 'bg-coral-400'],
  ['coral-300', 'bg-coral-300'],
  ['coral-200', 'bg-coral-200'],
  ['coral-700', 'bg-coral-700'],
  ['ivory-50', 'bg-ivory-50 border border-line'],
  ['ivory-100', 'bg-ivory-100'],
  ['ivory-200', 'bg-ivory-200'],
  ['ink-900', 'bg-ink-900'],
  ['ink-600', 'bg-ink-600'],
  ['triage-low', 'bg-triage-low border border-line'],
  ['triage-mid', 'bg-triage-mid'],
  ['triage-high', 'bg-triage-high'],
] as const;

// Every recommended text/background pair, rendered for real so an automated contrast check (axe) sees them.
const pairs = [
  'bg-ivory-50 text-ink-900',
  'bg-ivory-50 text-ink-600',
  'bg-ivory-50 text-teal-900',
  'bg-ivory-50 text-teal-600',
  'bg-ivory-50 text-coral-700',
  'bg-white text-ink-900',
  'bg-ivory-100 text-ink-600',
  'bg-ivory-200 text-ink-600',
  'bg-teal-950 text-white',
  'bg-teal-950 text-teal-200',
  'bg-teal-950 text-teal-300',
  'bg-teal-950 text-coral-300',
  'bg-teal-900 text-teal-200',
  'bg-coral-400 text-teal-950',
  'bg-coral-200 text-coral-700',
  'bg-triage-low text-triage-low-text',
  'bg-triage-mid text-triage-mid-text',
  'bg-triage-high text-triage-high-text',
] as const;

function Block({
  id,
  title,
  children,
  className,
}: {
  id: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section aria-labelledby={id} className="border-t border-line py-12">
      <h2 id={id} className="mb-8 text-2xl font-bold text-teal-900">
        {title}
      </h2>
      <div className={className}>{children}</div>
    </section>
  );
}

const features = [
  { id: 'one', label: 'Tab one', icon: Sparkles, text: 'Sample content for the first tab.' },
  { id: 'two', label: 'Tab two', icon: CalendarDays, text: 'Sample content for the second tab.' },
  { id: 'three', label: 'Tab three', icon: Heart, text: 'Sample content for the third tab.' },
];

const steps = [
  { title: 'First sample step', description: 'A short supporting line.' },
  { title: 'Second sample step' },
  { title: 'Third sample step', description: 'Another short supporting line.' },
];

function MiniChat() {
  return (
    <div className="flex h-full flex-col gap-3 bg-ivory-50 px-4 pb-4">
      <p className="text-sm font-bold text-teal-900">Sample screen</p>
      <div className="mx-auto grid size-28 place-items-center">
        <svg viewBox="0 0 100 100" className="col-start-1 row-start-1 size-28 -rotate-90" aria-hidden>
          <circle cx="50" cy="50" r="42" fill="none" strokeWidth="10" className="stroke-ivory-200" />
          <circle
            cx="50"
            cy="50"
            r="42"
            fill="none"
            strokeWidth="10"
            strokeLinecap="round"
            pathLength="100"
            strokeDasharray="35 100"
            className="stroke-coral-500"
          />
        </svg>
        <span className="col-start-1 row-start-1 text-center text-xs font-semibold text-teal-900">Ring demo</span>
      </div>
      <p className="max-w-[85%] rounded-2xl rounded-bl-sm bg-white p-3 text-sm text-ink-900">
        Sample assistant message.
      </p>
      <p className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-teal-900 p-3 text-sm text-white">Sample reply.</p>
    </div>
  );
}

// CLINICIAN_REVIEW: placeholder level names for the demo only — real triage wording is medical content and needs review.
const triageLabels = { low: 'Low', mid: 'Medium', high: 'High' } as const;
const triageDescriptions = {
  low: 'Sample description for the low level.',
  mid: 'Sample description for the medium level.',
  high: 'Sample description for the high level.',
} as const;
// Verbatim from docs/04-content-and-claims.md §2b. Real pages must source this from src/content/.
const emergencyLine =
  'If you think you or your baby are in danger, call your local emergency number or go to the nearest hospital now.';

export default function DesignKit() {
  const [params] = useSearchParams();
  const framed = params.has('frame');
  const [view, setView] = useState<'desktop' | 'mobile'>('desktop');

  return (
    <>
      <title>Design kit · Maa42</title>
      <meta name="robots" content="noindex" />
      <main>
        <Container className="py-10">
          <header className="flex flex-wrap items-center justify-between gap-6 pb-10">
            <div>
              <Logo />
              <h1 className="mt-6 text-display font-light text-teal-900">
                Design <b className="font-extrabold">kit</b>
              </h1>
              <p className="mt-3 max-w-xl text-lead text-ink-600">
                Every UI primitive from PATCH-01. Internal page, not indexed. Demo text only — no site copy.
              </p>
            </div>
            {!framed && (
              <div role="group" aria-label="Preview width" className="flex gap-2">
                {(
                  [
                    ['desktop', 'Full width', Monitor],
                    ['mobile', '360 px', Smartphone],
                  ] as const
                ).map(([v, text, Icon]) => (
                  <button
                    key={v}
                    type="button"
                    aria-pressed={view === v}
                    onClick={() => setView(v)}
                    className={`inline-flex min-h-11 items-center gap-2 rounded-full border-2 px-5 font-semibold ${
                      view === v
                        ? 'border-coral-700 bg-white text-teal-900'
                        : 'border-transparent bg-ivory-200 text-ink-600'
                    }`}
                  >
                    <Icon size={18} strokeWidth={1.75} aria-hidden />
                    {text}
                  </button>
                ))}
              </div>
            )}
          </header>

          {!framed && view === 'mobile' ? (
            // An iframe has its own viewport, so Tailwind's responsive classes really switch to the phone layout.
            <iframe
              title="Design kit at 360 px width"
              src="/_design?frame=1"
              className="mx-auto block h-[80vh] w-[360px] max-w-full rounded-panel border-[10px] border-teal-950 bg-ivory-50"
            />
          ) : (
            <>
              <Block id="k-colour" title="Colour tokens">
                <ul className="m-0 grid list-none grid-cols-2 gap-4 p-0 sm:grid-cols-4 lg:grid-cols-5">
                  {swatches.map(([name, cls]) => (
                    <li key={name}>
                      <div className={`h-16 rounded-2xl ${cls}`} aria-hidden />
                      <p className="mt-2 text-sm font-semibold text-ink-900">{name}</p>
                    </li>
                  ))}
                </ul>
                <h3 className="mb-4 mt-10 text-lg font-bold text-teal-900">
                  Approved text / background pairs (all ≥ AA, see tokens.css)
                </h3>
                <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
                  {pairs.map((p) => (
                    <li key={p} className={`rounded-2xl px-4 py-3 ${p}`}>
                      <span className="font-semibold">Aa sample text</span>
                      <span className="block text-sm">
                        {p.replace('bg-', '').replace(' text-', ' on ').split(' on ').reverse().join(' on ')}
                      </span>
                    </li>
                  ))}
                </ul>
              </Block>

              <Block id="k-type" title="Type scale">
                <p className="text-display font-light text-teal-900">
                  Display <b className="font-extrabold">scale</b>
                </p>
                <p className="mt-4 text-h2 font-light text-teal-900">Section heading scale</p>
                <p className="mt-4 text-lead text-ink-600">Lead paragraph: 18px / 1.6 in ink-600.</p>
                <p className="mt-4 text-ink-900">
                  Body text: 17–18px / 1.6 in ink-900 on ivory-50 (Plus Jakarta Sans Variable).
                </p>
              </Block>

              <Block id="k-logo" title="Logo">
                <div className="flex flex-wrap items-center gap-6">
                  <div className="rounded-card bg-white p-6">
                    <Logo variant="dark" />
                  </div>
                  <div className="rounded-card bg-teal-950 p-6">
                    <Logo variant="light" />
                  </div>
                </div>
              </Block>

              <Block id="k-buttons" title="PillButton">
                <div className="flex flex-wrap items-center gap-4">
                  <PillButton to="/product">Coral link</PillButton>
                  <PillButton to="/product" variant="teal">
                    Teal link
                  </PillButton>
                  <PillButton to="/product" variant="ghost-dark">
                    Ghost (light surface)
                  </PillButton>
                  <PillButton to="/product" variant="coral" arrow={false}>
                    No arrow
                  </PillButton>
                  <PillButton to={config.appUrl} external variant="teal">
                    External &lt;a&gt;
                  </PillButton>
                  <PillButton onClick={() => undefined} variant="coral">
                    Real &lt;button&gt;
                  </PillButton>
                  <PillButton disabled variant="teal">
                    Disabled
                  </PillButton>
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-4 rounded-card bg-teal-950 p-6">
                  <PillButton to="/product">Coral on dark</PillButton>
                  <PillButton to="/product" variant="ghost-light">
                    Ghost (dark surface)
                  </PillButton>
                </div>
              </Block>

              <Block id="k-chips" title="Badge · IconChip · StatChip">
                <div className="flex flex-wrap items-center gap-3">
                  <Badge>Neutral</Badge>
                  <Badge tone="teal">Teal</Badge>
                  <Badge tone="coral" icon={Sparkles}>
                    Coral with icon
                  </Badge>
                  <Badge tone="dark">Dark</Badge>
                  <Pill tone="teal">Pill alias</Pill>
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <IconChip icon={Heart} size="sm" />
                  <IconChip icon={Heart} tone="coral" />
                  <IconChip icon={Lock} tone="dark" size="lg" />
                  <IconChip icon={MapPin} tone="white" shape="square" size="lg" />
                  <IconChip icon={MapPin} label="Location" tone="teal" />
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <StatChip value="Sample fact" label="Sample label" icon={MapPin} />
                  <StatChip value="No icon variant" />
                  <div className="rounded-card bg-teal-950 p-4">
                    <StatChip value="On dark" label="Sample label" icon={CalendarDays} tone="dark" />
                  </div>
                </div>
              </Block>

              <Block id="k-headings" title="SectionHeading">
                <div className="grid gap-12">
                  <SectionHeading
                    as="h3"
                    eyebrow="Eyebrow"
                    bold="bold"
                    accent="accent"
                    description="Optional intro paragraph under the heading."
                  >
                    A left-aligned heading with a bold and an accent word
                  </SectionHeading>
                  <SectionHeading
                    as="h3"
                    align="center"
                    bold="centered"
                    accent="underline"
                    description="Centered with an intro."
                  >
                    A centered heading with an underline
                  </SectionHeading>
                  <div className="rounded-card bg-teal-950 p-8 md:p-12">
                    <SectionHeading
                      as="h3"
                      tone="dark"
                      eyebrow="On dark"
                      bold="dark"
                      accent="coral"
                      description="Same component, dark tone."
                    >
                      A heading on a dark surface with a coral accent
                    </SectionHeading>
                  </div>
                </div>
              </Block>

              <Block id="k-cards" title="Card · BentoCard (inside one big white panel)">
                <div className="mb-8 grid gap-4 sm:grid-cols-3">
                  <Card tone="white" shadow>
                    White card with soft shadow
                  </Card>
                  <Card tone="ivory">Ivory card</Card>
                  <Card tone="dark">Dark card</Card>
                </div>
                <Card padding="lg" shadow>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-12">
                    <BentoCard
                      className="lg:col-span-7"
                      tone="ivory"
                      icon={Sparkles}
                      title="Text + media card"
                      media={<ImagePlaceholder label="Photo area" ratio="16/9" />}
                    >
                      Sample text beside a media slot pinned to the bottom.
                    </BentoCard>
                    <BentoCard
                      className="lg:col-span-5"
                      tone="white"
                      icon={CalendarDays}
                      title="Gauge card"
                      media={<TriageGauge label="Demo triage levels" level="mid" labels={triageLabels} />}
                    >
                      Sample text above the gauge.
                    </BentoCard>
                    <BentoCard className="lg:col-span-5" tone="dark" icon={Lock} title="Dark card">
                      Sample text on a dark bento card.
                    </BentoCard>
                    <BentoCard className="lg:col-span-7" tone="accent" icon={Heart} title="Accent card">
                      Sample text on the coral accent card.
                    </BentoCard>
                  </div>
                </Card>
              </Block>

              <Block id="k-tabs" title="Tabs (←/→, Home, End)">
                <Tabs
                  label="Demo tabs"
                  tabs={features.map((f) => ({
                    id: f.id,
                    label: f.label,
                    icon: f.icon,
                    panel: (
                      <Card shadow>
                        <p className="font-semibold text-teal-900">{f.label}</p>
                        <p className="mt-2 text-ink-600">{f.text}</p>
                      </Card>
                    ),
                  }))}
                />
                <div className="mt-8 rounded-card bg-teal-950 p-6">
                  <Tabs
                    tone="dark"
                    label="Demo tabs on dark"
                    tabs={features.map((f) => ({
                      id: f.id,
                      label: f.label,
                      panel: <p className="text-teal-200">{f.text} (dark)</p>,
                    }))}
                  />
                </div>
              </Block>

              <Block id="k-carousel" title="Carousel (swipe, buttons, or focus the track and use ←/→)">
                <Carousel label="Demo carousel">
                  {Array.from({ length: 6 }, (_, i) => (
                    <Card key={i} className="h-full">
                      <p className="font-semibold text-teal-900">Slide {i + 1}</p>
                      <p className="mt-2 text-ink-600">Sample slide content.</p>
                    </Card>
                  ))}
                </Carousel>
              </Block>

              <Block id="k-dotted" title="DottedList">
                <div className="grid gap-8 md:grid-cols-2">
                  <DottedList items={steps} />
                  <div className="rounded-card bg-teal-950 p-8">
                    <DottedList items={steps} tone="dark" />
                  </div>
                </div>
              </Block>

              <Block id="k-phone" title="PhoneFrame">
                <div className="grid items-center gap-8 rounded-hero bg-coral-400 p-8 md:grid-cols-2">
                  <PhoneFrame label="Demo phone screen with a progress ring and two chat bubbles">
                    <MiniChat />
                  </PhoneFrame>
                  <p className="text-lead text-teal-950">
                    Real app UI is built from React components inside the frame (not screenshots). With{' '}
                    <code>label</code> the whole mock is one described image.
                  </p>
                </div>
              </Block>

              <Block id="k-triage" title="TriageGauge — icon + text + colour">
                <div className="grid gap-8 md:grid-cols-3">
                  {(['low', 'mid', 'high'] as const).map((l) => (
                    <TriageGauge
                      key={l}
                      label={`Demo triage gauge, ${triageLabels[l]}`}
                      level={l}
                      labels={triageLabels}
                      descriptions={triageDescriptions}
                      footnote={emergencyLine}
                    />
                  ))}
                </div>
              </Block>

              <Block id="k-placeholder" title="ImagePlaceholder">
                <div className="grid gap-4 sm:grid-cols-3">
                  <ImagePlaceholder label="Teal tone" />
                  <ImagePlaceholder label="Coral tone" tone="coral" ratio="square" />
                  <ImagePlaceholder label="Ivory tone" tone="ivory" ratio="3/4" />
                </div>
              </Block>

              <Block id="k-reveal" title="Reveal (fade-up on scroll; static under reduced motion)">
                <div className="grid gap-4 sm:grid-cols-3">
                  {[0, 0.08, 0.16].map((d, i) => (
                    <Reveal key={d} delay={d}>
                      <Card shadow>Reveal card {i + 1}</Card>
                    </Reveal>
                  ))}
                </div>
              </Block>

              <Block id="k-section" title="Section · Container">
                <Section tone="dark" rounded="hero-bottom" padding="md" aria-labelledby="k-section-demo">
                  <SectionHeading id="k-section-demo" as="h3" tone="dark" bold="dark">
                    A dark Section with a rounded bottom
                  </SectionHeading>
                </Section>
                <Section tone="tint" padding="md" container="narrow" className="mt-4 rounded-card">
                  <p className="text-ink-900">A tinted Section with a narrow (reading width) Container.</p>
                </Section>
              </Block>
            </>
          )}
        </Container>
      </main>
    </>
  );
}
