import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('Fluxo de Compra', () => {

  test('Deve finalizar compra com sucesso', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.acessar();
    await loginPage.fazerLogin('standard_user', 'secret_sauce');

    await inventoryPage.adicionarPrimeiroProduto();
    await inventoryPage.irParaCarrinho();

    await checkoutPage.iniciarCheckout();
    await checkoutPage.preencherDados('Gislane', 'QA', '12345');
    await checkoutPage.finalizarCompra();

    await expect(checkoutPage.mensagemSucesso)
      .toHaveText('Thank you for your order!');
  });

});
