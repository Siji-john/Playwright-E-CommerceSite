import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('E-Commerce End-to-End Flow', () => {

  test('User can complete purchase', async ({ page }) => {
    const login = new LoginPage(page);
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);
    const checkout = new CheckoutPage(page);

    await login.login('standard_user', 'secret_sauce');

    await inventory.addFirstItemToCart();
    await inventory.goToCart();

    await cart.checkout();
    await checkout.fillDetails('John', 'Doe', '12345');
    await checkout.finishOrder();

    await expect(checkout.successMsg).toHaveText(/Thank you for your order/i);
  });

  test('Invalid login should fail', async ({ page }) => {
    const login = new LoginPage(page);

    await login.login('wrong_user', 'wrong_pass');

    const error = page.locator('[data-test="error"]');
    await expect(error).toBeVisible();
  });

});