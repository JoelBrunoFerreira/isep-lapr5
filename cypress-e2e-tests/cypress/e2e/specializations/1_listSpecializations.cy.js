describe('List Medical Conditions', () => {
    it('passes', () => {
      cy.visit('/');
  
      // Log in
      cy.get('.btn-outline-light').click();
      cy.get('#email').type('admin@superbook.pt');
      cy.get('#password').type('Pa$$word2425');
      cy.get('.btn-success').click();
  
      // Navigate to the page
      cy.get(':nth-child(7) > [data-bs-toggle="collapse"] > .bi').click();
      
      // List specializations
      cy.get(':nth-child(7) > #rooms-submenu > .nav > :nth-child(2) > .nav-link').click();
    });
  });
  