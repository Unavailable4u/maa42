import type { CSSProperties } from 'react';
import { Bot, ShieldCheck } from 'lucide-react';
import { AppScreen } from '@/components/ui/AppChrome';
import { PhoneFrame } from '@/components/ui/PhoneFrame';
import type { HeroPhoneContent } from '@/content/en/home';

/**
 * 42-day progress ring. The number and text carry the meaning; the arc is a graphic (a CSS animation "draws" it on load,
 * styles/index.css: .draw-ring).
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
  return (
    <svg aria-hidden focusable="false" viewBox="0 0 64 64" className={className}>
      <circle cx={32} cy={32} r={26} fill="none" strokeWidth={7} className="stroke-ivory-200" />
      <circle
        cx={32}
        cy={32}
        r={26}
        fill="none"
        strokeWidth={7}
        strokeLinecap="round"
        pathLength={1}
        className="draw-ring stroke-coral-500"
        style={{ '--ring-fill': day / total } as CSSProperties}
      />
    </svg>
  );
}

/**
 * The hero's right-hand visual: a React-built phone mock of the app's Sophia screen (header, Sophia card, chat bubble
 * with its triage pill and numbered steps, tab bar; see components/ui/AppChrome.tsx and the app's SophiaScreen.tsx) on a
 * coral rounded card with soft geometric shapes. It is illustrative, so it is exposed as ONE image with a description
 * and visibly tagged "Example screen". Real photography can replace it later (docs/02 §3).
 * The app's own "Online 24/7" chip and "Verified by Care Team" line are left out on purpose (docs/04 claims rules).
 */
export function HeroPhone({ content }: { content: HeroPhoneContent }) {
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
        <AppScreen tab="sophia" className="flex flex-col gap-3 text-xs leading-snug">
          {/* Sophia card (the app's "support care card": teal-800 panel, bot tile) */}
          <div className="flex items-center gap-2 rounded-2xl bg-teal-800 p-3 text-teal-300">
            <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-white/15 text-white">
              <Bot size={16} strokeWidth={1.75} aria-hidden />
            </span>
            <div>
              <p className="text-sm font-bold leading-tight text-white">{content.assistant.name}</p>
              <p className="leading-tight">{content.assistant.role}</p>
            </div>
          </div>

          {/* user bubble: teal-900, square top-right corner, like the app */}
          <p className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-teal-900 px-3 py-2 text-white">
            {content.userMessage}
          </p>

          {/* Sophia bubble: avatar, ivory bubble with a square top-left corner, triage pill, numbered steps */}
          <div className="flex max-w-[96%] items-start gap-2">
            <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-teal-800 text-teal-300">
              <Bot size={12} strokeWidth={1.75} aria-hidden />
            </span>
            <div className="min-w-0 rounded-2xl rounded-tl-sm border border-ivory-200 bg-ivory-100 p-3 text-ink-900">
              <p>
                {content.reply.intro} {content.reply.closing}
              </p>

              {/* triage level: icon + text + colour, never colour alone */}
              <p className="mt-2 flex items-center gap-2 rounded-xl border border-ivory-200 bg-white p-2 font-bold text-teal-900">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-teal-200 text-teal-900">
                  <ShieldCheck size={14} strokeWidth={1.75} aria-hidden />
                </span>
                {content.triageLabel}
              </p>

              <ol className="mt-2 list-none space-y-1.5 rounded-xl border border-ivory-200 bg-white p-2 pl-2">
                {content.reply.steps.map((step, i) => (
                  <li key={step} className="flex items-start gap-2">
                    <span className="grid size-4 shrink-0 place-items-center rounded-full bg-teal-800 text-[9px] font-bold text-teal-300">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </AppScreen>
      </PhoneFrame>
    </div>
  );
}
