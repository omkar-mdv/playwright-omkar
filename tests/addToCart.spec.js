/**
 * Add to cart and checkout tests.
 * Covers the cart badge, cart page, checkout form errors,
 * price summary and order completion for the Sauce Labs Backpack.
 * Every test starts logged in (see beforeEach).
 */
import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/loginPage";
import { AddToCartPage } from "../pages/addToCartPage";
import { loginData, checkoutData } from "../utils/testData";

test.describe("Add To Cart and Checkout Validation", () => {

    let loginPage;
    let addToCartPage;

    // Runs before every test: log in
    test.beforeEach(async ({ page }) => {

        loginPage = new LoginPage(page);
        addToCartPage = new AddToCartPage(page);

        await loginPage.navigateToLoginPage();

        await loginPage.login(
            loginData.validUsername,
            loginData.validPassword
        );
    });

    // ---------- Products page ----------

    // Adding a product shows "1" on the cart icon and turns the button into "Remove"
    test("Verify cart badge count after adding product", async () => {
        await addToCartPage.addProductToCart();

        await expect(addToCartPage.shoppingCartBadge).toHaveText("1");
    });

    // Removing the product clears the badge and brings back "Add to cart"
    test("Verify product is removed from cart", async () => {
        await addToCartPage.addProductToCart();
        await addToCartPage.removeProductFromCart();

        await expect(addToCartPage.shoppingCartBadge).toBeHidden();
    });

    // ---------- Cart page ----------

    // Cart shows the correct product name and price
    test("Verify product details in cart", async () => {
        await addToCartPage.addProductToCart();
        await addToCartPage.openCart();

        await expect(addToCartPage.cartItemName).toHaveText("Sauce Labs Backpack");
        await expect(addToCartPage.cartItemPrice).toHaveText("$29.99");
    });

    // Removing from the cart page leaves the cart empty
    test("Verify remove product from cart page", async () => {
        await addToCartPage.addProductToCart();
        await addToCartPage.openCart();

        await addToCartPage.removeProductFromCart();

        await expect(addToCartPage.cartItem).toHaveCount(0);
    });

    // "Continue Shopping" goes back to the products page
    test("Verify continue shopping returns to products page", async ({ page }) => {
        await addToCartPage.addProductToCart();
        await addToCartPage.openCart();

        await addToCartPage.clickContinueShopping();

        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    });

    // ---------- Checkout form errors (one field left empty each time) ----------

    test("Verify error when first name is empty", async () => {
        await addToCartPage.goToCheckoutInformation();

        await addToCartPage.fillCheckoutInformation("", checkoutData.lastName, checkoutData.postalCode);

        await expect(addToCartPage.errorMessage).toHaveText("Error: First Name is required");
    });

    test("Verify error when last name is empty", async () => {
        await addToCartPage.goToCheckoutInformation();

        await addToCartPage.fillCheckoutInformation(checkoutData.firstName, "", checkoutData.postalCode);

        await expect(addToCartPage.errorMessage).toHaveText("Error: Last Name is required");
    });

    test("Verify error when postal code is empty", async () => {
        await addToCartPage.goToCheckoutInformation();

        await addToCartPage.fillCheckoutInformation(checkoutData.firstName, checkoutData.lastName, "");

        await expect(addToCartPage.errorMessage).toHaveText("Error: Postal Code is required");
    });

    // ---------- Checkout overview and order completion ----------

    // Overview page shows the correct total ($29.99 + $2.40 tax = $32.39)
    test("Verify checkout overview price summary", async () => {
        await addToCartPage.goToCheckoutInformation();

        await addToCartPage.fillCheckoutInformation(
            checkoutData.firstName,
            checkoutData.lastName,
            checkoutData.postalCode
        );

        await expect(addToCartPage.totalLabel).toHaveText("Total: $32.39");
    });

    // Placing the order shows the thank-you message
    test("Verify complete order", async () => {
        await addToCartPage.completeOrder(
            checkoutData.firstName,
            checkoutData.lastName,
            checkoutData.postalCode
        );

        await expect(addToCartPage.orderConfirmationHeader).toHaveText("Thank you for your order!");
    });

    // "Back Home" after the order returns to products, ready for a new order
    test("Verify back home after order completion", async ({ page }) => {
        await addToCartPage.completeOrder(
            checkoutData.firstName,
            checkoutData.lastName,
            checkoutData.postalCode
        );

        await addToCartPage.clickBackHome();

        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    });
});
