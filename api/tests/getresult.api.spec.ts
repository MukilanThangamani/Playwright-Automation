import { test, expect } from '@playwright/test';

test('API Testing', async ({ request }) => {

  const response = await request.get(
    'https://jsonplaceholder.typicode.com/users/1'
  );

  expect(response.status()).toBe(200);

  const data = await response.json();

  console.log(data);
});