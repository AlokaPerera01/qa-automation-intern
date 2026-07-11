import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { users } from '../fixtures/users';

test.describe('Purchase flow', () => {
  test('user can log in, add items, checkout, and see confirmation', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // --- Login ---
    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);
    await expect(page).toHaveURL(/inventory.html/);

    // --- Add two products ---
    await productsPage.addProductToCart('Sauce Labs Backpack');
    await productsPage.addProductToCart('Sauce Labs Bike Light');

    // Cart badge reflects the count 
    await expect(productsPage.cartBadge).toHaveText('2');

    // Go to cart and confirm the right items are there 
    await productsPage.goToCart();
    const cartItemNames = await cartPage.getItemNames();
    expect(cartItemNames).toEqual(
      expect.arrayContaining(['Sauce Labs Backpack', 'Sauce Labs Bike Light'])
    );
    expect(cartItemNames).toHaveLength(2);

    // --- Checkout: fill in customer info ---
    await cartPage.checkout();
    await checkoutPage.fillInfo('Jane', 'Doe', '10100');

    // --- Order summary: correct items and totals ---
    const summaryItemNames = await checkoutPage.summaryItems
      .locator('.inventory_item_name')
      .allTextContents();
    expect(summaryItemNames).toEqual(
      expect.arrayContaining(['Sauce Labs Backpack', 'Sauce Labs Bike Light'])
    );

    // Prices are known/fixed on SauceDemo's demo data, so we can assert exact totals
    await expect(checkoutPage.itemTotal).toHaveText('Item total: $39.98');
await expect(checkoutPage.tax).toHaveText('Tax: $3.20');
await expect(checkoutPage.total).toHaveText('Total: $43.18');

    // Complete the order 
    await checkoutPage.finish();
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });
});