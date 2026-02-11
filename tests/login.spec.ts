import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Fluxo de navegação', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.acessar();
  await loginPage.fazerLogin('standard_user', 'secret_sauce');

  await expect(page.locator('.inventory_list')).toBeVisible();
});
