import { test, expect } from '@playwright/test';

test.describe('Login - Negative scenario', () => {

  test('User cannot login with invalid password', async ({ page }) => {
    // 1. Open application
    await page.goto('https://www.saucedemo.com/');

    // 2. Enter valid username and invalid password
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'wrong_password');

    // 3. Click Login button
    await page.click('#login-button');

    // 4. Assert user stays on login page
    await expect(page).toHaveURL('https://www.saucedemo.com/');

    // 5. Assert error message is visible
    const errorMessage = page.locator('[data-test="error"]');
    await expect(errorMessage).toBeVisible();

    // 6. Assert error message text is not empty
    const errorText = await errorMessage.textContent();
    expect(errorText?.trim().length).toBeGreaterThan(0);
  });

});
