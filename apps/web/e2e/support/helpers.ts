import AxeBuilder from '@axe-core/playwright';
import { expect, type Page } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { routes } from '../../src/routes';

// ── which pages exist ─────────────────────────────────────────────────────────────────────────────────────────────
const here = path.dirname(fileURLToPath(import.meta.url));

/** True when the build under test includes Bangla. A production build leaves it out until content/bn/review.ts is signed off. */
export const hasBangla = fs.existsSync(path.resolve(here, '../../dist/bn/index.html'));

/** Every route of the sitemap (src/routes.ts), so a new page is covered the day it is added. */
export const englishPaths: string[] = routes.map((r) => r.path);
export const banglaPaths: string[] = hasBangla ? englishPaths.map((p) => (p === '/' ? '/bn' : `/bn${p}`)) : [];
export const allPaths: string[] = [...englishPaths, ...banglaPaths];

/** Pages with a symptom or triage context: they show the emergency strip under the header (content/config.ts). */
export const symptomPaths = [
  '/product/sophia',
  '/product/recovery-tracker',
  '/product/care-circle',
  '/product/maternibot',
  '/safety',
];

// ── loading ───────────────────────────────────────────────────────────────────────────────────────────────────────
/** Wait until web fonts are in and every CSS transition and animation has finished, so colours and positions are final. */
export async function settle(page: Page): Promise<void> {
  await page.evaluate(async () => {
    const finished = Promise.all(document.getAnimations().map((a) => a.finished.catch(() => undefined)));
    await Promise.race([Promise.all([document.fonts.ready, finished]), new Promise((r) => setTimeout(r, 4000))]);
  });
}

/**
 * Open a page and wait until React has taken it over. Pages are prerendered, so they are readable at once, but a click
 * before hydration does nothing; React marks every DOM node it owns with a `__reactFiber$…` property.
 */
export async function openPage(page: Page, url: string) {
  const response = await page.goto(url);
  await page.waitForFunction(() => {
    const main = document.querySelector('main');
    return main !== null && Object.keys(main).some((key) => key.startsWith('__reactFiber$'));
  });
  await settle(page);
  return response;
}

/** Scroll through the whole page and back, so below-the-fold blocks have faded in (components/ui/Reveal.tsx). */
export async function scrollThrough(page: Page): Promise<void> {
  await page.evaluate(async () => {
    const step = Math.max(200, window.innerHeight * 0.8);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo({ top: y, behavior: 'instant' });
      await new Promise((r) => setTimeout(r, 40));
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  });
  await settle(page);
}

/** Collects script errors, console errors and failed requests of the site's own origin. Check the array at the end. */
export function watchProblems(page: Page, ignore: RegExp[] = []): string[] {
  const problems: string[] = [];
  const add = (text: string) => {
    if (!ignore.some((pattern) => pattern.test(text))) problems.push(text);
  };
  page.on('pageerror', (error) => add(`page error: ${error.message}`));
  page.on('console', (message) => {
    if (message.type() === 'error') add(`console.error: ${message.text()}`);
  });
  page.on('requestfailed', (request) => add(`request failed: ${request.url()} (${request.failure()?.errorText})`));
  return problems;
}

// ── accessibility ─────────────────────────────────────────────────────────────────────────────────────────────────
const AXE_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];

/**
 * Axe rules the team has knowingly accepted: rule id → why. Empty on purpose. The PATCH-14 bar is "0 serious or critical";
 * the site is clean at every impact level, so every violation fails. Add an entry here instead of weakening the check.
 */
const ACCEPTED_RULES: Record<string, string> = {};

export async function expectAxeClean(
  page: Page,
  label: string,
  options: { include?: string; exclude?: string[] } = {},
): Promise<void> {
  await settle(page); // a colour is measured mid-fade otherwise, and fails when it is not
  let builder = new AxeBuilder({ page }).withTags(AXE_TAGS).disableRules(Object.keys(ACCEPTED_RULES));
  if (options.include) builder = builder.include(options.include);
  for (const selector of options.exclude ?? []) builder = builder.exclude(selector);
  const { violations } = await builder.analyze();
  const report = violations.map((v) => {
    const nodes = v.nodes
      .slice(0, 5)
      .map((n) => `    ${n.target.join(' ')}\n      ${(n.failureSummary ?? '').replace(/\s+/g, ' ')}`)
      .join('\n');
    return `${v.id} [${v.impact}] ${v.help}\n${nodes}\n    ${v.helpUrl}`;
  });
  expect(report, `axe violations: ${label}`).toEqual([]);
}

