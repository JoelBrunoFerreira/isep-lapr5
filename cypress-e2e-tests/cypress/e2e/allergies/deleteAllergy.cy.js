describe('Delete Allergies', () => {
  it('passes', () => {
    cy.visit('http://localhost:5173/');
    cy.get('.btn-outline-light').click();
    cy.get('#email').type('A202400001@superbook.com');
    cy.get('#password').type('Pa$$w0rd1234');
    cy.get('.btn-success').click();
    cy.get(':nth-child(6) > [data-bs-toggle="collapse"] > .bi').click();
    cy.get(':nth-child(6) > #rooms-submenu > .nav > :nth-child(2) > .nav-link').click();
    cy.get(':nth-child(4) > .card > .card-footer > .btn-danger').click();

  })
})