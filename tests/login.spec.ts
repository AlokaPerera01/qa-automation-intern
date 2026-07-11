/*import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { users } from '../fixtures/users';

test.describe('Login', () => {
  test('standard user can log in and lands on the products page', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await loginPage.login(users.standard.username, users.standard.password);

    // After a successful login, SauceDemo redirects to /inventory.html
    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.locator('.title')).toHaveText('Products');
  });
});*/

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { users, invalidPassword } from '../fixtures/users';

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
    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);
    await expect(page).toHaveURL(/inventory.html/);

    // Open the hamburger menu and click Logout
    await page.locator('#react-burger-menu-btn').click();
    await page.locator('#logout_sidebar_link').click();

    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(loginPage.loginButton).toBeVisible();
  });
});