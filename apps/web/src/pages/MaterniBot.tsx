import {
  Bell,
  ClipboardList,
  Cpu,
  Droplets,
  HeartPulse,
  Languages,
  Plus,
  RefreshCw,
  Thermometer,
  Trash2,
  Wifi,
  Wind,
} from 'lucide-react';
import { EarlyAccess, Faq } from '@/components/home/Closing';
import { Block, Hero } from '@/components/product/blocks';
import { AppScreen } from '@/components/ui/AppChrome';
import { Card } from '@/components/ui/Card';
import { IconChip } from '@/components/ui/IconChip';
import { PhoneFrame } from '@/components/ui/PhoneFrame';
import { useContent } from '@/lib/i18n';
import { Seo } from '@/lib/seo';

// Icons are presentation, not copy. They line up with `m.what.items` and `m.preview.tiles` by position.
const whatIcons = [HeartPulse, Bell, ClipboardList, Languages];
const tileIcons = [HeartPulse, Droplets, Thermometer, Wind];

export default function MaterniBot() {
  const { site, sections, maternibotFaq, maternibot: m } = useContent();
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
          <PhoneFrame label={preview.label} className="w-72">
            <AppScreen tab="bot" className="space-y-3 text-xs">
              {/* connection banner (app: teal-800 panel, Cpu tile, Wi-Fi icon, refresh button) */}
              <div className="flex items-center justify-between gap-2 rounded-2xl border border-teal-900/20 bg-teal-800 p-3 text-teal-300">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-teal-300/15">
                    <Cpu size={18} strokeWidth={1.75} aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <p className="flex items-center gap-1 text-sm font-bold">
                      {preview.name}
                      <Wifi size={12} strokeWidth={1.75} aria-hidden />
                    </p>
                    {/* teal-200 (6.0:1 on teal-800), not teal-300 at opacity-80, which blends down to 3.5:1 (WCAG 1.4.3) */}
                    <p className="text-teal-200">{preview.status}</p>
                  </div>
                </div>
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-ivory-50/60 text-teal-900">
                  <RefreshCw size={12} strokeWidth={1.75} aria-hidden />
                </span>
              </div>

              {/* profile sync card (app: "Pregnancy Profile Sync", two columns, language select, Sync to Bot) */}
              <div className="rounded-2xl border border-ivory-200 bg-ivory-100 p-3">
                <p className="mb-2 flex items-center gap-1.5 font-bold">
                  <Languages size={14} strokeWidth={1.75} aria-hidden className="text-teal-900" />
                  {preview.sync.title}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-xl border border-ivory-200 bg-ivory-50 p-2">
                    <p className="text-[9px] font-semibold uppercase tracking-wide text-ink-600">{preview.sync.onApp}</p>
                    <p className="text-sm font-bold">{preview.sync.appValue}</p>
                    <p className="text-[10px] text-ink-600">{preview.sync.noDueDate}</p>
                  </div>
                  <div className="rounded-xl border border-ivory-200 bg-ivory-50 p-2">
                    <p className="text-[9px] font-semibold uppercase tracking-wide text-ink-600">{preview.sync.onBot}</p>
                    <p className="text-[10px] text-ink-600">{preview.sync.notSet}</p>
                  </div>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <span className="flex-1 rounded-full border border-ivory-200 bg-ivory-50 px-3 py-1.5 text-[10px] font-medium">
                    {preview.sync.language}
                  </span>
                  <span className="flex shrink-0 items-center gap-1 rounded-full bg-teal-900 px-3 py-1.5 text-[10px] font-semibold text-white">
                    <RefreshCw size={10} strokeWidth={1.75} aria-hidden />
                    {preview.sync.button}
                  </span>
                </div>
              </div>

              {/* live readings: values stay "—", the app's own empty state */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <p className="font-bold text-teal-900">{preview.readingsTitle}</p>
                  <p className="text-[10px] text-ink-600">{preview.lastReading}</p>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {preview.tiles.map((tile, i) => {
                    const Icon = tileIcons[i];
                    return (
                      <div
                        key={tile}
                        className="grid justify-items-center gap-1 rounded-2xl border border-ivory-200 bg-ivory-100 p-2"
                      >
                        <span className="grid size-7 place-items-center rounded-full bg-coral-400/40 text-coral-700">
                          <Icon size={14} strokeWidth={1.75} aria-hidden />
                        </span>
                        <p className="text-sm font-bold">{preview.empty}</p>
                        <p className="text-[10px] font-medium text-ink-600">{tile}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* reminders (app: bell tile, name, category, remove) */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <p className="flex items-center gap-1.5 font-bold text-teal-900">
                    <Bell size={12} strokeWidth={1.75} aria-hidden />
                    {preview.remindersTitle}
                  </p>
                  <p className="flex items-center gap-0.5 font-semibold text-teal-900">
                    <Plus size={12} strokeWidth={1.75} aria-hidden />
                    {preview.add}
                  </p>
                </div>
                <div className="flex items-center gap-2 rounded-2xl border border-ivory-200 bg-ivory-100 p-2">
                  <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-teal-800 text-teal-300">
                    <Bell size={14} strokeWidth={1.75} aria-hidden />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">{preview.reminder.text}</p>
                    <p className="truncate text-[10px] text-ink-600">{preview.reminder.kind}</p>
                  </div>
                  <Trash2 size={14} strokeWidth={1.75} aria-hidden className="shrink-0 text-ink-600" />
                </div>
              </div>
            </AppScreen>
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
