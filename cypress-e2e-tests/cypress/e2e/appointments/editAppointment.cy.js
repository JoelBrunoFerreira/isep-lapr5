describe('Add Allergies', () => {

    let url = 'http://localhost:5173/';
    let user = 'D202400001@superbook.com';
    let password = 'Pa$$w0rd1234';
    let room = 2;
    let dateTime = '2024-02-28T11:30';

    it('passes', () => {
        cy.visit(url);
        cy.get('.btn-outline-light').click();
        cy.get('#email').type(user);
        cy.get('#password').type(password);
        cy.get('.btn-success').click();
        cy.get(':nth-child(5) > .nav-link').click();
        cy.get('.btn-warning').click();
        cy.get(':nth-child(2) > .form-control').clear().type(room);
        cy.get('#editDateTime').type(dateTime);
        cy.get('form > .btn-success').click();

        cy.get('.card-header').should('have.length.greaterThan', 0);
        cy.get('.card-header').should('have.text', 'Room: ' + room);
    })
})