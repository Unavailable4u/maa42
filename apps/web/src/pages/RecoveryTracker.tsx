import { Heart } from 'lucide-react';
import { EarlyAccess, Faq } from '@/components/home/Closing';
import { ProgressRing } from '@/components/home/HeroPhone';
import { BreathingDemo } from '@/components/product/BreathingDemo';
import { Block, Hero } from '@/components/product/blocks';
import { Card } from '@/components/ui/Card';
import { DottedList } from '@/components/ui/DottedList';
import { IconChip } from '@/components/ui/IconChip';
import { sections } from '@/content/home';
import { trackerFaq } from '@/content/faq';
import { site } from '@/content/site';
import { tracker as t } from '@/content/tracker';
import { Seo } from '@/lib/seo';

export default function RecoveryTracker() {
  const { ring, checkIn, pregnancy, mood } = t;
  return (
    <>
      <Seo {...site.seo.pages['/product/recovery-tracker']} />
      <Hero {...t.hero} />

      <Block id="why" title={t.why.title}>
        <div className="max-w-2xl space-y-4 text-lead">
          {t.why.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Block>

      <Block id="ring" title={ring.title}>
        <div className="grid items-center gap-10 md:grid-cols-2">
          <p className="max-w-xl text-lead">{ring.text}</p>
          <figure>
            <div role="img" aria-label={ring.label}>
              <Card tone="ivory" padding="lg" className="mx-auto max-w-sm text-center">
                <div className="relative mx-auto grid size-44 place-items-center">
                  <ProgressRing day={ring.day} total={ring.total} className="absolute inset-0 size-full -rotate-90" />
                  <div>
                    <p className="text-4xl font-extrabold text-teal-900">
                      {ring.dayWord} {ring.day}
                    </p>
                    <p className="text-sm text-ink-600">
                      {ring.ofWord} {ring.total}
                    </p>
                  </div>
                </div>
                <p className="mt-4 inline-block rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-teal-900 ring-1 ring-line">
                  {ring.total - ring.day} {ring.remainingWord}
                </p>
                <p className="mt-4 text-ink-600">
                  <span className="font-semibold text-teal-900">{ring.milestoneLabel}:</span> {ring.milestone}
                </p>
              </Card>
            </div>
            <figcaption className="mt-3 text-center text-sm text-ink-600">{ring.tag}</figcaption>
          </figure>
        </div>
      </Block>

      <Block id="stages" title={t.stages.title}>
        <div className="grid gap-10 md:grid-cols-2">
          <p className="max-w-xl text-lead">{t.stages.text}</p>
          <DottedList items={t.stages.items} />
        </div>
      </Block>

      <Block id="check-in" title={checkIn.title}>
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="max-w-xl space-y-4">
            <p className="text-lead">{checkIn.text}</p>
            <p>{checkIn.pregnancy}</p>
            <p className="font-semibold text-teal-900">{checkIn.limit}</p>
          </div>
          <figure>
            <div role="img" aria-label={checkIn.label}>
              <Card tone="ivory" padding="lg" className="mx-auto max-w-md space-y-6">
                {checkIn.sliders.map((s) => (
                  <div key={s.name}>
                    <div className="flex items-baseline justify-between gap-4">
                      <p className="font-semibold text-teal-900">{s.name}</p>
                      <p className="font-bold text-coral-700">{s.value}</p>
                    </div>
                    <div className="mt-2 h-2 rounded-full bg-ivory-200">
                      <div className="h-2 rounded-full bg-teal-600" style={{ width: `${s.fill}%` }} />
                    </div>
                    <p className="mt-2 text-sm text-ink-600">{s.options.join(' · ')}</p>
                  </div>
                ))}
              </Card>
            </div>
            <figcaption className="mt-3 text-center text-sm text-ink-600">{checkIn.tag}</figcaption>
          </figure>
        </div>
      </Block>

      <Block id="pregnancy" title={pregnancy.title}>
        <p className="mb-8 max-w-2xl text-lead">{pregnancy.text}</p>
        <ul className="grid gap-4 sm:grid-cols-3">
          {pregnancy.trimesters.map((tr) => (
            <Card as="li" key={tr.name} tone="ivory">
              <h3 className="text-xl font-bold text-teal-900">{tr.name}</h3>
              <p className="mt-1 text-ink-600">{tr.weeks}</p>
            </Card>
          ))}
        </ul>
        <h3 className="mt-12 text-xl font-bold text-teal-900">{pregnancy.sizeTitle}</h3>
        <p className="mt-2 text-ink-600">{pregnancy.sizeNote}</p>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {pregnancy.sizes.map((s) => (
            <li key={s.week} className="rounded-2xl bg-white p-4 ring-1 ring-line">
              <span className="block text-sm font-semibold text-coral-700">
                {pregnancy.weekWord} {s.week}
              </span>
              <span className="text-teal-900">{s.size}</span>
            </li>
          ))}
        </ul>
      </Block>

      <Block id="mood" title={mood.title}>
        <div className="grid gap-10 md:grid-cols-2">
          <div className="space-y-6">
            <p className="max-w-xl text-lead">{mood.text}</p>
            <ul className="flex flex-wrap gap-3">
              {mood.moods.map((m) => (
                <li key={m} className="rounded-full bg-white px-4 py-2 font-semibold text-teal-900 ring-1 ring-line">
                  {m}
                </li>
              ))}
            </ul>
          </div>
          <Card tone="white">
            <div className="flex items-start gap-4">
              <IconChip icon={Heart} tone="coral" />
              <div>
                <h3 className="text-xl font-bold text-teal-900">{mood.noteTitle}</h3>
                <p className="mt-2 text-ink-600">{mood.noteText}</p>
              </div>
            </div>
          </Card>
        </div>
      </Block>

      <Block id="breathing" title={t.breathing.title}>
        <p className="mb-8 max-w-2xl text-lead">{t.breathing.text}</p>
        <BreathingDemo content={t.breathing} />
      </Block>

      <Block id="habits" title={t.habits.title}>
        <ul className="grid gap-4 md:grid-cols-3">
          {t.habits.items.map((h) => (
            <Card as="li" key={h.title} tone="ivory">
              <h3 className="text-xl font-bold text-teal-900">{h.title}</h3>
              <p className="mt-2 text-ink-600">{h.text}</p>
              {h.examples && (
                <ul className="mt-4 space-y-3">
                  {h.examples.map((e) => (
                    <li key={e} className="border-l-4 border-coral-500 pl-4 text-ink-900">
                      “{e}”
                    </li>
                  ))}
                </ul>
              )}
            </Card>
          ))}
        </ul>
      </Block>

      <Faq {...sections.faq} items={trackerFaq} />
      <EarlyAccess {...sections.cta} />
    </>
  );
}
