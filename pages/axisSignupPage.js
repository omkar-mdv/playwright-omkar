import { expect } from '@playwright/test';
import { axisSignupLocators } from '../locators/axisSingupLocators.js';
import { axisData } from '../utils/testData.js';

/**
 * Axis RemitMoney Sign Up page (https://qaonerxm.remit.in/#/signup).
 * Fills the registration form, accepts the consent notice and verifies the OTP.
 */
export class AxisSignupPage {

    /** Save the page and set up the sign up locators. */
    constructor(page) {
        this.page = page;

        this.signupLink = page.locator(axisSignupLocators.signupLink);
        this.pageTitle = page.locator(axisSignupLocators.pageTitle);
        this.countryDropdown = page.locator(axisSignupLocators.countryDropdown);
        this.eurozoneCountryDropdown = page.locator(axisSignupLocators.eurozoneCountryDropdown);
        this.eurozoneCountrySelect = page.locator(axisSignupLocators.eurozoneCountrySelect);
        this.dropdownOption = page.locator(axisSignupLocators.dropdownOption);
        this.name = page.locator(axisSignupLocators.name);
        this.email = page.locator(axisSignupLocators.email);
        this.password = page.locator(axisSignupLocators.password);
        this.mobilePhoneCode = page.locator(axisSignupLocators.mobilePhoneCode);
        this.mobileNumber = page.locator(axisSignupLocators.mobileNumber);
        this.axisAccountHolderOption = page.locator(axisSignupLocators.axisAccountHolderOption);
        this.citizenshipOption = page.locator(axisSignupLocators.citizenshipOption);
        this.termsCheckbox = page.locator(axisSignupLocators.termsCheckbox);
        this.consentCheckbox = page.locator(axisSignupLocators.consentCheckbox);
        this.registerButton = page.locator(axisSignupLocators.registerButton);

        // The Axis Bank consent notice is shown inside an iframe
        this.consentFrame = page.frameLocator(axisSignupLocators.consentFrame);
        this.consentScrollToBottom = this.consentFrame.locator(axisSignupLocators.consentScrollToBottom);
        this.consentAcceptButton = this.consentFrame.locator(axisSignupLocators.consentAcceptButton);

        this.otp = page.locator(axisSignupLocators.otp);
        this.verifyButton = page.locator(axisSignupLocators.verifyButton);
    }

    /**
     * Open the home page, click SIGN UP and check the Sign Up page is shown
     * (URL is the sign up URL and the title reads "Create Your Account").
     */
    async navigateToSignupPage() {
        await this.page.goto(axisData.baseUrl);
        await this.signupLink.click();
        await expect(this.page).toHaveURL(axisData.signupUrl);
        await expect(this.pageTitle).toHaveText('Create Your Account');
    }

    /**
     * Pick the sending country and check the mobile code changed to match it.
     * @param {string} country - Country name as shown in the dropdown, e.g. "Eurozone".
     */
    async selectCountry(country) {
        await this.countryDropdown.click();
        await this.dropdownOption.filter({ hasText: country }).click();
        await expect(this.mobilePhoneCode).toContainText(country);
    }

    /**
     * Pick the Eurozone country (this field only shows when country is Eurozone).
     * @param {string} eurozoneCountry - Country name, e.g. "France".
     */
    async selectEurozoneCountry(eurozoneCountry) {
        await this.eurozoneCountryDropdown.click();
        await this.dropdownOption.filter({ hasText: eurozoneCountry }).click();
        await expect(this.eurozoneCountrySelect).toContainText(eurozoneCountry);
    }

    /**
     * Type the full name.
     * @param {string} name - Full name of the user.
     */
    async enterName(name) {
        await this.name.fill(name);
        await expect(this.name).toHaveValue(name);
    }

    /**
     * Type the email id.
     * @param {string} email - Email; must not be registered already.
     */
    async enterEmail(email) {
        await this.email.fill(email);
        await expect(this.email).toHaveValue(email);
    }

    /**
     * Type the password.
     * @param {string} password - New account password.
     */
    async enterPassword(password) {
        await this.password.fill(password);
        await expect(this.password).toHaveValue(password);
    }

    /**
     * Type the 10 digit mobile number.
     * @param {string} mobile - Mobile number; must not be registered already.
     */
    async enterMobileNumber(mobile) {
        await this.mobileNumber.fill(mobile);
        await expect(this.mobileNumber).toHaveValue(mobile);
    }

    /**
     * Answer "Are you an Axis Bank account holder?" (Eurozone only).
     * @param {string} answer - "Yes" or "No".
     */
    async selectAxisAccountHolder(answer) {
        const option = this.axisAccountHolderOption.filter({ hasText: answer });
        await option.click();
        await expect(option.locator('input')).toBeChecked();
    }

    /**
     * Choose citizenship.
     * @param {string} citizenship - "Indian" or "Other".
     */
    async selectCitizenship(citizenship) {
        const option = this.citizenshipOption.filter({ hasText: citizenship });
        await option.click();
        await expect(option.locator('input')).toBeChecked();
    }

    /** Tick Terms & Conditions and the Axis Bank consent checkbox. */
    async acceptTerms() {
        await this.termsCheckbox.check();
        await this.consentCheckbox.check();
        await expect(this.termsCheckbox).toBeChecked();
        await expect(this.consentCheckbox).toBeChecked();
    }

    /** Check REGISTER NOW is enabled (form is valid), then click it. */
    async clickRegister() {
        await expect(this.registerButton).toBeEnabled();
        await this.registerButton.click();
    }

    /**
     * In the consent popup: scroll to the bottom, then click Accept & Continue.
     * Waits up to 30s because the iframe can be slow to load.
     */
    async acceptConsentNotice() {
        await this.consentScrollToBottom.click({ timeout: 30000 });
        await expect(this.consentAcceptButton).toBeEnabled();
        await this.consentAcceptButton.click();
    }

    /**
     * Wait for the OTP screen (up to 30s), enter the OTP and click VERIFY ACCOUNT.
     * @param {string} otp - One-time password (the QA environment accepts a fixed OTP).
     */
    async verifyOtp(otp) {
        await expect(this.otp).toBeVisible({ timeout: 30000 });
        await this.otp.fill(otp);
        await expect(this.otp).toHaveValue(otp);
        await this.verifyButton.click();
    }

    /**
     * Full sign up. `user` needs: country, name, email, password, mobile, citizenship.
     * If country is Eurozone, `user.eurozoneCountry` is also needed.
     * After a successful sign up the app redirects to the Sign In page.
     * @param {object} user - Sign up details (see above), e.g. axisData.signup plus email and mobile.
     * @param {string} [otp=axisData.otp] - One-time password.
     */
    async signup(user, otp = axisData.otp) {
        await this.selectCountry(user.country);
        if (user.country === 'Eurozone') {
            await this.selectEurozoneCountry(user.eurozoneCountry);
        }
        await this.enterName(user.name);
        await this.enterEmail(user.email);
        await this.enterPassword(user.password);
        await this.enterMobileNumber(user.mobile);
        if (user.country === 'Eurozone') {
            await this.selectAxisAccountHolder(user.axisAccountHolder);
        }
        await this.selectCitizenship(user.citizenship);
        await this.acceptTerms();
        await this.clickRegister();
        await this.acceptConsentNotice();
        await this.verifyOtp(otp);
        await expect(this.page).toHaveURL(axisData.signinUrl, { timeout: 30000 });
    }
}
