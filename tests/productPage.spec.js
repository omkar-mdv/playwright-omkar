/**
 * Products page tests.
 * Checks the side menu options: About page and Logout.
 * Every test starts logged in (see beforeEach).
 */
import { test, expect } from "@playwright/test";
import { ProductPage } from "../pages/productPage";
import { loginData } from "../utils/testData";
import { LoginPage } from "../pages/loginPage";
import { loginLocators } from "../locators/loginLocators";
import { productPageLocators } from "../locators/productPageLocators";

test.describe("Product Page Validation", () => {

    let loginPage;
    let productPage;

    // Runs before every test: log in and confirm the products page is open
    test.beforeEach(async ({ page }) => {

        loginPage = new LoginPage(page);
        productPage = new ProductPage(page);

        await loginPage.navigateToLoginPage();

        await loginPage.login(
            loginData.validUsername,
            loginData.validPassword
        );

        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    });

    // Menu -> About should open the Sauce Labs site with its main heading
    test("Verify About Page", async ({ page }) => {
        await productPage.openAboutPage();
        await expect(page.locator(productPageLocators.heroHeading)).toHaveText("Verify AI-generated code at the pace it's written.");
    });

    // Menu -> Logout should return to the login page
    test("Verify Logout", async ({ page }) => {
        await productPage.logout();
        await expect(page.locator(loginLocators.loginButton)).toBeVisible();
    });
});
