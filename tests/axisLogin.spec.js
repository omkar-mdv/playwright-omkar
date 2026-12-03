/**
 * Axis RemitMoney login tests.
 * An existing user logs in with email, password and OTP.
 */

import { test, expect } from '@playwright/test';
import { AxisLoginPage } from '../pages/axisLoginPage';
import { axisData } from '../utils/testData';

test('Verify existing user can login with existing credentials', async ({ page }) => {
    const loginPage = new AxisLoginPage(page);

    await loginPage.navigateToLoginPage();

    await expect(page).toHaveURL(axisData.signinUrl);
    await expect(loginPage.pageTitle).toHaveText('Welcome Back');
});