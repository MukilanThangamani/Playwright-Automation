import { test as base } from '@playwright/test';

export function setupHooks(test: typeof base): void {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
  });

  test.afterEach(async ({ page }) => {
    await page.close();
  });
}
