import { Page } from '@playwright/test';

export class InventoryPage {
  constructor(private page: Page) {}

  async adicionarPrimeiroProduto() {
    await this.page.locator('.inventory_item button').first().click();
  }

  async irParaCarrinho() {
    await this.page.click('.shopping_cart_link');
  }
}
