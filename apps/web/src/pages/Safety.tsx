import { TriangleAlert } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EarlyAccess } from '@/components/home/Closing';
import { Block, Hero, List } from '@/components/product/blocks';
import { Card } from '@/components/ui/Card';
import { PillButton } from '@/components/ui/PillButton';
import { config } from '@/content/config';
import { useContent } from '@/lib/i18n';
import { Seo } from '@/lib/seo';

function Points({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {items.map((item) => (
        <Card as="li" key={item.title} tone="ivory">
          <h3 className="text-xl font-bold text-teal-900">{item.title}</h3>
          <p className="mt-2 text-ink-600">{item.text}</p>
        </Card>
      ))}
    </ul>
  );
}

function ReportButton() {
  const { safety: s } = useContent();
  const email: string = config.email;
  if (email) {
    return (
      <PillButton to={`mailto:${email}?subject=${encodeURIComponent(s.report.emailSubject)}`}>
        {s.report.emailLabel}
      </PillButton>
    );
  }
  if (!config.social.linkedin) return null;
  return (
    <PillButton to={config.social.linkedin} target="_blank">
      {s.report.linkedinLabel}
      <span className="sr-only"> {s.report.newTab}</span>
    </PillButton>
  );
}

export default function Safety() {
  const { site, sections, safety: s } = useContent();
  return (
    <>
      <Seo {...site.seo.pages['/safety']} />
      <Hero {...s.hero} />

      <Block id="promise" title={s.promise.title}>
        <Points items={s.promise.items} />
      </Block>

      <Block id="sophia-behaviour" title={s.sophia.title}>
        <Points items={s.sophia.items} />
        <p className="mt-6 max-w-3xl text-ink-600">{s.sophia.note}</p>
      </Block>

      <Block id="seek-care" title={s.seekCare.title}>
        {/* Warning level = icon + text + colour, never colour alone (docs/02). */}
        <div className="rounded-card bg-triage-high p-7 text-triage-high-text">
          <p className="flex items-start gap-3 font-semibold">
            <TriangleAlert aria-hidden className="mt-1 shrink-0 text-triage-high-accent" />
            {`${s.seekCare.intro} ${site.emergency.body}`}
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5">
            {s.seekCare.signs.map((sign) => (
              <li key={sign}>{sign}</li>
            ))}
          </ul>
          <p className="mt-4 font-semibold">{s.seekCare.note}</p>
        </div>
      </Block>

      <Block id="limits" title={s.limits.title}>
        <List items={s.limits.items} />
      </Block>

      <Block id="data" title={s.data.title}>
        <Points items={s.data.items} />
        <p className="mt-6">
          <Link
            to={s.data.link.to}
            className="inline-flex min-h-11 items-center font-semibold text-teal-600 underline underline-offset-4"
          >
            {s.data.link.label}
          </Link>
        </p>
      </Block>

      {s.oversight && (
        <Block id="oversight" title={s.oversight.title}>
          <p className="max-w-2xl">{s.oversight.text}</p>
        </Block>
      )}

      <Block id="report" title={s.report.title}>
        <p className="mb-6 max-w-2xl">{s.report.text}</p>
        <ReportButton />
      </Block>

      <EarlyAccess {...sections.cta} />
    </>
  );
}
