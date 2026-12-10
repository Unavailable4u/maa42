import type { ReactNode } from 'react';
import {
  AlertCircle,
  Bell,
  BookOpen,
  Bot,
  Cpu,
  House,
  MessageCircle,
  TrendingUp,
  User,
  Users,
  type LucideIcon,
} from 'lucide-react';
import logoMark from '../../../../../brand/logo-mark.svg';
import { config } from '@/content/config';
import { cx } from './cx';

/** A screen of the app that has its own title. (`resources` is a panel in the app, so it is a tab but not a screen.) */
export type AppScreenId = keyof typeof config.appTitles;
type AppTabId = (typeof config.appNav)[number]['id'];

// Same icons as the app's BottomNav.tsx. MaterniBot uses Cpu (the physical device), Sophia uses Bot (the AI companion).
const tabIcons: Record<AppTabId, LucideIcon> = {
  home: House,
  sophia: Bot,
  tracker: TrendingUp,
  bot: Cpu,
  resources: BookOpen,
  messages: MessageCircle,
  circle: Users,
};

/** True when `id` is one of the app's screens. Lets content ids (strings) pick a screen without a type cast. */
export function isAppScreen(id: string): id is AppScreenId {
  return id in config.appTitles;
}

/** The app's top bar: logo tile, screen title + stage, notifications, SOS and profile. Decorative (hidden from screen readers). */
function AppHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div
      aria-hidden
      className="flex items-center justify-between gap-2 border-b border-ivory-200 bg-ivory-50 px-2.5 py-2"
    >
      <div className="flex min-w-0 items-center gap-2">
        <span className="grid size-7 shrink-0 place-items-center rounded-xl border border-ivory-200 bg-white p-1">
          <img src={logoMark} alt="" className="size-full" />
        </span>
        <span className="min-w-0 leading-tight">
          <span className="block truncate text-[9px] font-semibold text-ink-600">{title}</span>
          <span className="block text-[10px] font-bold text-teal-900">{subtitle}</span>
        </span>
      </div>
      <div className="flex shrink-0 items-center gap-1">
        <span className="grid size-5 place-items-center rounded-full bg-ivory-200 text-ink-900">
          <Bell size={11} strokeWidth={1.75} />
        </span>
        <span className="flex items-center gap-0.5 rounded-full bg-triage-high px-1.5 py-0.5 text-[9px] font-bold text-triage-high-text">
          <AlertCircle size={11} strokeWidth={1.75} className="text-triage-high-accent" />
          SOS
        </span>
        <span className="grid size-5 place-items-center rounded-full bg-teal-900 text-white">
          <User size={11} strokeWidth={1.75} />
        </span>
      </div>
    </div>
  );
}

/**
 * The app's bottom navigation: seven tabs, the active one in a teal pill (bg teal-800 / text teal-300 = the app's
 * primary-container / on-primary-container). Labels appear once the phone is wide enough to hold them (container query);
 * narrower phones keep the icons, like the app does on very small screens.
 */
function AppTabBar({ active }: { active: AppTabId }) {
  return (
    <div aria-hidden className="flex items-start justify-around border-t border-ivory-200 bg-ivory-50 px-2.5 py-1.5">
      {config.appNav.map((tab) => {
        const Icon = tabIcons[tab.id];
        const isActive = tab.id === active;
        return (
          <span
            key={tab.id}
            className={cx(
              'flex min-w-0 flex-1 flex-col items-center gap-0.5 rounded-xl px-px py-1',
              isActive ? 'bg-teal-800 font-bold text-teal-300' : 'text-ink-600',
            )}
          >
            <Icon size={16} strokeWidth={1.75} />
            <span className="hidden max-w-full text-center text-[6.5px] font-medium leading-none tracking-tighter @[16rem]:block">
              {tab.label}
            </span>
          </span>
        );
      })}
    </div>
  );
}

type Props = {
  /** Which screen this is: sets the header title and the highlighted tab. */
  tab: AppScreenId;
  /** Header sub-title. Defaults to the example mother's stage (config.appExampleSubtitle). */
  subtitle?: string;
  children: ReactNode;
  className?: string;
};

/**
 * A screen of the real MedSophia app (header + content + tab bar) to place inside <PhoneFrame>. Layout, tabs, icons and
 * colours follow the app repo; the content is an illustration. The body is clipped, like a screen that scrolls on.
 */
export function AppScreen({ tab, subtitle = config.appExampleSubtitle, children, className }: Props) {
  return (
    <div className="@container flex h-full flex-col bg-ivory-50 text-ink-900">
      <AppHeader title={config.appTitles[tab]} subtitle={subtitle} />
      <div className={cx('min-h-0 flex-1 overflow-hidden px-3 pt-3', className)}>{children}</div>
      <AppTabBar active={tab} />
    </div>
  );
}
