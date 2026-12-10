import { expect, test, type Page } from '@playwright/test';
import { obscuredFocus, openPage, scrollIdle } from './support/helpers';

test.describe('tabs (ARIA tablist pattern)', () => {
  test('arrow keys, Home and End move between tabs, selection follows focus, only one tab is a tab stop', async ({
    page,
  }) => {
    await openPage(page, '/');
    const list = page.getByRole('tablist', { name: 'Maa42 features' });
    const tabs = list.getByRole('tab');
    const count = await tabs.count();
    expect(count).toBeGreaterThan(2);

    await tabs.first().focus();
    await expect(tabs.first()).toHaveAttribute('aria-selected', 'true');

    await page.keyboard.press('ArrowRight');
    await expect(tabs.nth(1)).toBeFocused();
    await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
    await expect(tabs.first()).toHaveAttribute('aria-selected', 'false');
    // The selected tab's panel is shown, named by its tab, and the others are hidden.
    const panel = page.getByRole('tabpanel', { name: await tabs.nth(1).innerText() });
    await expect(panel).toBeVisible();
    await expect(page.getByRole('tabpanel')).toHaveCount(1);

    await page.keyboard.press('End');
    await expect(tabs.nth(count - 1)).toBeFocused();
    await page.keyboard.press('ArrowRight'); // wraps
    await expect(tabs.first()).toBeFocused();
    await page.keyboard.press('ArrowLeft'); // wraps back
    await expect(tabs.nth(count - 1)).toBeFocused();
    await page.keyboard.press('Home');
    await expect(tabs.first()).toBeFocused();

    // Roving tabindex: exactly one tab is reachable with Tab.
    const stops = await tabs.evaluateAll((els) => els.filter((el) => el.getAttribute('tabindex') === '0').length);
    expect(stops).toBe(1);
  });

  test('Tab leaves the tab list for the panel, then its content', async ({ page }) => {
    await openPage(page, '/');
    const tabs = page.getByRole('tablist', { name: 'Maa42 features' }).getByRole('tab');
    await tabs.first().focus();
    await page.keyboard.press('Tab');
    await expect(page.getByRole('tabpanel')).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(page.getByRole('tabpanel').getByRole('link').first()).toBeFocused();
  });

  test('the contact form tabs work the same way', async ({ page }) => {
    await openPage(page, '/contact');
    const tabs = page.getByRole('tablist', { name: 'Type of enquiry' }).getByRole('tab');
    await tabs.first().focus();
    await page.keyboard.press('ArrowRight');
    await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByRole('form', { name: 'Partner with us' })).toBeVisible();
  });
});

test.describe('carousel', () => {
  test('can be scrolled with the arrow keys and with its buttons, and keeps focus at either end', async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, 'on a wide screen every slide fits and there is nothing to scroll');
    await openPage(page, '/');
    const carousel = page.getByRole('group', { name: 'Moments Maa42 is made for', exact: true });
    await carousel.scrollIntoViewIfNeeded();
    const track = carousel.getByRole('group', { name: 'Moments Maa42 is made for: slides' });
    const next = carousel.getByRole('button', { name: 'Next' });
    const previous = carousel.getByRole('button', { name: 'Previous' });
    const left = () => track.evaluate((el) => el.scrollLeft);

    await expect(previous).toHaveAttribute('aria-disabled', 'true');
    await expect(next).toHaveAttribute('aria-disabled', 'false');

    await track.focus();
    await page.keyboard.press('ArrowRight');
    await expect.poll(left).toBeGreaterThan(50);

    await next.click();
    await expect(previous).toHaveAttribute('aria-disabled', 'false');

    // Walk to the end. A forced click skips Playwright's own "is it enabled" wait: the component has to ignore clicks at
    // the end by itself, and its button stays focusable (aria-disabled, not disabled), so focus is never dropped.
    const scrollStopped = async () => {
      let previous = -1;
      await expect
        .poll(async () => {
          const now = await left();
          const same = now === previous;
          previous = now;
          return same;
        })
        .toBe(true);
    };
    await next.focus();
    for (let i = 0; i < 8; i++) {
      await next.click({ force: true });
      await scrollStopped();
    }
    await expect(next).toHaveAttribute('aria-disabled', 'true');
    await expect(next).toBeFocused();
    expect(await next.evaluate((el) => (el as HTMLButtonElement).disabled), 'aria-disabled, not disabled').toBe(false);
  });

  test('each slide is named "n of N"', async ({ page }) => {
    await openPage(page, '/');
    const carousel = page.getByRole('group', { name: 'Moments Maa42 is made for', exact: true });
    const slides = carousel
      .getByRole('group')
      .filter({ hasText: /\S/ })
      .and(page.locator('[aria-roledescription="slide"]'));
    const total = await slides.count();
    expect(total).toBeGreaterThan(1);
    await expect(slides.first()).toHaveAttribute('aria-label', `1 of ${total}`);
  });
});

