import { test, expect } from '@playwright/test';

test('SauceDemo homepage loads and shows the login form', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await expect(page.locator('#login-button')).toBeVisible();
});