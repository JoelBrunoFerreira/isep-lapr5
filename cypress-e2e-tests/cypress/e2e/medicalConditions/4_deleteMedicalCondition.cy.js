describe('Delete Medical Condition', () => {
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
  
      // Click the delete button on the medical condition
      cy.get(':nth-child(6) > .card > :nth-child(1) > .card-footer > .btn-danger').click();
  
      // Confirm deletion in the modal
      cy.get('.modal-footer > .btn-danger').click();
  
    });
  });
  