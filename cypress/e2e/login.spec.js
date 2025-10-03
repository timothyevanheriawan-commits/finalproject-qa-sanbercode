import LoginPage from './pom/LoginPage';
import DashboardPage from './pom/DashboardPage';

describe('Fungsionalitas Halaman Login', () => {
    beforeEach(() => {
        cy.clearCookies();
        cy.clearLocalStorage();
        
        LoginPage.visit();
    });
    context('Skenario Positif: Login dan Logout Berhasil', () => {
        it('TC-LOGIN-001: Berhasil login dengan kredensial valid (menggunakan intercept)', () => {
            cy.intercept('GET', '**/api/v2/dashboard/shortcuts').as('getShortcuts');

            LoginPage.fillUsername('Admin');
            LoginPage.fillPassword('admin123');
            LoginPage.clickLogin();

            cy.wait('@getShortcuts');
            DashboardPage.getDashboardHeader().should('be.visible');
        });

        it('TC-LOGIN-002: Berhasil melakukan login nyata tanpa intercept', () => {
            LoginPage.fillUsername('Admin');
            LoginPage.fillPassword('admin123');
            LoginPage.clickLogin();
            DashboardPage.getDashboardHeader().should('be.visible');
        });

        it('TC-LOGIN-003: Berhasil login dan kemudian melakukan logout', () => {
            cy.on('uncaught:exception', (err, runnable) => {
                if (err.message.includes("Cannot read properties of undefined (reading 'response')")) {
                    return false;
                }
            });

            LoginPage.fillUsername('Admin');
            LoginPage.fillPassword('admin123');
            LoginPage.clickLogin();
            DashboardPage.getDashboardHeader().should('be.visible');
            
            LoginPage.logout();
            cy.url().should('include', '/auth/login');
            LoginPage.getUsernameInput().should('be.visible');
        });
    });

    context('Skenario Negatif: Percobaan Login Gagal', () => {
        it('TC-LOGIN-004: Menampilkan pesan error dengan kredensial tidak valid', () => {
            LoginPage.fillUsername('invalidUser');
            LoginPage.fillPassword('invalidPass');
            LoginPage.clickLogin();
            LoginPage.getErrorMessage().should('have.text', 'Invalid credentials');
        });

        it('TC-LOGIN-005: Menampilkan pesan "Required" saat username kosong', () => {
            LoginPage.fillPassword('admin123');
            LoginPage.clickLogin();
            LoginPage.getRequiredMessage().should('contain.text', 'Required');
        });

        it('TC-LOGIN-006: Menampilkan pesan "Required" saat password kosong', () => {
            LoginPage.fillUsername('Admin');
            LoginPage.clickLogin();
            LoginPage.getRequiredMessage().should('contain.text', 'Required');
        });

        it('TC-LOGIN-007: Menampilkan pesan "Required" saat kedua field kosong', () => {
            LoginPage.clickLogin();
            LoginPage.getRequiredMessage().should('have.length', 2);
        });

        it('TC-LOGIN-008: Gagal login dengan username benar tetapi password salah', () => {
            LoginPage.fillUsername('Admin');
            LoginPage.fillPassword('wrongpassword');
            LoginPage.clickLogin();
            LoginPage.getErrorMessage().should('have.text', 'Invalid credentials');
        });
    });

    context('Skenario Validasi UI Halaman Login', () => {
        it('TC-LOGIN-009: Memastikan input password ter-masking (tipe password)', () => {
            LoginPage.getPasswordInput().should('have.attr', 'type', 'password');
        });

        it('TC-LOGIN-010: Link "Forgot your password?" terlihat dan berfungsi', () => {
            cy.get('.orangehrm-login-forgot-header').should('be.visible').and('contain', 'Forgot your password?').click();
            cy.url().should('include', '/auth/requestPasswordResetCode');
        });

        it('TC-LOGIN-011: Pengguna tidak bisa mengakses dashboard tanpa login (redirect)', () => {
            cy.visit('/web/index.php/dashboard/index');
            cy.url().should('include', '/auth/login');
        });
    });
});

