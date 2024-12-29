describe('Edit Medical Condition', () => {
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
  
      // Open the "Edit Medical Condition" modal
      cy.get(':nth-child(6) > .card > :nth-child(1) > .card-footer > .btn-warning').click();
  
      // Fill in the form
      cy.get('.modal-body > :nth-child(2) > .form-control').clear();
      cy.get('.modal-body > :nth-child(2) > .form-control').type('Updated Designation');
      cy.get(':nth-child(4) > .form-control').clear();
      cy.get(':nth-child(4) > .form-control').type('Still passing...')
  
      // Submit the form
      cy.get('.btn-primary').click();
  
    });
  });
  