/**
 * Visible controls smaller than 44×44 CSS px (AGENTS.md; WCAG 2.5.8 asks for 24). Not counted: links inside a sentence
 * (the WCAG "inline" exception), a checkbox (its label is the target), the skip link (hidden until focused), and
 * anything inert or aria-hidden (the closed bottom bar, the honeypot field).
 */
export async function smallTargets(page: Page, min = 44): Promise<string[]> {
  return page.evaluate((limit) => {
    const found: string[] = [];
    const selector = 'a[href], button, summary, select, textarea, input:not([type=hidden]), [role=tab]';
    for (const el of document.querySelectorAll<HTMLElement>(selector)) {
      if (el.closest('[inert], [aria-hidden="true"], .sr-only')) continue;
      const style = getComputedStyle(el);
      if (style.visibility === 'hidden' || style.display === 'none') continue;
      const own = el.getBoundingClientRect();
      if (own.width === 0 || own.height === 0) continue;

      let target = el;
      if (el instanceof HTMLInputElement && (el.type === 'checkbox' || el.type === 'radio')) {
        target =
          el.closest('label') ?? (el.id ? document.querySelector<HTMLElement>(`label[for="${el.id}"]`) : null) ?? el;
      }
      if (target.tagName === 'A' && getComputedStyle(target).display === 'inline') continue;

      const box = target.getBoundingClientRect();
      if (box.width + 0.5 < limit || box.height + 0.5 < limit) {
        const name = (el.getAttribute('aria-label') ?? el.textContent ?? '').trim().slice(0, 40);
        found.push(`${target.tagName.toLowerCase()} ${Math.round(box.width)}×${Math.round(box.height)} "${name}"`);
      }
    }
    return found;
  }, min);
}

/**
 * Text whose colour contrast against what is really behind it is below WCAG AA (4.5:1, or 3:1 for large text), measured
 * directly. Axe cannot decide this where text sits on a transparent header over a hero or on layered artwork; it reports
 * "could not determine" instead. The background is the first non-transparent layer under the text's centre point.
 */
