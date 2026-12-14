import { test as base, expect, APIRequestContext } from '@playwright/test';

export type ApiFixtures = {
  apiRequest: APIRequestContext;
};

export const test = base.extend<ApiFixtures>({
  apiRequest: async ({ request }, use) => {
    await use(request);
  },
});

export { expect };
