import { Page, Locator } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly firstItemAddBtn: Locator;
  readonly cartIcon: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstItemAddBtn = page.locator('.inventory_item button').first();
    this.cartIcon = page.locator('.shopping_cart_link');
  }

  async addFirstItemToCart(): Promise<void> {
    await this.firstItemAddBtn.click();
  }

  async goToCart(): Promise<void> {
    await this.cartIcon.click();
  }
}