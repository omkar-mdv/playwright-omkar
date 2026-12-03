/**
 * Axis RemitMoney sign up tests.
 * Registers a brand new user, then logs in with it.
 */
import { test, expect } from '@playwright/test';
import { AxisSignupPage } from '../pages/axisSignupPage.js';
import { AxisLoginPage } from '../pages/axisLoginPage.js';
import { axisData } from '../utils/testData.js';

/**
 * Build sign up details from axisData.signup with a unique email and mobile number
 * (both must be unique for every run, so they come from the current timestamp).
 * @returns {object} User details for AxisSignupPage.signup().
 */
function createNewUser() {
    const id = Date.now();
    return {
        ...axisData.signup,
        // Short unique email, e.g. ommi4k2x9b@yopmail.com (timestamp in base 36)
        email: `om${id.toString(36)}@yopmail.com`,
        mobile: '20255' + String(id).slice(-5)
    };
}

test('Verify new user can sign up and then log in', async ({ page }) => {
    test.setTimeout(120000);
    const user = createNewUser();

    const signupPage = new AxisSignupPage(page);
    await signupPage.navigateToSignupPage();
    await signupPage.signup(user);

    // After sign up the app opens the Sign In page
    const loginPage = new AxisLoginPage(page);
    await loginPage.login(user.email, user.password);

    await expect(page).toHaveURL(axisData.dashboardUrl);
});
