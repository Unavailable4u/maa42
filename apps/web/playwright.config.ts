// End-to-end and accessibility tests (PATCH-14). They run against the PRODUCTION build served by the website's own Express
// server (server/index.ts), the way visitors get the site: prerendered pages and /api/leads on one port. The MedSophia app
// is a separate site (PATCH-16), so it is never started here.
//   npm run build && npm run test:e2e        (from the repo root)
// Needs a browser once:  npx playwright install --with-deps chromium
import { defineConfig, devices } from '@playwright/test';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const PORT = Number(process.env.E2E_PORT ?? 3100); // not 3000, so a running `npm run dev:server` does not collide
const WEBHOOK_PORT = Number(process.env.E2E_WEBHOOK_PORT ?? 3199);
const isCI = Boolean(process.env.CI);

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 1 : 0,
  workers: isCI ? 2 : undefined,
  reporter: isCI ? [['list'], ['html', { open: 'never' }]] : [['list']],
  timeout: 45_000,
  expect: { timeout: 7_000 },
  use: {
    baseURL: `http://127.0.0.1:${PORT}`,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    // 360 px is the narrow phone width the site is checked at (AGENTS.md: 360 / 768 / 1024 / 1280).
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 800 } } },
    { name: 'mobile', use: { ...devices['Pixel 5'], viewport: { width: 360, height: 740 } } },
  ],
  webServer: [
    {
      // Stands in for LEADS_WEBHOOK_URL, so the forms are tested all the way through the real /api/leads route.
      command: 'node e2e/support/webhook-stub.mjs',
      url: `http://127.0.0.1:${WEBHOOK_PORT}/health`,
      env: { WEBHOOK_PORT: String(WEBHOOK_PORT) },
      reuseExistingServer: false,
      timeout: 30_000,
    },
    {
      command: 'npm start',
      cwd: root,
      url: `http://127.0.0.1:${PORT}/api/health`,
      env: {
        PORT: String(PORT),
        // Each test sends its own X-Forwarded-For, so the 5-per-10-minutes lead limit is counted per test, not per run.
        TRUST_PROXY_HOPS: '1',
        LEADS_WEBHOOK_URL: `http://127.0.0.1:${WEBHOOK_PORT}/lead`,
      },
      reuseExistingServer: false,
      timeout: 60_000,
    },
  ],
});
