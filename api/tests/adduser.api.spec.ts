import { test, expect,request } from '@playwright/test';
test('API Testing', async ({ request }) => {
const response = await request.post('https://jsonplaceholder.typicode.com/users', {
  headers: {
    'Content-Type': 'application/json'
  },
  data: {
    name: 'Mukilan',
    email: 'mukilan@gmail.com'
  }
});

expect(response.status()).toBe(201);
})