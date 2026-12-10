import { expect, test, type Page } from '@playwright/test';
import { openPage, randomClientIp } from './support/helpers';

const WEBHOOK = `http://127.0.0.1:${process.env.E2E_WEBHOOK_PORT ?? 3199}`;

type Stored = { type: string; consent: { given: boolean; version: string }; fields: Record<string, string | boolean> };

/** What the lead webhook has received so far (see e2e/support/webhook-stub.mjs). */
async function stored(page: Page): Promise<Stored[]> {
  return (await page.request.get(`${WEBHOOK}/leads`)).json();
}

const uniqueEmail = () => `e2e-${Date.now()}-${Math.floor(Math.random() * 1e6)}@example.com`;

test.beforeEach(async ({ context }) => {
  // A client address of this test's own: the server limits leads to 5 per 10 minutes per address.
  await context.setExtraHTTPHeaders({ 'X-Forwarded-For': randomClientIp() });
});

const earlyAccess = (page: Page) => page.getByRole('form', { name: 'Get early access' });

async function fillEarlyAccess(page: Page, email: string) {
  const form = earlyAccess(page);
  await form.getByLabel('Name').fill('Test Person');
  await form.getByLabel('Email').fill(email);
  await form.getByLabel('I am').selectOption('new_mother');
  await form.getByLabel('Country').fill('Bangladesh');
  await form.getByLabel('Preferred language').selectOption('en');
  await form.getByLabel(/I agree that Maa42 may keep/).check();
  return form;
}

