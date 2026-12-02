/**
 * Axis RemitMoney login tests.
 * An existing user logs in with email, password and OTP.
 */
import { test, expect } from '@playwright/test';
import { AxisLoginPage } from '../pages/axisLoginPage.js';
import { axisData } from '../utils/testData.js';

test('Verify existing user can log in with OTP', async ({ page }) => {
    test.setTimeout(90000);

    const loginPage = new AxisLoginPage(page);
    await loginPage.navigateToLoginPage();
    await loginPage.login(axisData.loginEmail, axisData.loginPassword);

    await expect(page).toHaveURL(axisData.dashboardUrl);
});
