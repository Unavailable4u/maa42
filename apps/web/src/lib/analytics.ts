// Cookieless, privacy-first analytics (PATCH-13). Plausible or Umami, chosen at build time, and OFF unless configured:
//
//   VITE_ANALYTICS_PROVIDER   plausible | umami          (unset = no analytics, nothing is loaded)
//   VITE_ANALYTICS_SITE       Plausible: the site's domain ("maa42.com") · Umami: the website ID
//   VITE_ANALYTICS_HOST       address of the analytics server (Plausible default: https://plausible.io; Umami: required)
//
// What is sent: page views, and the events in `AnalyticsEvent` with at most a few fixed labels (docs/01-blueprint.md §4.3).
// Never put health data, form values or anything a visitor typed in an event, a URL or a property (AGENTS.md).
// It runs only in production builds, and not for visitors whose browser says "Do Not Track" or "Global Privacy Control".
import { useEffect } from 'react';
import { config } from '@/content/config';

export type AnalyticsEvent =
  | 'cta_open_app'
  | 'cta_join_waitlist'
  | 'form_waitlist_submit'
  | 'form_contact_submit'
  | 'form_partner_submit'
  | 'pwa_install_guide_view' // there is no install guide yet (phase 2): the page calls `track('pwa_install_guide_view')`
  | 'faq_expand'
  | 'lang_switch'
  | 'scroll_depth'
  | 'web_vitals';

/** Short fixed labels and numbers only. */
type Props = Record<string, string | number>;

type Provider = 'plausible' | 'umami';

declare global {
  interface Window {
    plausible?: ((name: string, options?: { props?: Props }) => void) & { q?: unknown[][] };
    umami?: { track: (name: string, data?: Props) => void };
  }
}

const provider = import.meta.env.VITE_ANALYTICS_PROVIDER as string | undefined;
const siteId = (import.meta.env.VITE_ANALYTICS_SITE as string | undefined)?.trim();
const host = (
  (import.meta.env.VITE_ANALYTICS_HOST as string | undefined)?.trim() ||
  (provider === 'plausible' ? 'https://plausible.io' : '')
).replace(/\/+$/, '');

const configured = (provider === 'plausible' || provider === 'umami') && Boolean(siteId) && /^https?:\/\//.test(host);

let active = false;
const waiting: Array<[AnalyticsEvent, Props | undefined]> = [];

function visitorOptedOut(): boolean {
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean; msDoNotTrack?: string };
  return nav.doNotTrack === '1' || nav.msDoNotTrack === '1' || nav.globalPrivacyControl === true;
}

/** Count one event. Does nothing when analytics is off. Never throws. */
export function track(name: AnalyticsEvent, props?: Props): void {
  if (!active) return;
  try {
    if (provider === 'plausible') {
      window.plausible?.(name, props ? { props } : undefined);
    } else if (window.umami) {
      window.umami.track(name, props);
    } else {
      waiting.push([name, props]); // the Umami script is still loading
    }
  } catch {
    // Analytics must never break the page.
  }
}

function loadScript(kind: Provider) {
  const script = document.createElement('script');
  script.defer = true;
  if (kind === 'plausible') {
    // Plausible queues calls made before its script has loaded.
    window.plausible ??= Object.assign(
      (...args: unknown[]) => {
        (window.plausible!.q ??= []).push(args);
      },
      { q: [] as unknown[][] },
    ) as Window['plausible'];
    script.src = `${host}/js/script.js`;
    script.dataset.domain = siteId;
  } else {
    script.src = `${host}/script.js`;
    script.dataset.websiteId = siteId;
    script.addEventListener('load', () => {
      for (const [name, props] of waiting.splice(0)) track(name, props);
    });
  }
  document.head.appendChild(script);
}

function isAppLink(link: HTMLAnchorElement): boolean {
  const app = new URL(config.appUrl, window.location.href);
  const url = new URL(link.href, window.location.href);
  // The app is a separate site (config.appUrl): anything on that address counts. (A path such as "/app/" on this site also works.)
  return (
    url.origin === app.origin &&
    (app.pathname === '/' ? app.origin !== window.location.origin : url.pathname.startsWith(app.pathname))
  );
}

// One listener for every button, so components stay free of tracking code. They only mark what is not obvious from the link:
// data-track="…" names the event; a link to the app is recognised by its address.
function onClick(event: MouseEvent) {
  const target = event.target instanceof Element ? event.target : null;
  if (!target) return;

  // Opening a question in the FAQ (not when a #link opens it).
  const details = target.closest('summary')?.parentElement;
  if (details instanceof HTMLDetailsElement && details.hasAttribute('data-faq') && !details.open) {
    track('faq_expand', details.id ? { id: details.id } : undefined);
    return;
  }

  const element = target.closest<HTMLElement>('[data-track], a[href]');
  if (!element) return;
  const name = element.dataset.track as AnalyticsEvent | undefined;
  const place = element.closest('header, footer, main')?.tagName.toLowerCase() ?? 'bar';

  if (name === 'lang_switch') {
    if (element.getAttribute('aria-current') !== 'true')
      track('lang_switch', { to: element.getAttribute('hreflang') ?? '' });
  } else if (name) {
    track(name, { place });
  } else if (element instanceof HTMLAnchorElement && isAppLink(element)) {
    track('cta_open_app', { place });
  }
}

