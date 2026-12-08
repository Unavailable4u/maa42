import { LifeBuoy } from 'lucide-react';
import { ContactLinks } from '@/components/forms/ContactLinks';
import { LeadForm } from '@/components/forms/LeadForm';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Tabs } from '@/components/ui/Tabs';
import { contact as c } from '@/content/contact';
import { site } from '@/content/site';
import { Seo } from '@/lib/seo';

export default function Contact() {
  const d = c.details;
  return (
    <>
      <Seo {...site.seo.pages['/contact']} />
      <Section container="narrow">
        <SectionHeading as="h1" align="center" description={c.intro}>
          {c.title}
        </SectionHeading>

        <div role="note" className="mt-8 flex items-start gap-3 rounded-card bg-teal-50 p-5 text-teal-900">
          <LifeBuoy aria-hidden size={22} strokeWidth={1.75} className="mt-0.5 shrink-0 text-teal-600" />
          <p>
            <strong className="font-semibold">{`${site.emergency.lead} ${c.notEmergency}`}</strong>{' '}
            {site.emergency.body}
          </p>
        </div>

        <Tabs
          label={c.tabsLabel}
          className="mt-8"
          tabs={c.forms.map((form) => ({ id: form.type, label: form.tab, panel: <LeadForm form={form} /> }))}
        />

        <div className="mt-12">
          <h2 className="text-2xl font-bold text-teal-900">{d.title}</h2>
          <div className="mt-3">
            <ContactLinks />
          </div>
          {site.address && <p className="mt-2">{`${d.locationLabel}: ${site.address}`}</p>}
          {d.replyTime && <p className="mt-2">{`${d.replyTimeLabel}: ${d.replyTime}`}</p>}
        </div>
      </Section>
    </>
  );
}
