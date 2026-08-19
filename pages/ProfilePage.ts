import { Page, Locator, expect } from '@playwright/test';

export class ProfilePage {
  readonly page: Page;
  readonly fullNameInput: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.fullNameInput = page.locator('[data-testid="profile-name"]');
    this.saveButton = page.locator('[data-testid="profile-save"]');
  }

  async goto() {
    await this.page.goto('/profile');
  }

  async updateFullName(newName: string) {
    await this.fullNameInput.fill(newName);
    await this.saveButton.click();
  }

  async verifyFullName(expectedName: string) {
    await expect(this.fullNameInput).toHaveValue(expectedName);
  }
}