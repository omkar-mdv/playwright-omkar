// Sign Up page - https://qaonerxm.remit.in/#/signup
export const axisSignupLocators = {
    signupLink: 'a.btn:has-text("SIGN UP")',
    pageTitle: 'h1.title',
    countryDropdown: '#country',
    eurozoneCountryDropdown: '#euro_country',
    eurozoneCountrySelect: '.ant-select:has(#euro_country)',
    dropdownOption: '.ant-select-dropdown:visible .ant-select-item-option',
    name: '#name',
    email: '#emailId',
    password: '#newPassword',
    mobilePhoneCode: '.ant-select:has(#mobilePhoneCode)',
    mobileNumber: '#mobileNo',
    // "Are you an Axis Bank account holder?" - shows only when country is Eurozone
    axisAccountHolderOption: '#isSameBank .ant-radio-wrapper',
    citizenshipOption: '.ant-radio-wrapper',
    receiveEmailCheckbox: '#recvMailChk',
    termsCheckbox: '#terms',
    consentCheckbox: '#consentChkBox',
    clearButton: 'button:has-text("CLEAR")',
    registerButton: 'button:has-text("REGISTER NOW")',

    // Axis Bank consent notice (shown in an iframe inside a modal)
    consentFrame: '.ant-modal iframe',
    consentScrollToBottom: '#page-scroll-to-bottom',
    consentAcceptButton: '#submitConsent',

    // OTP step
    otp: '#otp',
    verifyButton: 'button:has-text("VERIFY ACCOUNT")'
}

// Sign In page - https://qaonerxm.remit.in/#/signin
export const axisLoginLocators = {
    loginLink: 'a.btn:has-text("LOGIN")',
    pageTitle: 'h1.title',
    email: '#loginId',
    password: '#loginpassword',
    loginButton: 'button:has-text("LOG IN")',

    // Consent notice - shown on login only if the user has not accepted it yet
    consentDialog: '.ant-modal:has(iframe)',
    consentFrame: '.ant-modal iframe',
    consentScrollToBottom: '#page-scroll-to-bottom',
    consentAcceptButton: '#submitConsent',

    otp: '#otp',
    verifyButton: 'button:has-text("VERIFY ACCOUNT")',
    helloUser: 'h1.hello_user'
}
