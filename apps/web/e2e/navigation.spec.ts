import { expect, test } from '@playwright/test';
import { openPage } from './support/helpers';

const productPages = [
  ['Overview', '/product'],
  ['Sophia', '/product/sophia'],
  ['Recovery Tracker', '/product/recovery-tracker'],
  ['Care Circle', '/product/care-circle'],
  ['MaterniBot', '/product/maternibot'],
] as const;

test.describe('desktop header', () => {
  test.skip(({ isMobile }) => isMobile, 'the desktop header is not shown on small screens');

  test('links open their pages, mark the current one and move focus to the new heading', async ({ page }) => {
    await openPage(page, '/');
    const nav = page.getByRole('navigation', { name: 'Main' });
    for (const [label, path] of [
      ['Safety', '/safety'],
      ['About', '/about'],
      ['FAQ', '/faq'],
      ['Contact', '/contact'],
    ]) {
      await nav.getByRole('link', { name: label }).click();
      await expect(page).toHaveURL(new RegExp(`${path}$`));
      await expect(nav.getByRole('link', { name: label })).toHaveAttribute('aria-current', 'page');
      // After a route change keyboard and screen-reader users start at the page's <h1> (Layout.tsx).
      await expect(page.locator('h1')).toBeFocused();
    }
  });

  test('the Product menu opens, closes with Esc and with an outside click, and its links work', async ({ page }) => {
    await openPage(page, '/');
    const trigger = page.getByRole('button', { name: 'Product' });
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');

    await trigger.click();
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    const menu = page.getByRole('navigation', { name: 'Main' }).getByRole('list').first();
    await expect(menu.getByRole('link')).toHaveCount(productPages.length);

    await page.keyboard.press('Escape');
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await expect(trigger).toBeFocused();

    await trigger.click();
    await page.locator('h1').click();
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');

    for (const [label, path] of productPages) {
      await trigger.click();
      await menu.getByRole('link', { name: label }).click();
      await expect(page).toHaveURL(new RegExp(`${path}$`));
      await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    }
  });

  test('the Product menu works from the keyboard', async ({ page }) => {
    await openPage(page, '/');
    const trigger = page.getByRole('button', { name: 'Product' });
    await trigger.focus();
    await page.keyboard.press('Enter');
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Tab');
    await expect(page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: /^Overview/ })).toBeFocused();
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/\/product\/sophia$/);
  });
});

test.describe('mobile menu', () => {
  test.skip(({ isMobile }) => !isMobile, 'the menu sheet is the small-screen header');

  test('opens as a dialog, keeps focus inside, closes with Esc and returns focus', async ({ page }) => {
    await openPage(page, '/');
    const open = page.getByRole('button', { name: 'Open menu' });
    await expect(open).toHaveAttribute('aria-expanded', 'false');
    await open.click();

    const dialog = page.getByRole('dialog', { name: 'Menu' });
    await expect(dialog).toBeVisible();
    await expect(open).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('html')).toHaveCSS('overflow', 'hidden'); // the page behind does not scroll

    // Tab and Shift+Tab wrap inside the sheet; focus never reaches the page behind it.
    for (const key of ['Tab', 'Shift+Tab']) {
      for (let i = 0; i < 16; i++) {
        await page.keyboard.press(key);
        expect(await page.evaluate(() => document.activeElement?.closest('dialog') !== null)).toBe(true);
      }
    }

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(open).toBeFocused();
    await expect(open).toHaveAttribute('aria-expanded', 'false');
    await expect(page.locator('html')).not.toHaveCSS('overflow', 'hidden');
  });

  test('every page of the menu opens, and choosing one closes the sheet', async ({ page }) => {
    await openPage(page, '/');
    const links = [
      ...productPages.map(([label, path]) => [label, path]),
      ['Safety', '/safety'],
      ['About', '/about'],
      ['FAQ', '/faq'],
      ['Contact', '/contact'],
    ];
    for (const [label, path] of links) {
      await page.getByRole('button', { name: 'Open menu' }).click();
      await page.getByRole('dialog', { name: 'Menu' }).getByRole('link', { name: label, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`${path}$`));
      await expect(page.getByRole('dialog', { name: 'Menu' })).toBeHidden();
      await expect(page.locator('html')).not.toHaveCSS('overflow', 'hidden');
      await expect(page.locator('h1')).toBeFocused();
    }
  });

  test('the bottom bar appears after scrolling, leaves before the footer, and is not in the way when hidden', async ({
    page,
  }) => {
    await openPage(page, '/safety');
    const bar = page.getByRole('region', { name: 'Open the app' });
    await expect(bar).toBeHidden();
    // Hidden means out of the tab order too: no invisible focus stop.
    await expect(page.locator('section[inert]')).toHaveCount(1);

    await page.mouse.wheel(0, 600);
    await expect(bar).toBeVisible();
    await expect(page.locator('section[inert]')).toHaveCount(0);

    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await expect(bar).toBeHidden();
  });
});

test.describe('skip link', () => {
  test('is the first stop, moves focus to the content and keeps the URL clean', async ({ page }) => {
    await openPage(page, '/about');
    await page.keyboard.press('Tab');
    const skip = page.getByRole('link', { name: 'Skip to content' });
    await expect(skip).toBeFocused();
    await expect(skip).toBeVisible();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('main')).toBeFocused();
    expect(new URL(page.url()).hash).toBe('');
  });
});

test.describe('footer', () => {
  test('every internal link resolves to a real page', async ({ page, request }) => {
    await openPage(page, '/');
    const hrefs = await page
      .locator('footer a[href^="/"]')
      .evaluateAll((els) => els.map((el) => el.getAttribute('href')!));
    expect(hrefs.length).toBeGreaterThan(8);
    for (const href of new Set(hrefs)) {
      expect((await request.get(href)).status(), href).toBe(200);
    }
  });
});

// The app is a separate site (PATCH-16), so "Open the app" is a link to config.appUrl. These tests never reach the real app:
// its address is answered by the test itself.
test.describe('"Open the app" links', () => {
  test('every one points at the same app address and says Beta', async ({ page }) => {
    await openPage(page, '/');
    // Counts links in the closed menu sheet and the hidden bottom bar too: the rule applies wherever the app is promoted.
    const found = await page
      .locator('a', { hasText: /open the app/i })
      .evaluateAll((els) => els.map((el) => ({ href: (el as HTMLAnchorElement).href, name: el.textContent ?? '' })));
    expect(found.length).toBeGreaterThanOrEqual(3); // header, hero, bottom bar (and the menu sheet)
    for (const { href, name } of found) {
      expect(name, 'the Beta label is mandatory wherever the app is promoted').toMatch(/beta/i);
      expect(new URL(href).protocol).toBe('https:');
    }
    expect(new Set(found.map((f) => f.href)).size).toBe(1);
  });

  test('a click goes to the app address', async ({ page }) => {
    await openPage(page, '/');
    const link = page.getByRole('link', { name: /open the app/i }).first();
    const target = new URL(await link.evaluate((el) => (el as HTMLAnchorElement).href));

    await page.route(`${target.origin}/**`, (route) =>
      route.fulfill({ contentType: 'text/html', body: '<!doctype html><title>App</title><h1>The app</h1>' }),
    );
    await page
      .getByRole('link', { name: /open the app/i })
      .first()
      .evaluate((el) => (el as HTMLElement).scrollIntoView());
    await Promise.all([page.waitForURL(`${target.origin}/**`), link.click()]);
    await expect(page.getByRole('heading', { name: 'The app' })).toBeVisible();
  });
});
