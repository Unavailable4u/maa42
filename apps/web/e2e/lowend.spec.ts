import { expect, test } from '@playwright/test';
import { openPage } from './support/helpers';

// "Prove it works … on cheap phones." Lighthouse's mobile profile: 4× slower CPU, 1.6 Mbit/s down, 750 kbit/s up, 150 ms
// round trip, on a 360 px phone. The page has to be usable, and stable, on that.
test.describe('throttled low-end phone', () => {
  test.skip(({ isMobile }) => !isMobile, 'a phone profile');

  type Vitals = { lcp: number; cls: number };

  for (const url of ['/', '/safety', '/contact']) {
    test(`${url} becomes usable, and does not jump around`, async ({ page }, testInfo) => {
      await page.addInitScript(() => {
        const vitals: Vitals = { lcp: 0, cls: 0 };
        (window as unknown as { __vitals: Vitals }).__vitals = vitals;
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) vitals.lcp = entry.startTime;
        }).observe({ type: 'largest-contentful-paint', buffered: true });
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries() as Array<
            PerformanceEntry & { value: number; hadRecentInput: boolean }
          >) {
            if (!entry.hadRecentInput) vitals.cls += entry.value;
          }
        }).observe({ type: 'layout-shift', buffered: true });
      });
      const cdp = await page.context().newCDPSession(page);
      await cdp.send('Network.enable');
      await cdp.send('Network.emulateNetworkConditions', {
        offline: false,
        latency: 150,
        downloadThroughput: (1600 * 1024) / 8,
        uploadThroughput: (750 * 1024) / 8,
      });
      await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });

      const started = Date.now();
      await openPage(page, url);
      const usableAfter = Date.now() - started;
      await expect(page.locator('h1')).toBeVisible();

      // Interactive: it hydrated (openPage waited for that) and a control responds.
      if (url === '/') {
        await page.getByRole('tab').nth(1).click();
        await expect(page.getByRole('tab').nth(1)).toHaveAttribute('aria-selected', 'true');
      }
      await page.mouse.wheel(0, 1200);
      await page.waitForTimeout(500);

      const { lcp, cls } = await page.evaluate(() => (window as unknown as { __vitals: Vitals }).__vitals);
      testInfo.annotations.push({
        type: 'metrics',
        description: `LCP ${Math.round(lcp)} ms · CLS ${cls.toFixed(3)} · hydrated after ${usableAfter} ms`,
      });
      console.log(`[low-end] ${url}: LCP ${Math.round(lcp)} ms, CLS ${cls.toFixed(3)}, usable after ${usableAfter} ms`);
      expect(cls, 'layout shift (good ≤ 0.1)').toBeLessThanOrEqual(0.1);
      expect(lcp, 'largest contentful paint (poor > 4000 ms)').toBeLessThan(4000);
    });
  }
});
