import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.checkoutButton = page.locator('.checkout-btn');
  }

  async verifyItemAndQuantity(productName: string, expectedQuantity: number) {
    const cartRow = this.page.locator('.cart-item', { hasText: productName });
    await expect(cartRow).toBeVisible();

    await expect(cartRow.locator('.qty-value')).toHaveText(String(expectedQuantity));
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }
}