
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { users, invalidPassword } from '../fixtures/users';
import { ProductsPage } from '../pages/ProductsPage';

test.describe('Login', () => {
  test('standard user can log in and lands on the products page', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await loginPage.login(users.standard.username, users.standard.password);

    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.locator('.title')).toHaveText('Products');
  });

  test('invalid password shows an error and does not log in', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await loginPage.login(users.standard.username, invalidPassword);

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(
      'Username and password do not match any user in this service'
    );
    // Still on the login page - didn't redirect anywhere
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });

  test('empty username and password shows a required-field error', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    // Click login without filling anything in
    await loginPage.loginButton.click();

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText('Username is required');
  });

 test('logout returns the user to the login page', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);
    await expect(page).toHaveURL(/inventory.html/);

    await productsPage.logout();

    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(loginPage.loginButton).toBeVisible();
  });
});