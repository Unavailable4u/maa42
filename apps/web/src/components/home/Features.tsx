import { Check, Lock } from 'lucide-react';
import { AppScreen, isAppScreen } from '@/components/ui/AppChrome';
import { BentoCard } from '@/components/ui/BentoCard';
import { Card } from '@/components/ui/Card';
import { PhoneFrame } from '@/components/ui/PhoneFrame';
import { PillButton } from '@/components/ui/PillButton';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Tabs } from '@/components/ui/Tabs';
import { TriageGauge } from '@/components/ui/TriageGauge';
import type { Sections } from '@/content/en/home';

export function Problem({ title, items }: Sections['problem']) {
  return (
    <Section aria-labelledby="problem-title">
      <SectionHeading id="problem-title" align="center">
        {title}
      </SectionHeading>
      <ul className="mt-10 grid gap-4 md:grid-cols-3">
        {items.map((item) => (
          <Card as="li" key={item} tone="ivory">
            {item}
          </Card>
        ))}
      </ul>
    </Section>
  );
}

export function ProductTabs({ title, bold, tabsLabel, cta, example, tabs }: Sections['features']) {
  return (
    <Section aria-labelledby="features-title">
      <SectionHeading id="features-title" align="center" bold={bold}>
        {title}
      </SectionHeading>
      <Tabs
        className="mt-8"
        label={tabsLabel}
        tabs={tabs.map((t) => ({
          id: t.id,
          label: t.label,
          // minmax(0,1fr): an auto track would grow to the phone mock (17.5rem + padding) and push the page sideways at 320px.
          panel: (
            <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-2">
              <Card padding="lg" className="flex flex-col items-start gap-5">
                <h3 className="text-2xl font-bold text-teal-900">{t.label}</h3>
                <p className="text-ink-600">{t.text}</p>
                <ul className="space-y-3">
                  {t.benefits.map((b) => (
                    <li key={b} className="flex gap-3">
                      <Check size={20} aria-hidden className="mt-1 shrink-0 text-teal-600" />
                      {b}
                    </li>
                  ))}
                </ul>
                <PillButton to={t.to} variant="teal" className="mt-auto">
                  {cta(t.label)}
                </PillButton>
              </Card>
              <div className="flex flex-col items-center gap-4 rounded-card bg-coral-400 p-6">
                <p className="rounded-full bg-teal-950 px-3 py-1 text-sm font-semibold text-teal-200">{example}</p>
                <PhoneFrame label={`${example}: ${t.screen.join('. ')}`} className="w-72">
                  {/* the app's own header and tab bar around the example lines (components/ui/AppChrome.tsx) */}
                  {isAppScreen(t.id) ? (
                    <AppScreen tab={t.id} className="space-y-3 text-sm">
                      {t.screen.map((line) => (
                        <p key={line} className="rounded-2xl border border-ivory-200 bg-ivory-100 p-3">
                          {line}
                        </p>
                      ))}
                    </AppScreen>
                  ) : null}
                </PhoneFrame>
              </div>
            </div>
          ),
        }))}
      />
    </Section>
  );
}

export function Bento({
  title,
  bold,
  stage,
  triage,
  privacy,
  language,
  share,
  emergency,
}: Sections['bento'] & { emergency: string }) {
  return (
    <Section aria-labelledby="bento-title">
      <SectionHeading id="bento-title" align="center" bold={bold}>
        {title}
      </SectionHeading>
      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-12">
        <BentoCard tone="ivory" title={stage.title} className="lg:col-span-5">
          {stage.text}
        </BentoCard>
        <BentoCard
          title={triage.title}
          className="lg:col-span-7"
          media={<TriageGauge level="mid" label={triage.title} labels={triage.labels} footnote={emergency} />}
        >
          {triage.text}
        </BentoCard>
        <BentoCard tone="dark" icon={Lock} title={privacy.title} className="lg:col-span-4">
          {privacy.text}
        </BentoCard>
        <BentoCard tone="accent" title={language.title} className="lg:col-span-4">
          {language.text}
        </BentoCard>
        <BentoCard tone="ivory" title={share.title} className="md:col-span-2 lg:col-span-4">
          {share.text}
        </BentoCard>
      </div>
    </Section>
  );
}
