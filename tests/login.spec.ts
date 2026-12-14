import { test, expect } from '../fixtures/testFixtures';
import { setupHooks } from '../hooks/testHooks';

setupHooks(test);

test.describe('SauceDemo login', () => {
  test('logs in with valid credentials', async ({ loginPage, page }) => {
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page).toHaveTitle('Swag Labs');
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
  });
});
