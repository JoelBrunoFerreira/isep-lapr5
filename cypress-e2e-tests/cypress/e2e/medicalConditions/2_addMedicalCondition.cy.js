describe('Add Medical Condition', () => {
  it('passes', () => {
    cy.visit('/');

    // Log in
    cy.get('.btn-outline-light').click();
    cy.get('#email').type('admin@superbook.pt');
    cy.get('#password').type('Pa$$word2425');
    cy.get('.btn-success').click();

    // Navigate to the page
    cy.get(':nth-child(6) > [data-bs-toggle="collapse"] > .bi').click();
    cy.get('#rooms-submenu > .nav > :nth-child(3) > .nav-link').click();

    // Open the "Add Medical Condition" modal
    cy.get('.mb-3 > .btn').click();

    // Fill in the form
    cy.get(':nth-child(1) > .form-control').type('NEW.003');
    cy.get('.modal-body > :nth-child(2) > .form-control').type('New Medical Condition');
    cy.get(':nth-child(3) > .form-control').type('Testing Medical Condition with Cypress');
    cy.get(':nth-child(4) > .form-control').type('Pass');

    // Submit the form
    cy.get('.btn-primary').click();

  });
});
