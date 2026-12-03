// Sign In page - https://qaonerxm.remit.in/#/signin
export const axisLoginLocators = {
    loginLink: 'a.btn:has-text("LOGIN")',            // LOGIN link on the home page
    pageTitle: 'h1.title',                           // "Welcome Back" heading
    email: '#loginId',                               // Email / login ID field
    password: '#loginpassword',                      // Password field
    loginButton: 'button:has-text("LOG IN")',        // Submits email + password
    otpInput: '#otp',                                // OTP field on the verify screen
    verifyButton: 'button:has-text("VERIFY ACCOUNT")', // Submits the OTP
    helloUser: 'h1.hello_user'                       // Greeting shown on the dashboard after login
}