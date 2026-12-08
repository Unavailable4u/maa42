import { motion, useReducedMotion } from 'motion/react';
import { CalendarDays, Check, CircleCheck, House, MessageCircle, Sparkles, Users } from 'lucide-react';
import { PhoneFrame } from '@/components/ui/PhoneFrame';
import type { HeroPhoneContent } from '@/content/en/home';
import { useI18n } from '@/lib/i18n';

/**
 * 42-day progress ring. The number and text carry the meaning; the arc is a graphic (it "draws" on load).
 * Exported for reuse (the tracker page passes a larger `className`, keeping `-rotate-90` so the arc starts at the top).
 */
export function ProgressRing({
  day,
  total,
  className = 'size-14 shrink-0 -rotate-90',
}: {
  day: number;
  total: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <svg aria-hidden focusable="false" viewBox="0 0 64 64" className={className}>
      <circle cx={32} cy={32} r={26} fill="none" strokeWidth={7} className="stroke-ivory-200" />
      <motion.circle
        cx={32}
        cy={32}
        r={26}
        fill="none"
        strokeWidth={7}
        strokeLinecap="round"
        className="stroke-coral-500"
        initial={reduce ? false : { pathLength: 0 }}
        animate={{ pathLength: day / total }}
        transition={{ duration: 1.1, delay: 0.6, ease: 'easeOut' }}
      />
    </svg>
  );
}

/**
 * The hero's right-hand visual: a React-built phone mock (Sophia exchange + triage chip + 42-day ring) on a coral
 * rounded card with soft geometric shapes. It is illustrative, so it is exposed as ONE image with a description and
 * visibly tagged "Example screen". Real photography can replace it later (docs/02 §3).
 */
export function HeroPhone({ content }: { content: HeroPhoneContent }) {
  const { ring } = content;
  const { num } = useI18n();
  return (
    <div className="relative mx-auto flex h-full w-full max-w-md items-center justify-center overflow-hidden rounded-panel bg-coral-400 px-2 pb-10 pt-16 sm:px-6 lg:max-w-none">
      {/* decorative shapes */}
      <div aria-hidden className="absolute -right-16 -top-16 size-64 rounded-full bg-coral-300/60" />
      <div
        aria-hidden
        className="absolute -left-12 bottom-24 size-44 rotate-12 rounded-card border-2 border-coral-300"
      />
      <div aria-hidden className="absolute right-6 top-24 size-10 rounded-full border-2 border-coral-300" />

      <span className="absolute left-5 top-5 rounded-full bg-teal-950 px-3 py-1.5 text-xs font-semibold text-teal-200">
        {content.exampleTag}
      </span>

      <PhoneFrame label={content.label} className="relative sm:w-[18rem] xl:w-[20rem]">
        <div className="flex h-full flex-col gap-3 px-3 text-xs leading-snug">
          <div className="flex items-center gap-2">
            <span className="grid size-8 place-items-center rounded-full bg-teal-900 text-white">
              <Sparkles size={16} strokeWidth={1.75} aria-hidden />
            </span>
            <div>
              <p className="text-sm font-bold leading-tight text-teal-900">{content.assistant.name}</p>
              <p className="leading-tight text-ink-600">{content.assistant.role}</p>
            </div>
          </div>

          <p className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-teal-900 px-3 py-2 text-white">
            {content.userMessage}
          </p>

          <div className="max-w-[94%] rounded-2xl rounded-bl-md bg-white px-3 py-2 text-ink-900 ring-1 ring-line">
            <p>{content.reply.intro}</p>
            <ul className="my-2 list-none space-y-1 p-0">
              {content.reply.steps.map((step) => (
                <li key={step} className="flex items-start gap-1.5">
                  <Check size={14} strokeWidth={2} aria-hidden className="mt-px shrink-0 text-teal-600" />
                  {step}
                </li>
              ))}
            </ul>
            <p>{content.reply.closing}</p>
          </div>

          {/* triage level: icon + text + colour, never colour alone */}
          <p className="inline-flex w-fit items-center gap-1.5 rounded-full bg-triage-low px-3 py-1.5 font-semibold text-triage-low-text">
            <CircleCheck size={16} strokeWidth={1.75} aria-hidden className="text-triage-low-accent" />
            {content.triageLabel}
          </p>

          <div className="flex items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-line">
            <ProgressRing day={ring.day} total={ring.total} />
            <div>
              <p className="font-semibold text-teal-900">{ring.title}</p>
              <p className="text-ink-600">{ring.progress(num(ring.day), num(ring.total))}</p>
            </div>
          </div>

          {/* app tab bar (icons only — the whole mock is one illustrative image) */}
          <div
            aria-hidden
            className="-mx-3 mt-auto flex items-center justify-around border-t border-line bg-white py-3 text-ink-600"
          >
            <House size={20} strokeWidth={1.75} />
            <MessageCircle size={20} strokeWidth={1.75} className="text-teal-600" />
            <CalendarDays size={20} strokeWidth={1.75} />
            <Users size={20} strokeWidth={1.75} />
          </div>
        </div>
      </PhoneFrame>
    </div>
  );
}
