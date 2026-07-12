# Bug Report - SauceDemo (problem_user)

Tested by: Aloka Perera
Date: 2026-07-12
Environment: https://www.saucedemo.com, Chrome, logged in as `problem_user` / `secret_sauce`


**Bug 1: All product images are identical**
**Severity:** Low

**Steps to Reproduce:**
1. Log in as `problem_user`
2. Observe the product thumbnails on the Products page

**Expected:** Each product should display its own unique image (backpack, bike light, t-shirt, etc.)
**Actual:** Every product shows the same image.


**Bug 2: Sort dropdown does not reorder the product list**
**Severity:** Medium

**Steps to Reproduce:**
1. Log in as `problem_user`
2. On the Products page, open the sort dropdown (top right of product list)
3. Select any option, e.g. "Price (low to high)"

**Expected:** Product list reorders according to the selected option.
**Actual:** Dropdown opens and a selection can be made, but the product order does not change.


**Bug 3: Typing in checkout form fields overwrites the First Name field**
**Severity:** High

**Steps to Reproduce:**
1. Log in as `problem_user`
2. Add any item to cart, go to Cart → Checkout
3. Click the **First Name** field, type "Aloka"
4. Click the **Last Name** field, type "Perera"

**Expected:** "Aloka" remains in First Name, "Perera" appears in Last Name.
**Actual:** Typing "Perera" into the Last Name field clears/replaces the First Name field's contents instead — text entered anywhere is redirected into the First Name field, so Last Name never actually holds its own value. This blocks entering valid, correct checkout information.


**Bug 4: "About" link leads to a broken page**
**Severity:** Low

**Steps to Reproduce:**
1. Log in as `problem_user`
2. Open the hamburger menu (top left)
3. Click "About"

**Expected:** Navigates to the Sauce Labs website (or a valid informational page).
**Actual:** Navigates to a page that returns a "page not found" error.


**Bug 5: "Reset App State" does not reset the application**
**Severity:** Medium

**Steps to Reproduce:**
1. Log in as `problem_user`
2. Add one or more items to the cart
3. Open the hamburger menu → click "Reset App State"
4. Observe the cart badge / cart contents

**Expected:** Cart is emptied and app returns to its default state.
**Actual:** Cart badge/contents remain unchanged after reset.


**Bug 6: Product price differs between product page and cart**
**Severity:** High

**Steps to Reproduce:**
1. Log in as `problem_user`
2. Add a product to the cart, noting its listed price
3. Click into that product's detail page again
4. Compare the price shown on the detail page to the price shown in the cart

**Expected:** Price should be identical everywhere it's displayed for the same product.
**Actual:** The price shown changes between views, so the cart/detail page price doesn't match.

**Bug 7: Clicking a product title opens a mismatched product**
**Severity:** High

**Steps to Reproduce:**
1. Log in as `problem_user`
2. On the Products page, click the title of any product (e.g. "Sauce Labs Bike Light")

**Expected:** Navigates to the detail page for that same product.
**Actual:** Navigates to the detail page of a different, unrelated product.


*Summary*
7 bugs found during a ~30 minute exploratory session with `problem_user`. Notably, several issues (Bug 3, Bug 6, Bug 7) affect core purchase-flow accuracy - a user could unintentionally submit wrong checkout details or be misled about which product/price they're buying, which would be considered release-blocking in a real e-commerce context.
