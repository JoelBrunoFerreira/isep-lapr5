describe('Add Medical Condition', () => {
  it('passes', () => {
    cy.visit('/');

    // Log in
    cy.get('.btn-outline-light').click();
    cy.get('#email').type('admin@superbook.pt');
    cy.get('#password').type('Pa$$word2425');
    cy.get('.btn-success').click();

    // Navigate to the page
    cy.get(':nth-child(7) > [data-bs-toggle="collapse"] > .bi').click();
    cy.get(':nth-child(7) > #rooms-submenu > .nav > :nth-child(1) > .nav-link').click();

    // Fill in the form
    cy.get(':nth-child(1) > .form-control').type('394594003');
    cy.get(':nth-child(2) > .form-control').type('Ophthalmology');
    cy.get(':nth-child(3) > .form-control').type('Diagnosis and treatment of eye conditions');

    // Submit the form
    cy.get('form > .btn').click();

  });
});
