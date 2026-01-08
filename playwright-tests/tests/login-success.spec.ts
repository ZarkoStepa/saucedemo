import { test, expect } from '@playwright/test';

test.describe('Login - Successful scenario', () => {

  test('User can login with valid credentials', async ({ page }) => {
    // 1. Open application
    await page.goto('https://www.saucedemo.com/');

    // 2. Enter valid credentials
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');

    // 3. Click Login button
    await page.click('#login-button');

    // 4. Assert redirect to inventory page
    await expect(page).toHaveURL(/inventory\.html/);

    // 5. Assert product list is visible and not empty
    const inventoryItems = page.locator('.inventory_item');
    const count = await inventoryItems.count();
    expect(count).toBeGreaterThan(0);

    // 6. Assert Logout button is visible
    await page.click('#react-burger-menu-btn');
    await expect(page.locator('#logout_sidebar_link')).toBeVisible();
  });

});
