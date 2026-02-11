import { Page } from '@playwright/test';

export class CheckoutPage {
  constructor(private page: Page) {}

  async iniciarCheckout() {
    await this.page.click('#checkout');
  }

  async preencherDados(nome: string, sobrenome: string, cep: string) {
    await this.page.fill('#first-name', nome);
    await this.page.fill('#last-name', sobrenome);
    await this.page.fill('#postal-code', cep);
    await this.page.click('#continue');
  }

  async finalizarCompra() {
    await this.page.click('#finish');
  }

  get mensagemSucesso() {
    return this.page.locator('.complete-header');
  }
}
