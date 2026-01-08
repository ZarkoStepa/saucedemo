import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('Inventory - Product list validation', () => {

  test('Each product has name, price and Add to Cart button', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    // Precondition: user is logged in
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');
    await loginPage.expectSuccessfulLogin();

    // Inventory validations
    await inventoryPage.expectInventoryIsNotEmpty();
    await inventoryPage.expectEachProductHasRequiredData();
  });

});
