// Shared test data for all page objects and specs.

// Sauce Demo login - https://www.saucedemo.com/
export const loginData = {
    validUsername: 'standard_user',
    validPassword: 'secret_sauce',
    baseUrl: 'https://www.saucedemo.com/'
}

// Sauce Demo checkout form details
export const checkoutData = {
    firstName: 'Omkar',
    lastName: 'Madav',
    postalCode: '400001'
}

// Axis RemitMoney (QA) login credentials
export const axisLoginData = {
    // Existing account used by the login test
    loginEmail: 'testuserchf05@yopmail.com',
    loginPassword: 'Password@1',
}

// Axis Bank RemitMoney (QA) - https://qaonerxm.remit.in/#/
export const axisData = {
    baseUrl: 'https://qaonerxm.remit.in/#/',
    signinUrl: 'https://qaonerxm.remit.in/#/signin',
    signupUrl: 'https://qaonerxm.remit.in/#/signup',
    dashboardUrl: 'https://qaonerxm.remit.in/#/dashboard',
    otp: '123456',

    // Details used by the signup test (email + mobile are generated per run)
    signup: {
        country: 'Eurozone',
        eurozoneCountry: 'France',   // required only when country is Eurozone
        axisAccountHolder: 'No',     // asked only when country is Eurozone
        name: 'Omkar Test User',
        password: 'Test@12345',
        citizenship: 'Indian'
    }
}