export async function lowContrastText(page: Page, scope: string[]): Promise<string[]> {
  return page.evaluate((selectors) => {
    type Rgba = [number, number, number, number];
    const parse = (value: string): Rgba => {
      const m = /rgba?\(([^)]+)\)/.exec(value);
      if (!m) throw new Error(`Cannot read the colour "${value}"`);
      const [r, g, b, a = 1] = m[1]
        .split(/[ ,/]+/)
        .filter(Boolean)
        .map(Number);
      return [r, g, b, a];
    };
    const over = (top: Rgba, below: Rgba): Rgba => {
      const a = top[3] + below[3] * (1 - top[3]);
      const mix = (i: number) => (top[i] * top[3] + below[i] * below[3] * (1 - top[3])) / (a || 1);
      return [mix(0), mix(1), mix(2), a];
    };
    const luminance = ([r, g, b]: Rgba) => {
      const lin = (v: number) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
      return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
    };
    const ratio = (a: Rgba, b: Rgba) => {
      const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
      return (hi + 0.05) / (lo + 0.05);
    };

    const failures: string[] = [];
    const roots = selectors.flatMap((selector) => [...document.querySelectorAll<HTMLElement>(selector)]);
    const seen = new Set<Element>();
    for (const root of roots) {
      for (const el of [root, ...root.querySelectorAll<HTMLElement>('*')]) {
        if (seen.has(el) || el.closest('[aria-hidden="true"]')) continue;
        seen.add(el);
        const ownText = [...el.childNodes].some((n) => n.nodeType === Node.TEXT_NODE && n.textContent?.trim());
        if (!ownText) continue;
        const style = getComputedStyle(el);
        let box = el.getBoundingClientRect();
        if (style.visibility === 'hidden' || box.width === 0 || box.height === 0) continue;
        // elementsFromPoint only sees what is on screen.
        if (box.top < 0 || box.bottom > window.innerHeight) {
          el.scrollIntoView({ block: 'center', behavior: 'instant' });
          box = el.getBoundingClientRect();
        }

        // Everything under the text's centre, topmost first (the element's own background counts; its children, painted
        // above the text, do not). Stop at the first opaque layer.
        const stack = document.elementsFromPoint(box.left + box.width / 2, box.top + box.height / 2);
        let background: Rgba = [255, 255, 255, 0];
        for (const layer of stack) {
          if (layer !== el && el.contains(layer)) continue;
          background = over(background, parse(getComputedStyle(layer).backgroundColor));
          if (background[3] >= 0.999) break;
        }
        const foreground = over(parse(style.color), background);
        const size = parseFloat(style.fontSize);
        const large = size >= 24 || (size >= 18.66 && Number(style.fontWeight) >= 700);
        const needed = large ? 3 : 4.5;
        const actual = ratio(foreground, background);
        if (actual < needed) {
          failures.push(
            `${el.tagName.toLowerCase()} "${(el.textContent ?? '').trim().slice(0, 30)}" ${actual.toFixed(2)}:1, needs ${needed}:1`,
          );
        }
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    return failures;
  }, scope);
}

/** Sideways scroll of the page, and the first elements that stick out (not counting their own scroll areas). */
export async function overflowReport(page: Page): Promise<{ overflow: number; culprits: string[] }> {
  return page.evaluate(() => {
    const root = document.documentElement;
    const overflow = root.scrollWidth - root.clientWidth;
    const culprits: string[] = [];
    if (overflow > 0) {
      for (const el of document.body.querySelectorAll<HTMLElement>('*')) {
        const box = el.getBoundingClientRect();
        if (box.width === 0 || box.right <= root.clientWidth + 0.5) continue;
        if (getComputedStyle(el).position === 'fixed' || el.closest('.sr-only, [aria-hidden="true"]')) continue;
        if (el.parentElement?.closest('.overflow-x-auto, .overflow-hidden')) continue; // inside its own scroll area
        culprits.push(
          `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 60)} → right edge ${Math.round(box.right)}px`,
        );
        if (culprits.length === 5) break;
      }
    }
    return { overflow, culprits };
  });
}

/** Wait until the page has stopped scrolling. Focus changes scroll smoothly (html { scroll-behavior: smooth }), so measure after. */
export async function scrollIdle(page: Page): Promise<void> {
  await page.evaluate(
    () =>
      new Promise<void>((resolve) => {
        let last = window.scrollY;
        let still = 0;
        const tick = () => {
          if (window.scrollY === last) {
            if (++still >= 8) return resolve();
          } else {
            still = 0;
            last = window.scrollY;
          }
          requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }),
  );
}

/**
 * WCAG 2.2 SC 2.4.11 (Focus Not Obscured). Call after the page has stopped scrolling. Returns a description when the
 * focused element is off screen or covered by something else (the fixed header, the mobile bottom bar); null when it is clear.
 * An element that fits on screen must be clear at its top edge, centre and bottom edge. One taller than the screen (a long
 * panel) only has to be clear somewhere, which is what the success criterion asks.
 */
export async function obscuredFocus(page: Page): Promise<string | null> {
  return page.evaluate(() => {
    const focused = document.activeElement as HTMLElement | null;
    if (!focused || focused === document.body) return null;
    const name = `"${(focused.getAttribute('aria-label') ?? focused.textContent ?? '').trim().slice(0, 40)}" (${focused.tagName.toLowerCase()})`;
    const box = focused.getBoundingClientRect();
    if (box.width === 0 || box.height === 0) return null;
    if (box.bottom <= 0 || box.top >= window.innerHeight)
      return `${name} is outside the screen (y ${Math.round(box.top)})`;

    const x = Math.min(Math.max(box.left + box.width / 2, 1), window.innerWidth - 1);
    const covers: string[] = [];
    let clear = 0;
    for (const y of [box.top + 2, box.top + box.height / 2, box.bottom - 2]) {
      if (y < 0 || y > window.innerHeight) continue; // off screen, so not something that can be covered
      const top = document.elementFromPoint(x, y);
      if (top && top !== focused && !focused.contains(top) && !top.contains(focused)) {
        covers.push(`${top.tagName.toLowerCase()}${top.id ? `#${top.id}` : ''} (point y ${Math.round(y)})`);
      } else {
        clear++;
      }
    }
    const fitsOnScreen = box.height <= window.innerHeight - 100;
    if (covers.length > 0 && (fitsOnScreen || clear === 0)) {
      return `${name} at y ${Math.round(box.top)}–${Math.round(box.bottom)} is covered by ${covers.join(', ')}`;
    }
    return null;
  });
}

/** A made-up client address, so the lead form's per-IP rate limit is counted per test (see playwright.config.ts). */
export function randomClientIp(): string {
  const part = () => 1 + Math.floor(Math.random() * 250);
  return `10.${part()}.${part()}.${part()}`;
}
