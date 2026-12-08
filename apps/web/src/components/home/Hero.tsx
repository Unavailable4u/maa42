import { CalendarHeart, MapPin, ShieldCheck, Sparkle } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { DottedList } from '@/components/ui/DottedList';
import { PillButton } from '@/components/ui/PillButton';
import { Reveal } from '@/components/ui/Reveal';
import { StatChip } from '@/components/ui/StatChip';
import type { HeroContent } from '@/content/home';
import { HeroMotif } from './HeroMotif';
import { HeroPhone } from './HeroPhone';

/**
 * Home hero (PATCH-04): dark teal panel, inset from the viewport sides, large rounded bottom. The fixed header is
 * transparent on top of it (site.header.darkHeroPaths). DOM order = mobile order (docs/02 §4):
 * headline → CTA → phone card → bullets → chips; on desktop the grid puts the phone card on the right.
 */
export function Hero({ content }: { content: HeroContent }) {
  const { title, ctas, chips } = content;
  return (
    <div className="px-2 pb-2 sm:px-3 sm:pb-3 lg:px-4 lg:pb-4">
      <section
        aria-labelledby="hero-title"
        className="relative isolate overflow-hidden rounded-b-3xl bg-teal-950 text-white lg:rounded-b-hero"
      >
        <HeroMotif />

        <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-x-12 gap-y-10 px-6 pb-10 pt-28 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:pb-14 lg:pt-36">
          <div className="lg:col-start-1 lg:row-start-1">
            <Reveal>
              <Badge tone="dark">{content.badge}</Badge>
              <h1 id="hero-title" className="mt-6 text-display font-light tracking-tight">
                {title.before} <b className="font-extrabold">{title.accent}</b>
                <Sparkle
                  aria-hidden
                  fill="currentColor"
                  className="ml-1 inline-block size-6 -translate-y-4 text-coral-400"
                />{' '}
                {title.after}
              </h1>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="mt-6 max-w-xl text-lead text-teal-200">{content.sub}</p>

              <div className="mt-8 flex flex-wrap gap-3">
                <PillButton to={ctas.primary.to} external variant="coral" className="w-full justify-between sm:w-auto">
                  {ctas.primary.label}
                </PillButton>
                <PillButton
                  to={ctas.secondary.to}
                  variant="ghost-light"
                  arrow={false}
                  className="w-full justify-center sm:w-auto"
                >
                  {ctas.secondary.label}
                </PillButton>
              </div>

              <p className="mt-6 flex max-w-xl items-start gap-2 text-teal-200">
                <ShieldCheck size={20} strokeWidth={1.75} aria-hidden className="mt-0.5 shrink-0 text-coral-400" />
                {content.trustLine}
              </p>
              <p className="mt-2 max-w-xl pl-7 text-sm text-teal-200">{content.emergencyLine}</p>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <HeroPhone content={content.phone} />
          </Reveal>

          <Reveal delay={0.2} className="lg:col-start-1 lg:row-start-2 lg:self-end">
            <DottedList tone="dark" items={content.bullets} />
          </Reveal>

          <Reveal delay={0.25} className="flex flex-wrap items-center justify-between gap-4 lg:col-span-2">
            <StatChip
              tone="dark"
              icon={MapPin}
              value={chips.left.value}
              label={chips.left.label}
              className="ring-1 ring-teal-800"
            />
            <StatChip tone="dark" icon={CalendarHeart} value={chips.right.value} className="ring-1 ring-teal-800" />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