// ── Web Vitals (LCP, CLS, INP), measured in the browser and sent once, when the page is left or hidden ───────────────────
const THRESHOLDS = { LCP: [2500, 4000], CLS: [0.1, 0.25], INP: [200, 500] } as const;

function observeWebVitals() {
  if (!('PerformanceObserver' in window) || document.visibilityState === 'hidden') return;
  const values: { LCP?: number; CLS?: number; INP?: number } = { CLS: 0 }; // no shift at all is a result too
  // The fields of the three entry types used below (layout-shift, event; largest-contentful-paint has startTime).
  type Entry = PerformanceEntry & { value: number; hadRecentInput: boolean; interactionId: number };

  const watch = (type: string, onEntry: (entry: Entry) => void, extra?: object) => {
    try {
      new PerformanceObserver((list) => list.getEntries().forEach((e) => onEntry(e as never))).observe({
        type,
        buffered: true,
        ...extra,
      });
    } catch {
      // This browser does not report that metric.
    }
  };

  // LCP: the last candidate before the first interaction.
  let lcpOpen = true;
  watch('largest-contentful-paint', (e) => {
    if (lcpOpen) values.LCP = e.startTime;
  });
  for (const type of ['keydown', 'pointerdown'])
    addEventListener(type, () => (lcpOpen = false), { once: true, capture: true });

  // CLS: the worst "session" of layout shifts (shifts less than 1 s apart, a session lasting at most 5 s).
  let session = 0;
  let sessionStart = 0;
  let lastShift = 0;
  watch('layout-shift', (e) => {
    if (e.hadRecentInput) return;
    if (session && e.startTime - lastShift < 1000 && e.startTime - sessionStart < 5000) {
      session += e.value;
    } else {
      session = e.value;
      sessionStart = e.startTime;
    }
    lastShift = e.startTime;
    values.CLS = Math.max(values.CLS ?? 0, session);
  });

  // INP: about the slowest interaction (the 98th percentile once there are 50 or more).
  const slowest = new Map<number, number>();
  watch(
    'event',
    (e) => {
      if (!e.interactionId) return;
      slowest.set(e.interactionId, Math.max(slowest.get(e.interactionId) ?? 0, e.duration));
      const sorted = [...slowest.values()].sort((a, b) => b - a);
      values.INP = sorted[Math.min(sorted.length - 1, Math.floor(sorted.length / 50))];
    },
    { durationThreshold: 40 },
  );

  let sent = false;
  const report = () => {
    if (sent || document.visibilityState !== 'hidden') return;
    sent = true;
    for (const metric of ['LCP', 'CLS', 'INP'] as const) {
      const value = values[metric];
      if (value === undefined) continue;
      const [good, poor] = THRESHOLDS[metric];
      track('web_vitals', {
        metric,
        value: metric === 'CLS' ? Number(value.toFixed(3)) : Math.round(value),
        rating: value <= good ? 'good' : value <= poor ? 'needs-improvement' : 'poor',
      });
    }
  };
  document.addEventListener('visibilitychange', report);
}

// ── Scroll depth on the pages where reading matters (docs/01 §11.4) ───────────────────────────────────────────────────────
const DEPTH_PATHS: readonly string[] = ['/safety', '/product/sophia'];

/** Counts how far down /safety and /product/sophia a visitor scrolls: 25, 50, 75 and 100 %, each once per visit to the page. */
export function useScrollDepth(path: string): void {
  useEffect(() => {
    if (!active || !DEPTH_PATHS.includes(path)) return;
    const reached = new Set<number>();
    let frame = 0;
    const measure = () => {
      frame = 0;
      const seen = ((window.scrollY + window.innerHeight) / document.documentElement.scrollHeight) * 100;
      for (const depth of [25, 50, 75, 100]) {
        if (seen >= (depth === 100 ? 98 : depth) && !reached.has(depth)) {
          reached.add(depth);
          track('scroll_depth', { depth });
        }
      }
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(measure);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [path]);
}

/** Start analytics. Call once, after the page is on screen. Does nothing in development, without configuration or when the visitor opted out. */
export function initAnalytics(): void {
  if (active || !import.meta.env.PROD || !configured || visitorOptedOut()) return;
  active = true;

  // The forms announce themselves with this event (lib/forms.ts → trackFormSubmit): the name only, never the values.
  window.addEventListener('maa42:analytics', (event) => {
    const name = (event as CustomEvent<{ name?: AnalyticsEvent }>).detail?.name;
    if (name) track(name);
  });
  document.addEventListener('click', onClick, { capture: true });
  observeWebVitals();

  const start = () => loadScript(provider as Provider);
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start, { once: true });
}
