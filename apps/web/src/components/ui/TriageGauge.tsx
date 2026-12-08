import { CircleCheck, OctagonAlert, TriangleAlert, type LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { useContent } from '@/lib/i18n';
import { cx } from './cx';

export type TriageLevel = 'low' | 'mid' | 'high';

const levels: TriageLevel[] = ['low', 'mid', 'high'];

// Each level is identified by ICON SHAPE + TEXT LABEL + colour — never colour alone (AGENTS.md accessibility rule).
const meta: Record<TriageLevel, { icon: LucideIcon; active: string; bar: string; iconColor: string }> = {
  low: {
    icon: CircleCheck,
    active: 'bg-triage-low text-triage-low-text ring-triage-low-accent',
    bar: 'bg-triage-low-accent',
    iconColor: 'text-triage-low-accent',
  },
  mid: {
    icon: TriangleAlert,
    active: 'bg-triage-mid text-triage-mid-text ring-triage-mid-accent',
    bar: 'bg-triage-mid-accent',
    iconColor: 'text-triage-mid-accent',
  },
  high: {
    icon: OctagonAlert,
    active: 'bg-triage-high text-triage-high-text ring-triage-high-accent',
    bar: 'bg-triage-high-accent',
    iconColor: 'text-triage-high-accent',
  },
};

type Props = {
  /** The level being shown. */
  level: TriageLevel;
  /** Visible label for each level. Wording is medical content → comes from `content/` and needs CLINICIAN_REVIEW. */
  labels: Record<TriageLevel, string>;
  /** Optional sentence under the gauge, per level. */
  descriptions?: Partial<Record<TriageLevel, string>>;
  /** Accessible name of the whole gauge. */
  label: string;
  /** Screen-reader text appended to the active level. Default: the current language's. */
  currentLabel?: string;
  /** Always-present statement wherever triage appears (docs/04 §2b), e.g. the emergency line. */
  footnote?: ReactNode;
  className?: string;
};

/** Three-level triage gauge (the template's "approval gauge" analogue): icon + text + colour for every level. */
export function TriageGauge({ level, labels, descriptions, label, currentLabel, footnote, className }: Props) {
  const { ui } = useContent();
  return (
    <div role="group" aria-label={label} className={className}>
      <ol className="m-0 grid list-none grid-cols-3 gap-2 p-0">
        {levels.map((l) => {
          const m = meta[l];
          const Icon = m.icon;
          const active = l === level;
          return (
            <li key={l} aria-current={active ? 'true' : undefined} className="flex flex-col gap-2">
              <span aria-hidden className={cx('h-2 rounded-full', m.bar, !active && 'opacity-30')} />
              <span
                className={cx(
                  'flex flex-1 flex-col items-center gap-1.5 rounded-2xl px-2 py-3 text-center text-sm font-semibold',
                  active ? cx('ring-2', m.active) : 'bg-ivory-100 text-ink-600',
                )}
              >
                <Icon size={22} strokeWidth={1.75} aria-hidden className={active ? m.iconColor : undefined} />
                {labels[l]}
                {active && <span className="sr-only">{currentLabel ?? ui.currentLevel}</span>}
              </span>
            </li>
          );
        })}
      </ol>
      {descriptions?.[level] && <p className="mt-4 text-ink-600">{descriptions[level]}</p>}
      {footnote && <p className="mt-4 text-sm text-ink-600">{footnote}</p>}
    </div>
  );
}
