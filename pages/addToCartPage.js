import { Page } from '@playwright/test';
import { addToCartLocators } from '../locators/addToCartLocators.js';

/**
 * Cart and checkout flow.
 * Covers: add/remove product -> cart page -> checkout information
 * -> checkout overview -> order complete.
 * Product used: Sauce Labs Backpack.
 */
export class AddToCartPage {

    /** Save the page and set up the cart and checkout locators. */
    constructor(page) {
        this.page = page;

        // Products page
        this.addToCartButton = page.locator(addToCartLocators.addToCartButton);
        this.removeButton = page.locator(addToCartLocators.removeButton);
        this.shoppingCartLink = page.locator(addToCartLocators.shoppingCartLink);
        this.shoppingCartBadge = page.locator(addToCartLocators.shoppingCartBadge);

        // Cart page
        this.cartItem = page.locator(addToCartLocators.cartItem);
        this.cartItemName = page.locator(addToCartLocators.cartItemName);
        this.cartItemPrice = page.locator(addToCartLocators.cartItemPrice);
        this.continueShoppingButton = page.locator(addToCartLocators.continueShoppingButton);
        this.checkoutButton = page.locator(addToCartLocators.checkoutButton);

        // Checkout: Your Information
        this.firstNameInput = page.locator(addToCartLocators.firstNameInput);
        this.lastNameInput = page.locator(addToCartLocators.lastNameInput);
        this.postalCodeInput = page.locator(addToCartLocators.postalCodeInput);
        this.continueButton = page.locator(addToCartLocators.continueButton);
        this.errorMessage = page.locator(addToCartLocators.errorMessage);

        // Checkout: Overview
        this.totalLabel = page.locator(addToCartLocators.totalLabel);
        this.finishButton = page.locator(addToCartLocators.finishButton);

        // Checkout: Complete
        this.orderConfirmationHeader = page.locator(addToCartLocators.orderConfirmationHeader);
        this.backHomeButton = page.locator(addToCartLocators.backHomeButton);
    }

    /** Click "Add to cart" for the product. */
    async addProductToCart() {
        await this.addToCartButton.click();
    }

    /** Click "Remove" (works on the products page and the cart page). */
    async removeProductFromCart() {
        await this.removeButton.click();
    }

    /** Click the cart icon to open the cart page. */
    async openCart() {
        await this.shoppingCartLink.click();
    }

    /** On the cart page, click "Continue Shopping" to go back to products. */
    async clickContinueShopping() {
        await this.continueShoppingButton.click();
    }

    /** On the cart page, click "Checkout". */
    async clickCheckout() {
        await this.checkoutButton.click();
    }

    /**
     * Type the first name on the checkout form.
     * @param {string} firstName - First name ("" leaves it empty).
     */
    async enterFirstName(firstName) {
        await this.firstNameInput.fill(firstName);
    }

    /**
     * Type the last name on the checkout form.
     * @param {string} lastName - Last name ("" leaves it empty).
     */
    async enterLastName(lastName) {
        await this.lastNameInput.fill(lastName);
    }

    /**
     * Type the postal code on the checkout form.
     * @param {string} postalCode - Postal code ("" leaves it empty).
     */
    async enterPostalCode(postalCode) {
        await this.postalCodeInput.fill(postalCode);
    }

    /** Click "Continue" on the checkout form. */
    async clickContinue() {
        await this.continueButton.click();
    }

    /**
     * Fill the checkout form and click Continue.
     * Pass "" for a field to leave it empty (used for error tests).
     * @param {string} firstName - First name.
     * @param {string} lastName - Last name.
     * @param {string} postalCode - Postal code.
     */
    async fillCheckoutInformation(firstName, lastName, postalCode) {
        await this.enterFirstName(firstName);
        await this.enterLastName(lastName);
        await this.enterPostalCode(postalCode);
        await this.clickContinue();
    }

    /** Click "Finish" on the overview page to place the order. */
    async clickFinish() {
        await this.finishButton.click();
    }

    /** Click "Back Home" after the order is complete. */
    async clickBackHome() {
        await this.backHomeButton.click();
    }

    /** Add product -> open cart -> click Checkout (stops on the information form). */
    async goToCheckoutInformation() {
        await this.addProductToCart();
        await this.openCart();
        await this.clickCheckout();
    }

    /**
     * Full flow: add product, checkout, fill details and click Finish.
     * @param {string} firstName - First name.
     * @param {string} lastName - Last name.
     * @param {string} postalCode - Postal code.
     */
    async completeOrder(firstName, lastName, postalCode) {
        await this.goToCheckoutInformation();
        await this.fillCheckoutInformation(firstName, lastName, postalCode);
        await this.clickFinish();
    }
}