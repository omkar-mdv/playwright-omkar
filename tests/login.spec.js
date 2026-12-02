
/**
 * Login tests.
 * Checks that a valid user can log in and reach the products page.
 */
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage.js';
import { loginData } from '../utils/testData.js';

// Valid username + password should open the products (inventory) page
test('Verify successful login with valid credentials', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigateToLoginPage();

    await loginPage.login(
        loginData.validUsername,
        loginData.validPassword
    );

    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
});
