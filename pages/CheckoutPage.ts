import { Page, Locator, expect } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  readonly fullNameInput: Locator;
  readonly phoneInput: Locator;
  readonly addressInput: Locator;
  readonly codOptionRadio: Locator;
  readonly placeOrderButton: Locator;
  readonly successMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.fullNameInput = page.locator('[data-testid="checkout-name"]');
    this.phoneInput = page.locator('[data-testid="checkout-phone"]');
    this.addressInput = page.locator('[data-testid="checkout-address"]');
    this.codOptionRadio = page.locator('.payment-option', { has: page.locator('input[value="cash"]') });
    this.placeOrderButton = page.locator('[data-testid="checkout-submit"]');
    this.successMessage = page.locator('[data-testid="checkout-success-heading"]');
  }

  // Site's checkout form has no separate city field; address holds the full delivery address.
  async fillReceiverInfo(info: { fullName: string; phone: string; address: string; city: string }) {
    await this.fullNameInput.fill(info.fullName);
    await this.phoneInput.fill(info.phone);
    await this.addressInput.fill(`${info.address}, ${info.city}`);
  }

  async selectCOD() {
    await this.codOptionRadio.click();
  }

  async placeOrder() {
    await this.placeOrderButton.click();
  }

  async verifyCheckoutSuccess() {
    await expect(this.successMessage).toBeVisible();
  }
}