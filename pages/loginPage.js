import { expect } from '@playwright/test';
import { loginLocators } from '../locators/loginLocators.js';
import { loginData } from '../utils/testData.js';

/**
 * Login page (https://www.saucedemo.com/).
 * Opens the site and logs in with a username and password.
 */
export class LoginPage {

    /** Save the page and set up the login page locators. */
    constructor(page) {
        this.page = page;

        this.username = page.locator(loginLocators.username);
        this.password = page.locator(loginLocators.password);
        this.loginButton = page.locator(loginLocators.loginButton);
    }

    /** Open the login page using the base URL from testData. */
    async navigateToLoginPage() {
        await this.page.goto(loginData.baseUrl);
        await expect(this.page).toHaveURL(loginData.baseUrl);
        await expect(this.loginButton).toBeVisible();
    }

    /**
     * Type the username into the Username field and check it was filled.
     * @param {string} username - Sauce Demo username, e.g. standard_user.
     */
    async enterUsername(username) {
        await this.username.fill(username);
        await expect(this.username).toHaveValue(username);
    }

    /**
     * Type the password into the Password field and check it was filled.
     * @param {string} password - Account password.
     */
    async enterPassword(password) {
        await this.password.fill(password);
        await expect(this.password).toHaveValue(password);
    }

    /** Check the Login button is enabled, then click it. */
    async clickLoginButton() {
        await expect(this.loginButton).toBeEnabled();
        await this.loginButton.click();
    }

    /**
     * Full login: enter username and password, then click Login.
     * Call navigateToLoginPage() first. Does not check where the app lands.
     * @param {string} username - Sauce Demo username.
     * @param {string} password - Account password.
     */
    async login(username, password) {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLoginButton();
    }
}