describe('Add Allergies', () => {

    let url = 'http://localhost:5173/';
    let user = 'D202400001@superbook.com';
    let password = 'Pa$$w0rd1234';
    let room = 1;
    let dateTime = '2024-01-30T10:30';

    it('passes', () => {
        cy.visit(url);
        cy.get('.btn-outline-light').click();
        cy.get('#email').type(user);
        cy.get('#password').type(password);
        cy.get('.btn-success').click();
        cy.get(':nth-child(5) > .nav-link').click();
        cy.get('.card-header').should('have.length.greaterThan', 0);
        cy.get('.card-header').should('have.text', 'Room: ' + room);
    })
})