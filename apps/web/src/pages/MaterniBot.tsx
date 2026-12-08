import { Bell, ClipboardList, Cpu, Droplets, HeartPulse, Languages, Thermometer, Wind } from 'lucide-react';
import { EarlyAccess, Faq } from '@/components/home/Closing';
import { Block, Hero } from '@/components/product/blocks';
import { Card } from '@/components/ui/Card';
import { IconChip } from '@/components/ui/IconChip';
import { PhoneFrame } from '@/components/ui/PhoneFrame';
import { maternibotFaq } from '@/content/faq';
import { sections } from '@/content/home';
import { maternibot as m } from '@/content/maternibot';
import { site } from '@/content/site';
import { Seo } from '@/lib/seo';

// Icons are presentation, not copy. They line up with `m.what.items` and `m.preview.tiles` by position.
const whatIcons = [HeartPulse, Bell, ClipboardList, Languages];
const tileIcons = [HeartPulse, Droplets, Thermometer, Wind];

export default function MaterniBot() {
  const { preview } = m;
  return (
    <>
      <Seo {...site.seo.pages['/product/maternibot']} />
      <Hero {...m.hero} />

      <Block id="what" title={m.what.title}>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {m.what.items.map((item, i) => (
            <Card as="li" key={item.title} tone="ivory">
              <IconChip icon={whatIcons[i]} tone="white" size="lg" />
              <h3 className="mt-4 text-xl font-bold text-teal-900">{item.title}</h3>
              <p className="mt-2 text-ink-600">{item.text}</p>
            </Card>
          ))}
        </ul>
      </Block>

      <Block id="sync" title={m.sync.title}>
        <p className="max-w-2xl text-lead">{m.sync.text}</p>
      </Block>

      <Block id="preview" title={preview.title}>
        <figure>
          <PhoneFrame label={preview.label} className="w-64">
            <div className="space-y-3 px-3 text-xs">
              <div className="rounded-2xl bg-teal-50 p-3">
                <p className="flex items-center gap-1.5 text-sm font-bold text-teal-900">
                  <Cpu size={16} strokeWidth={1.75} aria-hidden />
                  {preview.name}
                </p>
                <p className="mt-1 text-ink-600">{preview.status}</p>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {preview.tiles.map((tile, i) => {
                  const Icon = tileIcons[i];
                  return (
                    <div
                      key={tile}
                      className="grid justify-items-center gap-1 rounded-2xl bg-white p-3 ring-1 ring-line"
                    >
                      <Icon size={18} strokeWidth={1.75} aria-hidden className="text-teal-600" />
                      <p className="text-sm font-bold text-teal-900">{preview.empty}</p>
                      <p className="text-ink-600">{tile}</p>
                    </div>
                  );
                })}
              </div>
              <p className="font-bold text-teal-900">{preview.remindersTitle}</p>
              <div className="rounded-2xl bg-white p-3 ring-1 ring-line">
                <p className="font-semibold text-teal-900">{preview.reminder.text}</p>
                <p className="text-ink-600">{preview.reminder.kind}</p>
              </div>
            </div>
          </PhoneFrame>
          <figcaption className="mt-3 text-center text-sm text-ink-600">{preview.tag}</figcaption>
        </figure>
        <p className="mx-auto mt-4 max-w-xl text-center text-ink-600">{preview.caption}</p>
      </Block>

      <Block id="reliability" title={m.reliability.title}>
        <p className="max-w-2xl text-lead">{m.reliability.text}</p>
      </Block>

      <Block id="readings" title={m.readings.title}>
        <div className="max-w-2xl space-y-4 text-lead">
          <p>{m.readings.text}</p>
          <p className="font-semibold text-teal-900">{site.emergency.body}</p>
        </div>
      </Block>

      <Faq {...sections.faq} items={maternibotFaq} />
      <EarlyAccess {...m.cta} />
    </>
  );
}
