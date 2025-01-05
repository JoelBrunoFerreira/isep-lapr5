describe('Download Medical Record', () => {
  it('passes', () => {
    cy.visit('/');

    // Log in
    cy.get('.btn-outline-light').click();
    cy.get('#email').type('ff2@gmail.com');
    cy.get('#password').type('P@ssword012345');
    cy.get('.btn-success').click();

    cy.get('.px-3 > :nth-child(1) > .nav-link').click();
    cy.get('.mt-3 > .btn-primary').click();

    cy.get('div.d-flex > .btn').click();
  })
})