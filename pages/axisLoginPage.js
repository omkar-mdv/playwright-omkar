import { expect } from '@playwright/test';
import { axisLoginLocators } from '../locators/axisLoginLocators';
import { axisData, axisLoginData } from '../utils/testData';

/**
 * Axis RemitMoney Sign In page (https://qaonerxm.remit.in/#/signin).
 * Logs an existing user in with email and password, then verifies the OTP.
 */
export class AxisLoginPage {

    /** Save the page and set up the sign in locators. */
    constructor(page) {
        this.page = page;

        this.loginLink = page.locator(axisLoginLocators.loginLink);
        this.pageTitle = page.locator(axisLoginLocators.pageTitle);
        this.email = page.locator(axisLoginLocators.email);
        this.password = page.locator(axisLoginLocators.password);
        this.loginButton = page.locator(axisLoginLocators.loginButton);
        this.otpInput = page.locator(axisLoginLocators.otpInput);
        this.verifyButton = page.locator(axisLoginLocators.verifyButton);
        this.helloUser = page.locator(axisLoginLocators.helloUser);
    }

    /**
     * Open the home page, click LOGIN and check the Sign In page is shown
     * (URL is the sign in URL and the title reads "Welcome Back").
     */
    async navigateToLoginPage() {
        await this.page.goto(axisData.baseUrl);
        await this.loginLink.click();
        await expect(this.page).toHaveURL(axisData.signinUrl);
        await expect(this.pageTitle).toHaveText('Welcome Back');
    }

    /**
     * Type the email into the login ID field and check it was filled.
     * @param {string} email - Registered email of the user.
     */
    async enterEmail(email) {
        await this.email.fill(email);
        await expect(this.email).toHaveValue(email);
    }

    /**
     * Type the password and check it was filled.
     * @param {string} password - Account password.
     */
    async enterPassword(password) {
        await this.password.fill(password);
        await expect(this.password).toHaveValue(password);
    }

    /** Click LOG IN and wait for the OTP screen (VERIFY ACCOUNT button) to appear. */
    async clickLoginButton() {
        await this.loginButton.click();
        await expect(this.verifyButton).toBeVisible();
    }

    /**
     * Enter the OTP and click VERIFY ACCOUNT.
     * @param {string} otp - One-time password (the QA environment accepts a fixed OTP).
     */
    async verifyOtp(otp) {
        await this.otpInput.fill(otp);
        await expect(this.otpInput).toHaveValue(otp);
        await this.verifyButton.click();
    }

    /**
     * Full login flow: email, password, LOG IN, OTP, then check the user lands on the dashboard.
     * Call navigateToLoginPage() first.
     * @param {string} email - Registered email of the user.
     * @param {string} password - Account password.
     * @param {string} otp - One-time password.
     */
    async login(email, password, otp) {
        await this.enterEmail(email);
        await this.enterPassword(password);
        await this.clickLoginButton();
        await this.verifyOtp(otp);
        await expect(this.page).toHaveURL(axisData.dashboardUrl);
    }
}