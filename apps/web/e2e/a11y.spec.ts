import { expect, test } from '@playwright/test';
import { allPaths, expectAxeClean, lowContrastText, openPage, scrollThrough, settle } from './support/helpers';

// Axe (WCAG 2.0 A/AA, 2.1 A/AA, 2.2 AA and best practices) on every route, in the page's resting state and then after
// scrolling through it, because blocks below the first screen fade in only when they are reached.
for (const url of allPaths) {
  test(`axe: ${url}`, async ({ page }) => {
    await openPage(page, url);
    await expectAxeClean(page, `${url} (top)`);
    await scrollThrough(page);
    await expectAxeClean(page, `${url} (after scrolling)`);
  });
}

test('axe: the 404 page', async ({ page }) => {
  await openPage(page, '/this-page-does-not-exist');
  await expectAxeClean(page, '404');
});

// ── states a static scan never sees ───────────────────────────────────────────────────────────────────────────────
test.describe('interactive states', () => {
  test('home: every feature tab', async ({ page }) => {
    await openPage(page, '/');
    const tabs = page.getByRole('tablist', { name: 'Maa42 features' }).getByRole('tab');
    const count = await tabs.count();
    expect(count).toBeGreaterThan(1);
    for (let i = 0; i < count; i++) {
      await tabs.nth(i).click();
      await expectAxeClean(page, `home tab ${i}`);
    }
  });

  test('home: the header once the page has scrolled (it turns solid over the dark hero)', async ({ page }) => {
    await openPage(page, '/');
    await page.evaluate(() => window.scrollTo({ top: 700, behavior: 'instant' }));
    await expect(page.locator('header')).toHaveClass(/bg-teal-950/);
    await expectAxeClean(page, 'home, header scrolled');
  });

  test('home: text over the dark hero meets AA contrast', async ({ page }) => {
    await openPage(page, '/');
    // Axe answers "could not determine" for the transparent header and the hero text (they sit over layered artwork), so
    // the contrast is measured directly against what is behind each piece of text. Both header states.
    expect(await lowContrastText(page, ['header', '[aria-labelledby="hero-title"]'])).toEqual([]);
    await page.evaluate(() => window.scrollTo({ top: 700, behavior: 'instant' }));
    await expect(page.locator('header')).toHaveClass(/bg-teal-950/);
    await settle(page); // the header's background takes 300 ms to turn solid; a colour measured halfway is a blend
    expect(await lowContrastText(page, ['header'])).toEqual([]);
  });

  test('the contrast check itself catches low contrast', async ({ page }) => {
    await openPage(page, '/');
    await page.evaluate(() => {
      const p = document.createElement('p');
      p.id = 'contrast-probe';
      p.textContent = 'Pale grey on white';
      p.style.cssText = 'color:#bbbbbb;background:#ffffff;position:relative;padding:8px;';
      document.querySelector('main')!.prepend(p);
    });
    const found = await lowContrastText(page, ['#contrast-probe']);
    expect(found).toHaveLength(1);
    expect(found[0]).toContain('Pale grey on white');
  });

  test('the skip link when it has focus', async ({ page }) => {
    await openPage(page, '/');
    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
    await expectAxeClean(page, 'skip link focused');
  });

  test('FAQ: every answer open', async ({ page }) => {
    await openPage(page, '/faq');
    await page.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)));
    await expectAxeClean(page, 'faq all open');
  });

  test('contact: every form, empty and after a failed submit', async ({ page }) => {
    await openPage(page, '/contact');
    const tabs = page.getByRole('tablist', { name: 'Type of enquiry' }).getByRole('tab');
    const count = await tabs.count();
    for (let i = 0; i < count; i++) {
      await tabs.nth(i).click();
      await expectAxeClean(page, `contact form ${i}`);
      await page
        .getByRole('tabpanel')
        .getByRole('button', { name: /^(Ask for|Send)/ })
        .click();
      await expect(page.getByRole('tabpanel').getByRole('alert')).toContainText('Please check the highlighted fields.');
      await expectAxeClean(page, `contact form ${i} with errors`);
    }
  });

  test('desktop: the Product menu open', async ({ page, isMobile }) => {
    test.skip(isMobile, 'the Product menu is the desktop header');
    await openPage(page, '/');
    await page.getByRole('button', { name: 'Product' }).click();
    await expect(page.getByRole('button', { name: 'Product' })).toHaveAttribute('aria-expanded', 'true');
    await expectAxeClean(page, 'product menu open');
  });

  test('mobile: the menu sheet open, and the bottom bar once it appears', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'the menu sheet and bottom bar are the small-screen layout');
    await openPage(page, '/');
    await page.getByRole('button', { name: 'Open menu' }).click();
    await expect(page.getByRole('dialog', { name: 'Menu' })).toBeVisible();
    await expectAxeClean(page, 'mobile menu open');
    await page.keyboard.press('Escape');

    await page.mouse.wheel(0, 1500);
    await expect(page.getByRole('region', { name: 'Open the app' })).toBeVisible();
    await expectAxeClean(page, 'mobile bottom bar visible');
  });
});
