class LoginPage {
    getUsernameInput() {
        return cy.get('input[name="username"]');
    }

    getPasswordInput() {
        return cy.get('input[name="password"]');
    }

    getLoginButton() {
        return cy.get('button[type="submit"]');
    }

    getErrorMessage() {
        return cy.get('.oxd-alert-content-text');
    }

    getRequiredMessage() {
        return cy.get('.oxd-input-field-error-message');
    }
    
    getUserDropdown() {
        return cy.get('.oxd-userdropdown-tab');
    }

    getLogoutButton() {
        return cy.get('a[href="/web/index.php/auth/logout"]');
    }

    visit() {
        cy.visit('/web/index.php/auth/login');
    }

    fillUsername(username) {
        this.getUsernameInput().clear().type(username);
    }

    fillPassword(password) {
        this.getPasswordInput().clear().type(password);
    }

    clickLogin() {
        this.getLoginButton().click();
    }

    logout() {
        this.getUserDropdown().click();
        this.getLogoutButton().click();
    }
}

export default new LoginPage();