test.describe('validation', () => {
  test('an empty form explains what is wrong, announces it and puts focus on the first problem', async ({ page }) => {
    await openPage(page, '/contact');
    const form = earlyAccess(page);
    await form.getByRole('button', { name: 'Ask for early access' }).click();

    await expect(form.getByRole('alert')).toContainText('Please check the highlighted fields.');
    await expect(form.getByLabel('Email')).toBeFocused();

    // Every invalid control says so (not by colour alone) and is tied to its message.
    for (const label of ['Email', 'I am', 'Country', 'Preferred language', /I agree that Maa42 may keep/]) {
      const field = form.getByLabel(label);
      await expect(field).toHaveAttribute('aria-invalid', 'true');
      const messageId = await field.getAttribute('aria-describedby');
      expect(messageId, `${String(label)} points at its error`).toBeTruthy();
      await expect(page.locator(`[id="${messageId}"]`)).not.toBeEmpty();
    }
    // The optional field is not flagged.
    await expect(form.getByLabel('Name')).not.toHaveAttribute('aria-invalid', 'true');
  });

  test('an error goes away as soon as the field is corrected, and a bad email is explained', async ({ page }) => {
    await openPage(page, '/contact');
    const form = earlyAccess(page);
    await form.getByLabel('Email').fill('not-an-email');
    await form.getByRole('button', { name: 'Ask for early access' }).click();
    await expect(page.getByText('Enter an email address, like name@example.com.')).toBeVisible();

    await form.getByLabel('Email').fill('person@example.com');
    await expect(form.getByLabel('Email')).not.toHaveAttribute('aria-invalid', 'true');
    await expect(page.getByText('Enter an email address, like name@example.com.')).toBeHidden();
  });

  test('every form says not to share medical details and links to the Privacy Policy in a new tab', async ({
    page,
  }) => {
    await openPage(page, '/contact');
    const tabs = page.getByRole('tablist', { name: 'Type of enquiry' }).getByRole('tab');
    for (let i = 0; i < (await tabs.count()); i++) {
      await tabs.nth(i).click();
      const panel = page.getByRole('tabpanel');
      await expect(panel).toContainText(/Please don[’']t share medical details here\./);
      const policy = panel.getByRole('link', { name: /Privacy Policy/ });
      await expect(policy).toHaveAttribute('target', '_blank');
      await expect(policy).toHaveAttribute('rel', /noopener/);
      await expect(policy).toHaveAttribute('href', '/privacy');
    }
  });
});

test.describe('sending', () => {
  test('early access: reaches the lead store with only the expected fields, then thanks the visitor', async ({
    page,
  }) => {
    const email = uniqueEmail();
    await openPage(page, '/contact');
    const form = await fillEarlyAccess(page, email);
    await form.getByLabel('Also add me to the MaterniBot waitlist').check();
    await form.getByRole('button', { name: 'Ask for early access' }).click();

    await expect(page).toHaveURL(/\/thank-you$/);
    expect(new URL(page.url()).search, 'no form values in the URL').toBe('');
    await expect(page.locator('h1')).toHaveText('Thank you');
    await expect(page.locator('h1')).toBeFocused();
    await expect(page.getByText('Your early access request was sent.')).toBeVisible();

    const lead = (await stored(page)).find((l) => l.fields.email === email);
    expect(lead, 'the lead arrived').toBeTruthy();
    expect(lead!.type).toBe('waitlist');
    expect(lead!.consent.given).toBe(true);
    expect(lead!.consent.version).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    // Exactly the allowed fields (docs/04: no health data in website forms), and nothing else.
    expect(Object.keys(lead!.fields).sort()).toEqual(['country', 'email', 'language', 'maternibot', 'name', 'role']);
    expect(lead!.fields.maternibot).toBe(true);
  });

  test('partner and general forms are sent as their own kind', async ({ page }) => {
    const partnerEmail = uniqueEmail();
    await openPage(page, '/contact');
    await page.getByRole('tab', { name: 'Partner with us' }).click();
    const partner = page.getByRole('form', { name: 'Partner with us' });
    await partner.getByLabel('Name').fill('Test Partner');
    await partner.getByLabel('Organisation').fill('Test Clinic');
    await partner.getByLabel('Your role').fill('Director');
    await partner.getByLabel('Email').fill(partnerEmail);
    await partner.getByLabel('Message').fill('Hello from the end-to-end test.');
    await partner.getByLabel(/I agree that Maa42 may keep/).check();
    await partner.getByRole('button', { name: 'Send enquiry' }).click();
    await expect(page.getByText('Your partnership enquiry was sent.')).toBeVisible();

    const generalEmail = uniqueEmail();
    await openPage(page, '/contact');
    await page.getByRole('tab', { name: 'General, press or safety' }).click();
    const general = page.getByRole('form', { name: 'General, press or safety concern' });
    await general.getByLabel('Name').fill('Test Person');
    await general.getByLabel('Email').fill(generalEmail);
    await general.getByLabel('Topic').selectOption('safety');
    await general.getByLabel('Message').fill('Hello from the end-to-end test.');
    await general.getByLabel(/I agree that Maa42 may keep/).check();
    await general.getByRole('button', { name: 'Send message' }).click();
    await expect(page.getByText('Your message was sent.')).toBeVisible();

    const leads = await stored(page);
    expect(leads.find((l) => l.fields.email === partnerEmail)?.type).toBe('partner');
    expect(leads.find((l) => l.fields.email === generalEmail)?.type).toBe('general');
  });

  test('a bot that fills the hidden field is told "ok" and nothing is stored', async ({ page }) => {
    const email = uniqueEmail();
    await openPage(page, '/contact');
    const form = await fillEarlyAccess(page, email);
    await form.locator('input[name="leave_blank"]').evaluate((el) => {
      (el as HTMLInputElement).value = 'bot';
    });
    await form.getByRole('button', { name: 'Ask for early access' }).click();
    await expect(page).toHaveURL(/\/thank-you$/);
    expect((await stored(page)).some((l) => l.fields.email === email)).toBe(false);
  });

  test('the hidden field is out of reach of people: not focusable, not announced', async ({ page }) => {
    await openPage(page, '/contact');
    const honeypot = earlyAccess(page).locator('input[name="leave_blank"]');
    await expect(honeypot).toHaveAttribute('tabindex', '-1');
    expect(await honeypot.evaluate((el) => el.closest('[aria-hidden="true"]') !== null)).toBe(true);
  });
});

test.describe('when sending fails', () => {
  for (const [name, status, message] of [
    ['the server is unavailable', 503, 'We could not send this.'],
    ['the server asks the visitor to slow down', 429, 'Too many tries.'],
  ] as const) {
    test(`${name}: says so, keeps the answers, offers another way and can be retried`, async ({ page }) => {
      const email = uniqueEmail();
      await openPage(page, '/contact');
      let fail = true;
      await page.route('**/api/leads', (route) =>
        fail ? route.fulfill({ status, json: { error: 'nope' } }) : route.continue(),
      );
      const form = await fillEarlyAccess(page, email);
      await form.getByRole('button', { name: 'Ask for early access' }).click();

      await expect(form.getByRole('alert')).toContainText(message);
      await expect(page).toHaveURL(/\/contact$/);
      await expect(form.getByLabel('Email')).toHaveValue(email);
      await expect(form.getByRole('alert')).toContainText('Or reach us here:');
      await expect(form.getByRole('alert').getByRole('link').first()).toBeVisible();

      fail = false; // the connection is back: the same form goes through
      await form.getByRole('button', { name: 'Ask for early access' }).click();
      await expect(page).toHaveURL(/\/thank-you$/);
    });
  }

  test('no connection at all is reported the same way', async ({ page }) => {
    await openPage(page, '/contact');
    await page.route('**/api/leads', (route) => route.abort('connectionrefused'));
    const form = await fillEarlyAccess(page, uniqueEmail());
    await form.getByRole('button', { name: 'Ask for early access' }).click();
    await expect(form.getByRole('alert')).toContainText('We could not send this.');
  });
});

test('the thank-you page opened directly does not pretend something was sent', async ({ page }) => {
  await openPage(page, '/thank-you');
  await expect(page.getByText('This page confirms a form after you send it.')).toBeVisible();
});