test.describe('FAQ', () => {
  test('answers open and close with Enter and Space', async ({ page }) => {
    await openPage(page, '/faq');
    const first = page.locator('details[data-faq]').first();
    await first.locator('summary').focus();
    await page.keyboard.press('Enter');
    await expect(first).toHaveAttribute('open', '');
    await page.keyboard.press('Space');
    await expect(first).not.toHaveAttribute('open', '');
  });

  test('a link to one answer opens it and brings it into view below the header', async ({ page }) => {
    await openPage(page, '/faq');
    const id = await page.locator('details[data-faq]').nth(6).getAttribute('id');
    await page.goto(`/faq#${id}`);
    const item = page.locator(`details[id="${id}"]`);
    await expect(item).toHaveAttribute('open', '');
    await expect.poll(async () => (await item.boundingBox())?.y ?? -1).toBeGreaterThan(60); // below the fixed header
    await expect.poll(async () => (await item.boundingBox())?.y ?? 9999).toBeLessThan(300);
  });

  test('the topic links scroll to their group, clear of the header', async ({ page }) => {
    await openPage(page, '/faq');
    const topic = page
      .getByRole('navigation')
      .filter({ has: page.getByRole('link') })
      .locator('a[href^="#"]')
      .nth(1);
    const hash = await topic.getAttribute('href');
    await topic.click();
    await expect(page).toHaveURL(new RegExp(`${hash}$`));
    await expect
      .poll(async () => (await page.locator(`[id="${hash!.slice(1)}"]`).boundingBox())?.y ?? -1)
      .toBeGreaterThan(60);
  });
});

// ── focus ─────────────────────────────────────────────────────────────────────────────────────────────────────────
const focusPages = ['/', '/product/sophia', '/faq', '/contact', '/safety', '/privacy'];

/** Press Tab (or Shift+Tab) through the page, calling `check` on every stop, until focus leaves the page or `limit` is hit. */
async function walkFocus(page: Page, key: 'Tab' | 'Shift+Tab', check: () => Promise<void>, limit = 140) {
  let stops = 0;
  for (; stops < limit; stops++) {
    await page.keyboard.press(key);
    if (await page.evaluate(() => document.activeElement === document.body || document.activeElement === null)) break;
    await scrollIdle(page);
    await check();
  }
  return stops;
}

test.describe('focus', () => {
  for (const url of focusPages) {
    test(`${url}: every tab stop shows a visible focus indicator`, async ({ page, isMobile }) => {
      test.skip(isMobile, 'the indicator does not depend on the screen size');
      test.slow(); // walks every tab stop of a long page; a loaded CI runner needs the longer budget
      await openPage(page, url);
      const missing: string[] = [];
      const stops = await walkFocus(page, 'Tab', async () => {
        const ring = await page.evaluate(() => {
          const el = document.activeElement as HTMLElement;
          const s = getComputedStyle(el);
          const outlined = s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) >= 2;
          const shadowed = s.boxShadow !== 'none';
          return {
            visible: outlined || shadowed,
            name: `${el.tagName.toLowerCase()} "${(el.getAttribute('aria-label') ?? el.textContent ?? '').trim().slice(0, 30)}"`,
          };
        });
        if (!ring.visible) missing.push(ring.name);
      });
      expect(stops).toBeGreaterThan(5);
      expect(missing, 'focus stops with no visible indicator').toEqual([]);
    });
  }

  // WCAG 2.2 SC 2.4.11: the fixed header and the mobile bottom bar must never cover the element that has keyboard focus.
  for (const url of focusPages) {
    test(`${url}: focus is never hidden under the header or the bottom bar, in either direction`, async ({ page }) => {
      test.slow(); // every tab stop, both directions, each waiting for the smooth scroll to finish
      await openPage(page, url);
      const covered: string[] = [];
      const record = async () => {
        const problem = await obscuredFocus(page);
        if (problem) covered.push(problem);
      };
      await walkFocus(page, 'Tab', record);
      await walkFocus(page, 'Shift+Tab', record);
      expect(covered).toEqual([]);
    });
  }

  test('the page can be left with the keyboard: Tab does not get stuck', async ({ page }) => {
    test.slow();
    await openPage(page, '/');
    const stops = await walkFocus(page, 'Tab', async () => {}, 200);
    expect(stops, 'reached the end of the page and left it').toBeLessThan(200);
  });
});
