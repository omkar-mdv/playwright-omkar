// Sauce Demo cart and checkout pages (product: Sauce Labs Backpack)
export const addToCartLocators = {
    // Products page
    addToCartButton: '#add-to-cart-sauce-labs-backpack',      // "Add to cart" for the backpack
    removeButton: '#remove-sauce-labs-backpack',              // "Remove" (products page and cart page)
    shoppingCartLink: '[data-test="shopping-cart-link"]',     // Cart icon in the header
    shoppingCartBadge: '[data-test="shopping-cart-badge"]',   // Item count on the cart icon

    // Cart page
    cartItem: '[data-test="inventory-item"]',                 // One row per product in the cart
    cartItemName: '[data-test="inventory-item-name"]',        // Product name in the cart
    cartItemPrice: '[data-test="inventory-item-price"]',      // Product price in the cart
    continueShoppingButton: '#continue-shopping',             // Back to the products page
    checkoutButton: '#checkout',                              // Starts checkout

    // Checkout: Your Information
    firstNameInput: '#first-name',
    lastNameInput: '#last-name',
    postalCodeInput: '#postal-code',
    continueButton: '#continue',                              // Goes to the overview page
    errorMessage: '[data-test="error"]',                      // Error shown when a field is empty

    // Checkout: Overview
    totalLabel: '[data-test="total-label"]',                  // "Total: $xx.xx" (price + tax)
    finishButton: '#finish',                                  // Places the order

    // Checkout: Complete
    orderConfirmationHeader: '[data-test="complete-header"]', // "Thank you for your order!"
    backHomeButton: '#back-to-products'                       // Back to the products page
}
