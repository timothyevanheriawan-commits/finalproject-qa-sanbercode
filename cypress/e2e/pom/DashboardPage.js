class DashboardPage {
    // Selectors
    getDashboardHeader() {
        return cy.contains('h6', 'Dashboard');
    }

    getDirectoryMenu() {
        return cy.get('a[href="/web/index.php/directory/viewDirectory"]');
    }

    getDirectoryHeader() {
        return cy.contains('h6', 'Directory');
    }
    
    getEmployeeNameFilter() {
        return cy.get('input[placeholder="Type for hints..."]');
    }
    
    getSearchButton() {
        return cy.get('button[type="submit"]');
    }
    
    getJobTitleFilter() {
        return cy.get('.oxd-form-row .oxd-input-group').contains('.oxd-label', 'Job Title').parent().parent().find('.oxd-select-wrapper');
    }
    
    getLocationFilter() {
        return cy.get('.oxd-form-row .oxd-input-group').contains('.oxd-label', 'Location').parent().parent().find('.oxd-select-wrapper');
    }

    getResetButton() {
        return cy.get('button[type="reset"]');
    }
    
    getNoRecordsMessage() {
        return cy.contains('.oxd-text', 'No Records Found');
    }
    
    getGridCardView() {
        return cy.get('.oxd-grid-item.orangehrm-directory-card');
    }

    navigateToDirectory() {
        this.getDirectoryMenu().click();
    }

    selectDropdownOption(optionText) {
        cy.get('.oxd-select-option').contains(optionText).click({ force: true });
    }
}

export default new DashboardPage();