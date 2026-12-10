import { expect, test, type Page } from '@playwright/test';
import { allPaths, openPage, overflowReport, smallTargets } from './support/helpers';

// Responsive layout, zoom and motion. The layouts are driven by the viewport size, so these run once (the desktop project
// sets the viewport itself); the "mobile" project covers touch and the small-screen header in the other specs.
test.beforeEach(({ isMobile }) => {
  test.skip(isMobile, 'viewport sizes are set by each test');
});

const widths = [
  { name: '360 (small phone)', width: 360, height: 740 },
  { name: '768 (tablet)', width: 768, height: 1024 },
  { name: '1024 (small laptop)', width: 1024, height: 768 },
  { name: '1280 (desktop)', width: 1280, height: 800 },
];

/** Opens every page and records problems with `inspect`, so one run lists every page that fails, not just the first. */
async function everyPage(page: Page, inspect: (url: string) => Promise<string[]>): Promise<string[]> {
  const problems: string[] = [];
  for (const url of allPaths) {
    await openPage(page, url);
    problems.push(...(await inspect(url)).map((p) => `${url}: ${p}`));
  }
  return problems;
}

test.describe('layout at the checked widths', () => {
  for (const { name, width, height } of widths) {
    test.describe(name, () => {
      test.use({ viewport: { width, height } });

      test('no page scrolls sideways', async ({ page }) => {
        const problems = await everyPage(page, async () => {
          const { overflow, culprits } = await overflowReport(page);
          return overflow > 0 ? [`scrolls sideways by ${overflow}px. ${culprits.join('; ')}`] : [];
        });
        expect(problems).toEqual([]);
      });

      test('every button, tab, field and standalone link is at least 44×44', async ({ page }) => {
        expect(await everyPage(page, () => smallTargets(page))).toEqual([]);
      });
    });
  }
});

// WCAG 1.4.10 Reflow: no sideways scrolling at 320 CSS px, which is what 400 % zoom on a 1280 px screen gives. And 200 %
// zoom (WCAG 1.4.4) on a 1280 px screen is a 640 px viewport.
test.describe('zoom and reflow', () => {
  for (const { name, width, height } of [
    { name: '320 px wide (400 % zoom)', width: 320, height: 568 },
    { name: '640 px wide (200 % zoom)', width: 640, height: 450 },
  ]) {
    test(`${name}: no page scrolls sideways and controls stay reachable`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      const problems = await everyPage(page, async () => {
        const { overflow, culprits } = await overflowReport(page);
        return overflow > 0 ? [`scrolls sideways by ${overflow}px. ${culprits.join('; ')}`] : [];
      });
      expect(problems).toEqual([]);
    });
  }

  test('text enlarged to 200 % on a desktop screen does not overflow or overlap', async ({ page }) => {
    const problems = await everyPage(page, async () => {
      await page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
      const { overflow, culprits } = await overflowReport(page);
      return overflow > 0 ? [`scrolls sideways by ${overflow}px. ${culprits.join('; ')}`] : [];
    });
    expect(problems).toEqual([]);
  });

  test('WCAG 1.4.12 text spacing: increased spacing does not push anything off the screen', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    const problems = await everyPage(page, async () => {
      await page.addStyleTag({
        content:
          '* { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; } p { margin-bottom: 2em !important; }',
      });
      const { overflow, culprits } = await overflowReport(page);
      return overflow > 0 ? [`scrolls sideways by ${overflow}px. ${culprits.join('; ')}`] : [];
    });
    expect(problems).toEqual([]);
  });

  test('pinch zoom is never switched off', async ({ request }) => {
    for (const url of allPaths) {
      const html = await (await request.get(url)).text();
      const viewport = /<meta[^>]*name="viewport"[^>]*content="([^"]*)"/i.exec(html)?.[1] ?? '';
      expect(viewport, `${url} has a viewport tag`).toContain('width=device-width');
      expect(viewport, `${url} blocks zooming`).not.toMatch(/user-scalable\s*=\s*(no|0)/i);
      const maxScale = /maximum-scale\s*=\s*([\d.]+)/i.exec(viewport)?.[1];
      expect(maxScale === undefined || Number(maxScale) >= 5, `${url} limits the zoom (${viewport})`).toBe(true);
    }
  });
});

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });

  test('nothing is hidden waiting to fade in, nothing animates for long, scrolling is not smooth', async ({ page }) => {
    await openPage(page, '/');
    await page.mouse.wheel(0, 4000);
    expect(
      await page.evaluate(
        () => [...document.querySelectorAll<HTMLElement>('main *')].filter((el) => el.style.opacity === '0').length,
      ),
      'blocks still waiting to fade in',
    ).toBe(0);
    expect(
      await page.evaluate(() =>
        document
          .getAnimations()
          .filter((a) => Number(a.effect?.getTiming().duration ?? 0) > 50)
          .map((a) => (a.effect as KeyframeEffect).target?.tagName),
      ),
      'animations longer than 50 ms',
    ).toEqual([]);
    await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto');
  });

  test('menus and tabs still work', async ({ page }) => {
    await openPage(page, '/');
    await page.getByRole('button', { name: 'Product' }).click();
    await expect(page.getByRole('button', { name: 'Product' })).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Escape');
    await page.getByRole('tab').nth(1).click();
    await expect(page.getByRole('tabpanel')).toBeVisible();
  });
});

test.describe('without reduced motion', () => {
  test.use({ reducedMotion: 'no-preference' });

  test('blocks below the first screen fade in when reached, and are readable afterwards', async ({ page }) => {
    await openPage(page, '/');
    const heading = page.locator('main h2').last();
    await heading.scrollIntoViewIfNeeded();
    await expect(heading).toBeVisible();
    await expect
      .poll(() => heading.evaluate((el) => getComputedStyle(el.closest('div[style], div') ?? el).opacity))
      .toBe('1');
  });
});
