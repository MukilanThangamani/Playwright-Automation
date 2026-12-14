import { test as base } from '@playwright/test';

export function setupApiHooks(test: typeof base): void {
  test.beforeAll(async () => {
    console.log('Running SauceDemo HTTP/API checks');
  });

  test.afterAll(async () => {
    console.log('SauceDemo HTTP/API checks completed');
  });
}
