import { test, expect } from '../fixtures/apiFixtures';
import { setupApiHooks } from '../hooks/apiHooks';

setupApiHooks(test);

test.describe('SauceDemo login HTTP checks', () => {
  test('login page application assets are available', async ({ apiRequest }) => {
    const response = await apiRequest.get('/');

    expect(response.status()).toBe(200);

    const html = await response.text();
    expect(html).toContain('<title>Swag Labs</title>');

    const scriptMatch = html.match(/<script[^>]+src="([^"]+\.js)"/);
    expect(scriptMatch).not.toBeNull();

    if (scriptMatch) {
      const appScript = await apiRequest.get(scriptMatch[1]);
      expect(appScript.status()).toBe(200);

      const script = await appScript.text();
      expect(script).toContain('login-button');
    }
  });

  test('server has no POST login API endpoint', async ({ apiRequest }) => {
    // SauceDemo performs login in the browser using JavaScript. There is no server-side login API.
    const response = await apiRequest.post('/', {
      form: {
        user_name: 'standard_user',
        password: 'secret_sauce',
      },
    });

    expect(response.status()).toBe(405);
  });
});
