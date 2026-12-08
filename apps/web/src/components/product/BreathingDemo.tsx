import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { Pause, Play } from 'lucide-react';
import { PillButton } from '@/components/ui/PillButton';
import type { BreathingContent } from '@/content/en/tracker';
import { useI18n } from '@/lib/i18n';

/**
 * A small working version of the app's guided breathing (BreathingVisualizer.tsx): in 4 s, hold 4 s, out 4 s, rest 2 s.
 * Nothing starts on its own. The phase is also written out as text (never motion alone), and under
 * `prefers-reduced-motion` the circle stays still while the text keeps changing. Timers are cleared on pause and unmount.
 */
export function BreathingDemo({ content }: { content: BreathingContent }) {
  const reduce = useReducedMotion();
  const { num } = useI18n();
  const [running, setRunning] = useState(false);
  const [index, setIndex] = useState(0);
  const [cycles, setCycles] = useState(0);
  const phase = content.phases[index];
  const count = content.phases.length;

  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => {
      const next = (index + 1) % count;
      setIndex(next);
      if (next === 0) setCycles((c) => c + 1);
    }, phase.seconds * 1000);
    return () => window.clearTimeout(id);
  }, [running, index, count, phase.seconds]);

  const toggle = () => {
    if (running) {
      setRunning(false);
      setIndex(0);
    } else {
      setRunning(true);
    }
  };

  const moving = running && !reduce;

  return (
    <div className="grid items-center gap-8 md:grid-cols-2">
      <div className="mx-auto grid size-64 place-items-center" aria-hidden>
        <div className="col-start-1 row-start-1 size-52 rounded-full border-2 border-dashed border-teal-600/40" />
        <div
          className="col-start-1 row-start-1 grid size-32 place-items-center rounded-full bg-teal-900 text-center text-white ease-in-out motion-safe:transition-transform"
          style={{
            transform: `scale(${moving ? phase.scale : 1})`,
            transitionDuration: moving ? `${phase.seconds}s` : '0s',
          }}
        >
          <div>
            <p className="font-bold">{running ? phase.name : content.ready}</p>
            {running && (
              <p className="text-sm text-teal-200">
                {num(phase.seconds)} {content.seconds}
              </p>
            )}
          </div>
        </div>
      </div>

      <div>
        {/* The live region announces each phase to screen readers once the person has pressed start. */}
        <p role="status" className="min-h-14 text-lead font-semibold text-teal-900">
          {running ? phase.instruction : content.idle}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <PillButton arrow={false} variant="teal" onClick={toggle}>
            {running ? (
              <Pause size={18} strokeWidth={1.75} aria-hidden />
            ) : (
              <Play size={18} strokeWidth={1.75} aria-hidden />
            )}
            {running ? content.pause : content.start}
          </PillButton>
          <p className="text-ink-600">
            {content.cycles}: <span className="font-bold text-teal-900">{num(cycles)}</span>
          </p>
        </div>
        <p className="mt-6 text-ink-600">{content.safety}</p>
      </div>
    </div>
  );
}
