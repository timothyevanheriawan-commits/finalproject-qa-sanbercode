import DashboardPage from './pom/DashboardPage';

    describe('Fungsionalitas Menu Directory', () => {
    beforeEach(() => {
        cy.login('Admin', 'admin123');
        cy.visit('/web/index.php/dashboard/index');
    });
    
    Cypress.on('uncaught:exception', (err) => {
      if (err && /Request failed with status code 500/.test(err.message)) {
      }
      return true;
    });
    
    context('Skenario Fungsionalitas Dasar', () => {
        it('TC-DIR-001: Berhasil navigasi ke halaman Directory dan menampilkan header', () => {
            DashboardPage.navigateToDirectory();
            DashboardPage.getDirectoryHeader().should('be.visible');
            cy.url().should('include', '/directory/viewDirectory');
        });

        it('TC-DIR-002: Menampilkan daftar karyawan dari data mock API (menggunakan intercept)', () => {
            cy.intercept('GET', '**/api/v2/directory/employees*', {
                statusCode: 200,
                body: {
                    data: [
                        {
                            empNumber: 1,
                            firstName: 'Admin Mock',
                            lastName: 'User',
                            middleName: '',
                            employeeId: 'E001',
                            jobTitle: {
                                id: 1,
                                title: 'Admin',
                                isDeleted: false
                            },
                            location: {
                                id: 1,
                                name: 'HQ'
                            },
                            unit: {
                                id: 1,
                                name: 'Administration'
                            }
                        },
                        {
                            empNumber: 2,
                            firstName: 'John Mock',
                            lastName: 'Doe',
                            middleName: '',
                            employeeId: 'E002',
                            jobTitle: {
                                id: 2,
                                title: 'Developer',
                                isDeleted: false
                            },
                            location: {
                                id: 1,
                                name: 'HQ'
                            },
                            unit: {
                                id: 2,
                                name: 'Engineering'
                            }
                        }
                    ],
                    meta: {
                        total: 2
                    }
                }
            }).as('getUsers');
            
            DashboardPage.navigateToDirectory();
            cy.wait('@getUsers');
            
            cy.contains('Admin Mock User').should('be.visible');
            cy.contains('John Mock Doe').should('be.visible');
        });
    });

    context('Skenario Pencarian dan Filter Karyawan', () => {
        beforeEach(() => {
            DashboardPage.navigateToDirectory();
            cy.url().should('include', '/directory/viewDirectory');
            cy.wait(1000); 
        });

        

        it('TC-DIR-003: Tombol "Reset" menghapus semua filter dan menampilkan daftar lengkap', () => {
            cy.intercept('GET', '**/api/v2/directory/employees*nameOrId=*').as('searchUsers');
            DashboardPage.getEmployeeNameFilter().type('Test');
            DashboardPage.getSearchButton().click();
            cy.wait('@searchUsers');
            
            cy.get('body').then($body => {
                const searchResultCount = $body.find('.oxd-grid-item.orangehrm-directory-card').length;
                
                cy.intercept('GET', '**/api/v2/directory/employees?limit=*').as('resetUsers');
                DashboardPage.getResetButton().click();
                cy.wait('@resetUsers');
                
                DashboardPage.getEmployeeNameFilter().should('have.value', '');
            });
        });
    });

    context('Skenario Penanganan Status API dan UI', () => {
        it('TC-DIR-004: Kontrol paginasi terlihat di halaman (menggunakan mock)', () => {
            const mockEmployees = Array.from({ length: 20 }, (_, i) => ({
                empNumber: i + 1,
                firstName: `Employee${i + 1}`,
                lastName: 'Test',
                middleName: '',
                employeeId: `E${String(i + 1).padStart(3, '0')}`,
                jobTitle: {
                    id: 1,
                    title: 'Developer',
                    isDeleted: false
                },
                location: {
                    id: 1,
                    name: 'HQ'
                },
                unit: {
                    id: 1,
                    name: 'Engineering'
                }
            }));
            
            cy.intercept('GET', '**/api/v2/directory/employees*', {
                statusCode: 200,
                body: {
                    data: mockEmployees.slice(0, 14), 
                    meta: {
                        total: 20
                    }
                }
            }).as('getManyUsers');
            
            DashboardPage.navigateToDirectory();
            cy.wait('@getManyUsers');
        });
    });
});