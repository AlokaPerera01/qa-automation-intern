import { Page, Locator } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly pageTitle: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;
  readonly menuButton: Locator;
  readonly logoutLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageTitle = page.locator('.title');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('#logout_sidebar_link');
  }

  // SauceDemo builds each add-to-cart button's id from the product name,
  // e.g. "Sauce Labs Backpack" -> #add-to-cart-sauce-labs-backpack
  addToCartButton(productName: string): Locator {
    const slug = productName.toLowerCase().replace(/\s+/g, '-');
    return this.page.locator(`#add-to-cart-${slug}`);
  }

  async addProductToCart(productName: string) {
    await this.addToCartButton(productName).click();
  }

  async getCartBadgeCount(): Promise<number> {
    // The badge element disappears entirely when the cart is empty,
    // so check it exists before reading its text - avoids a crash.
    if ((await this.cartBadge.count()) === 0) return 0;
    return Number(await this.cartBadge.textContent());
  }

  async goToCart() {
    await this.cartLink.click();
  }

  async logout() {
    await this.menuButton.click();
    await this.logoutLink.click();
  }
}