class ForgotPasswordPage {
    getForgotPasswordLink() {
        return cy.get('.orangehrm-login-forgot-header');
    }

    getUsernameInput() {
        return cy.get('input[name="username"]');
    }

    getResetPasswordButton() {
        return cy.get('button[type="submit"]');
    }

    getSuccessMessageTitle() {
        return cy.get('.oxd-text--h6');
    }

    clickForgotPassword() {
        this.getForgotPasswordLink().click();
    }

    fillUsername(username) {
        this.getUsernameInput().type(username);
    }

    clickResetPassword() {
        this.getResetPasswordButton().click();
    }

     fillUsername(username) {
        return this.getUsernameInput().clear().type(username);
    }

    fillPassword(password) {
        return this.getPasswordInput().clear().type(password);
    }
}

export default new ForgotPasswordPage();