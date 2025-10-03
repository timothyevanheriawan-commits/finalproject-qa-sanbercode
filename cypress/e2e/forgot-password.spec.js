import LoginPage from './pom/LoginPage';
import ForgotPasswordPage from './pom/ForgotPasswordPage';

describe('Fungsionalitas Lupa Password', () => {
    beforeEach(() => {
        LoginPage.visit();
        ForgotPasswordPage.clickForgotPassword();
    });

    context('Skenario Positif', () => { 
        it('TC-FORGOT-001: Berhasil meminta link reset password (menggunakan API nyata)', () => {
            ForgotPasswordPage.fillUsername('Admin');
            ForgotPasswordPage.clickResetPassword();
            ForgotPasswordPage.getSuccessMessageTitle().should('contain.text', 'Reset Password link sent successfully');
        });
    });

    context('Skenario Negatif', () => {
        it('TC-FORGOT-002: Menampilkan pesan "Required" jika username kosong', () => {
            ForgotPasswordPage.clickResetPassword();
            LoginPage.getRequiredMessage().should('contain.text', 'Required');
        });

        it('TC-FORGOT-003: Mencoba reset password dengan username yang tidak ada', () => {
            ForgotPasswordPage.fillUsername('NonExistentUser12345');
            ForgotPasswordPage.clickResetPassword();
            ForgotPasswordPage.getSuccessMessageTitle().should('contain.text', 'Reset Password link sent successfully');
        });
    });

    context('Skenario Validasi UI dan Navigasi', () => {
        it('TC-FORGOT-004: Tombol "Cancel" berhasil mengembalikan ke halaman login', () => {
            cy.get('button[type="button"]').contains('Cancel').click();
            cy.url().should('include', '/auth/login');
            LoginPage.getUsernameInput().should('be.visible');
        });

        it('TC-FORGOT-005: Judul halaman dan teks instruksi sudah benar', () => {
            cy.get('.orangehrm-forgot-password-title').should('contain.text', 'Reset Password'); 
        });
    });

    context('Skenario Interaksi dan Validasi Data', () => {

        it('TC-FORGOT-006: Form berhasil terkirim dengan menekan tombol Enter', () => {
            ForgotPasswordPage.fillUsername('Admin').type('{enter}');
            
            ForgotPasswordPage.getSuccessMessageTitle().should('contain.text', 'Reset Password link sent successfully');
        });

        it('TC-FORGOT-007: Input field memiliki placeholder text yang benar', () => {
            ForgotPasswordPage.getUsernameInput().should('have.attr', 'placeholder', 'Username');
        });

        it('TC-FORGOT-008: Sistem berhasil menangani username dengan spasi di awal/akhir', () => {
            ForgotPasswordPage.fillUsername('  Admin  '); 
            ForgotPasswordPage.clickResetPassword();

            ForgotPasswordPage.getSuccessMessageTitle().should('contain.text', 'Reset Password link sent successfully');
        });

        it('TC-FORGOT-009: Pengecekan username tidak bersifat case-sensitive', () => {
            ForgotPasswordPage.fillUsername('admin');
            ForgotPasswordPage.clickResetPassword();

            ForgotPasswordPage.getSuccessMessageTitle().should('contain.text', 'Reset Password link sent successfully');
        });

        it('TC-FORGOT-010: Tombol "Reset Password" dapat diklik dan terlihat', () => {
            ForgotPasswordPage.getResetPasswordButton()
                .should('be.visible')
                .and('be.enabled');
        });
    });
});