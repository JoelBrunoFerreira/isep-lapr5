describe('List Medical Conditions', () => {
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
      
      //Search
      cy.get('.form-control').click().type('New');
    });
  });
  