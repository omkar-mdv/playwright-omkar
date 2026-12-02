import { Page } from '@playwright/test';
import { productPageLocators } from "../locators/productPageLocators";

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
        await this.page.click(productPageLocators.aboutLink);
    }

    /** Open the side menu and click "Logout". */
    async logout() {
        await this.page.click(productPageLocators.settingsIcon);
        await this.page.click(productPageLocators.logoutLink);
    }
}
