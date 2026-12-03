// Sign Up page - https://qaonerxm.remit.in/#/signup
export const axisSignupLocators = {
    signupLink: 'a.btn:has-text("SIGN UP")',                  // SIGN UP link on the home page
    pageTitle: 'h1.title',                                      // "Create Your Account" heading
    countryDropdown: '#country',                                // Sending country dropdown
    eurozoneCountryDropdown: '#euro_country',                   // Eurozone country input (Eurozone only)
    eurozoneCountrySelect: '.ant-select:has(#euro_country)',    // Wrapper that shows the chosen Eurozone country
    dropdownOption: '.ant-select-dropdown:visible .ant-select-item-option', // Options of whichever dropdown is open
    name: '#name',                                              // Full name
    email: '#emailId',                                          // Email ID
    password: '#newPassword',                                   // Password
    mobilePhoneCode: '.ant-select:has(#mobilePhoneCode)',       // Phone code, filled from the chosen country
    mobileNumber: '#mobileNo',                                  // Mobile number
    // "Are you an Axis Bank account holder?" - shows only when country is Eurozone
    axisAccountHolderOption: '#isSameBank .ant-radio-wrapper',
    citizenshipOption: '.ant-radio-wrapper',                    // Citizenship radios (filter by "Indian" / "Other")
    receiveEmailCheckbox: '#recvMailChk',                       // Opt in to emails (optional)
    termsCheckbox: '#terms',                                    // Terms & Conditions
    consentCheckbox: '#consentChkBox',                          // Axis Bank consent
    clearButton: 'button:has-text("CLEAR")',                    // Clears the form
    registerButton: 'button:has-text("REGISTER NOW")',          // Submits the form

    // Axis Bank consent notice (shown in an iframe inside a modal)
    consentFrame: '.ant-modal iframe',                          // The iframe itself
    consentScrollToBottom: '#page-scroll-to-bottom',            // Must be clicked before Accept is enabled
    consentAcceptButton: '#submitConsent',                      // "Accept & Continue"

    // OTP step
    otp: '#otp',                                                // OTP field
    verifyButton: 'button:has-text("VERIFY ACCOUNT")'           // Submits the OTP
}