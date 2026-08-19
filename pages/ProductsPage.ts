import { Page, Locator } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly cartIcon: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartIcon = page.locator('.cart-btn');
  }

  async addProductToCart(productName: string) {
    const productCard = this.page.locator('.product-card', { hasText: productName });
    await productCard.locator('.add-to-cart').click();
  }

  async goToCart() {
    await this.cartIcon.click();
  }
}