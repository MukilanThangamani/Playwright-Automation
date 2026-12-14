import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: { timeout: 5_000 },
  fullyParallel: true,
  reporter: [['html', { outputFolder: '../playwright-report-api', open: 'never' }]],
  use: {
    baseURL: 'https://www.saucedemo.com',
  },
});
