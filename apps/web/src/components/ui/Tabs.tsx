import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { cx } from './cx';

export type TabItem = { id: string; label: string; icon?: LucideIcon; panel: ReactNode };

type Props = {
  tabs: TabItem[];
  /** Accessible name of the tab list, e.g. "Product features". */
  label: string;
  /** Uncontrolled: initially selected tab (default: first). */
  defaultTabId?: string;
  /** Controlled: selected tab id + change handler. */
  value?: string;
  onValueChange?: (id: string) => void;
  tone?: 'light' | 'dark';
  className?: string;
  panelClassName?: string;
};

// Active = outlined in the accent. On light surfaces the outline is coral-700 (6.1:1); coral-500 would be 2.8:1.
const toneClasses = {
  light: {
    base: 'text-ink-600 hover:bg-ivory-200 hover:text-teal-900',
    active: 'border-coral-700 bg-white text-teal-900',
  },
  dark: {
    base: 'text-teal-200 hover:bg-teal-900 hover:text-white',
    active: 'border-coral-400 bg-teal-900 text-white',
  },
} as const;

/**
 * Pill tabs following the WAI-ARIA tablist pattern: roving tabindex, ←/→ (wraps), Home/End, selection follows focus.
 * ALL panels stay in the DOM (inactive ones are `hidden`) so prerendered HTML keeps the content (PATCH-13).
 */
export function Tabs({
  tabs,
  label,
  defaultTabId,
  value,
  onValueChange,
  tone = 'light',
  className,
  panelClassName,
}: Props) {
  const base = useId();
  const [inner, setInner] = useState(defaultTabId ?? tabs[0]?.id);
  const selected = value ?? inner;
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const t = toneClasses[tone];

  const select = (id: string) => {
    if (value === undefined) setInner(id);
    onValueChange?.(id);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = tabs.length - 1;
    const next =
      e.key === 'ArrowRight'
        ? index === last
          ? 0
          : index + 1
        : e.key === 'ArrowLeft'
          ? index === 0
            ? last
            : index - 1
          : e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? last
              : null;
    if (next === null) return;
    e.preventDefault();
    refs.current[next]?.focus();
    select(tabs[next].id);
  };

  return (
    <div className={className}>
      <div
        role="tablist"
        aria-label={label}
        className="-mx-6 flex snap-x gap-2 overflow-x-auto px-6 py-2 [scrollbar-width:none] md:mx-0 md:flex-wrap md:justify-center md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {tabs.map((tab, i) => {
          const active = tab.id === selected;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${base}-tab-${tab.id}`}
              aria-selected={active}
              aria-controls={`${base}-panel-${tab.id}`}
              tabIndex={active ? 0 : -1}
              onClick={() => select(tab.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={cx(
                'inline-flex min-h-11 shrink-0 snap-start items-center gap-2 rounded-full border-2 px-5 font-semibold transition-colors',
                active ? t.active : cx('border-transparent', t.base),
              )}
            >
              {Icon && <Icon size={18} strokeWidth={1.75} aria-hidden />}
              {tab.label}
            </button>
          );
        })}
      </div>
      {tabs.map((tab) => {
        const active = tab.id === selected;
        return (
          // tabIndex=0 on the panel is part of the ARIA tabs pattern (panels without focusable content stay reachable).
          <div
            key={tab.id}
            role="tabpanel"
            id={`${base}-panel-${tab.id}`}
            aria-labelledby={`${base}-tab-${tab.id}`}
            tabIndex={0}
            hidden={!active}
            className={cx('mt-6', active && 'animate-fade-in', panelClassName)}
          >
            {tab.panel}
          </div>
        );
      })}
    </div>
  );
}
