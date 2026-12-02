import { expect } from '@playwright/test';
import { productPageLocators } from "../locators/productPageLocators";
import { loginLocators } from "../locators/loginLocators";

/**
 * Products page (shown after login).
 * Handles the side menu: opening the About page and logging out.
 */
export class ProductPage {

    /** Save the page so the methods below can use it. */
    constructor(page) {
        this.page = page;
    }

    /** Open the side menu and click "About". */
    async openAboutPage() {
        await this.page.click(productPageLocators.settingsIcon);
        await expect(this.page.locator(productPageLocators.aboutLink)).toBeVisible();
        await this.page.click(productPageLocators.aboutLink);
        await expect(this.page).toHaveURL(/saucelabs\.com/);
    }

    /** Open the side menu and click "Logout". */
    async logout() {
        await this.page.click(productPageLocators.settingsIcon);
        await expect(this.page.locator(productPageLocators.logoutLink)).toBeVisible();
        await this.page.click(productPageLocators.logoutLink);
        await expect(this.page.locator(loginLocators.loginButton)).toBeVisible();
    }
}
