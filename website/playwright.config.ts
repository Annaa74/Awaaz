import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: 'list',
  outputDir: '../evaluation/demo/test-results',
  use: {
    baseURL: 'http://127.0.0.1:4173/Awaaz/',
    trace: 'retain-on-failure',
    video: 'off',
    screenshot: 'only-on-failure',
    ...devices['Desktop Chrome'],
  },
  webServer: {
    command: 'npm run preview:static',
    url: 'http://127.0.0.1:4173/Awaaz/',
    reuseExistingServer: !process.env.CI,
    timeout: 15_000,
  },
});
