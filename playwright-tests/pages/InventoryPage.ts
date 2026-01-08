import { Page, Locator, expect } from '@playwright/test';

export class InventoryPage {
  private readonly page: Page;
  private readonly inventoryItems: Locator;

  constructor(page: Page) {
    this.page = page;
    this.inventoryItems = page.locator('.inventory_item');
  }

  async expectInventoryIsNotEmpty(): Promise<void> {
    await expect(this.inventoryItems.first()).toBeVisible();
  }

  async expectEachProductHasRequiredData(): Promise<void> {
    const count = await this.inventoryItems.count();

    for (let i = 0; i < count; i++) {
      const item = this.inventoryItems.nth(i);

      const name = item.locator('.inventory_item_name');
      const price = item.locator('.inventory_item_price');
      const addToCartButton = item.locator('button[data-test^="add-to-cart"]');

      await expect(name).toBeVisible();
      await expect(name).not.toHaveText('');

      await expect(price).toBeVisible();
     // await expect(price).toMatch(/\$\d+/);

      await expect(addToCartButton).toBeVisible();
    }
  }
}
