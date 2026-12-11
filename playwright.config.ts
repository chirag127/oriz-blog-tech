import { defineConfig, devices } from '@playwright/test';

// E2E_PORT lets a local run pick a free port; CI uses the default preview port.
const port = Number(process.env.E2E_PORT ?? 4335);
const origin = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  timeout: 45_000,
  use: {
    baseURL: origin,
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  webServer: {
    command: 'node scripts/serve-out.ts',
    env: { PORT: String(port) },
    url: `${origin}/blog/tech/`,
    reuseExistingServer: false,
    timeout: 60_000,
  },
});
