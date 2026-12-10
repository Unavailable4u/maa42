import { expect, test } from '@playwright/test';
import { allPaths, englishPaths, hasBangla, openPage, watchProblems } from './support/helpers';

// Every route of the sitemap loads, hydrates without errors and has the structure assistive technology relies on.
for (const url of allPaths) {
  test(`${url} loads and has the page basics`, async ({ page }) => {
    const problems = watchProblems(page);
    const response = await openPage(page, url);
    expect(response?.status()).toBe(200);

    // One <h1> and the three page landmarks (AGENTS.md: semantic landmarks, one <h1> per page).
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.getByRole('banner')).toHaveCount(1);
    await expect(page.getByRole('main')).toHaveCount(1);
    await expect(page.getByRole('contentinfo')).toHaveCount(1);

    await expect(page.locator('html')).toHaveAttribute('lang', url.startsWith('/bn') ? 'bn' : 'en');
    expect((await page.title()).trim().length).toBeGreaterThan(0);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /\S/);

    expect(problems).toEqual([]);
  });
}

test('every page has its own title', async ({ request }) => {
  const titles = new Map<string, string>();
  for (const url of englishPaths) {
    const html = await (await request.get(url)).text();
    const title = /<title>([^<]*)<\/title>/.exec(html)?.[1]?.trim();
    expect(title, `${url} has a <title>`).toBeTruthy();
    expect(titles.get(title!), `${url} repeats the title of ${titles.get(title!)}`).toBeUndefined();
    titles.set(title!, url);
  }
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  // Pages are prerendered (PATCH-13), so the content reaches people whose script is slow, blocked or failed.
  for (const url of englishPaths) {
    test(`${url} is readable`, async ({ page }) => {
      await page.goto(url);
      await expect(page.locator('h1')).toBeVisible();
      expect((await page.locator('main').innerText()).length).toBeGreaterThan(150);
    });
  }
});

test('an unknown address shows the 404 page with a real 404 status', async ({ page }) => {
  const problems = watchProblems(page, [/status of 404/]); // the browser logs the 404 itself
  const response = await openPage(page, '/this-page-does-not-exist');
  expect(response?.status()).toBe(404);
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.getByRole('main').getByRole('link').first()).toBeVisible(); // a way out, not a dead end
  expect(problems).toEqual([]);
});

test('a trailing slash goes to the one address of the page', async ({ page }) => {
  await page.goto('/safety/');
  await expect(page).toHaveURL(/\/safety$/);
});

test('Bangla is not published until it is reviewed', async ({ request }) => {
  test.skip(hasBangla, 'this build includes Bangla (a review or preview build)');
  expect((await request.get('/bn')).status()).toBe(404);
});
