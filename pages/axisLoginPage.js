import { expect } from '@playwright/test';
import { axisLoginLocators } from '../locators/axisSingupLocators.js';
import { axisData } from '../utils/testData.js';

/**
 * Axis RemitMoney Sign In page (https://qaonerxm.remit.in/#/signin).
 * Logs in with email + password, then verifies the OTP.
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
        this.otp = page.locator(axisLoginLocators.otp);
        this.verifyButton = page.locator(axisLoginLocators.verifyButton);
        this.helloUser = page.locator(axisLoginLocators.helloUser);

        // Consent notice popup (inside an iframe)
        this.consentDialog = page.locator(axisLoginLocators.consentDialog);
        this.consentFrame = page.frameLocator(axisLoginLocators.consentFrame);
        this.consentScrollToBottom = this.consentFrame.locator(axisLoginLocators.consentScrollToBottom);
        this.consentAcceptButton = this.consentFrame.locator(axisLoginLocators.consentAcceptButton);
    }

    /** Open the home page and click LOGIN. */
    async navigateToLoginPage() {
        await this.page.goto(axisData.baseUrl);
        await this.loginLink.click();
        await expect(this.page).toHaveURL(axisData.signinUrl);
        await expect(this.pageTitle).toHaveText('Welcome Back');
    }

    /** Type the email into the Email ID field. */
    async enterEmail(email) {
        await this.email.fill(email);
        await expect(this.email).toHaveValue(email);
    }

    /** Type the password into the Password field. */
    async enterPassword(password) {
        await this.password.fill(password);
        await expect(this.password).toHaveValue(password);
    }

    /**
     * Click the LOG IN button and wait for the OTP field.
     * If the consent popup shows up first, accept it.
     */
    async clickLoginButton() {
        await expect(this.loginButton).toBeEnabled();
        await this.loginButton.click();

        // Either the OTP field or the consent popup will appear
        await expect(this.otp.or(this.consentDialog)).toBeVisible({ timeout: 30000 });
        if (await this.consentDialog.isVisible()) {
            await this.acceptConsentNotice();
        }
        await expect(this.otp).toBeVisible({ timeout: 30000 });
    }

    /** In the consent popup: scroll to the bottom, then click Accept & Continue. */
    async acceptConsentNotice() {
        await this.consentScrollToBottom.click({ timeout: 30000 });
        await expect(this.consentAcceptButton).toBeEnabled();
        await this.consentAcceptButton.click();
    }

    /** Enter the OTP and click VERIFY ACCOUNT. */
    async verifyOtp(otp) {
        await this.otp.fill(otp);
        await expect(this.otp).toHaveValue(otp);
        await this.verifyButton.click();
    }

    /** Full login: email, password, OTP. Ends on the dashboard. */
    async login(email, password, otp = axisData.otp) {
        await this.enterEmail(email);
        await this.enterPassword(password);
        await this.clickLoginButton();
        await this.verifyOtp(otp);
        await expect(this.page).toHaveURL(axisData.dashboardUrl, { timeout: 30000 });
        await expect(this.helloUser).toContainText('Hello');
    }
}
