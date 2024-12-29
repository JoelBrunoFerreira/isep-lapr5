describe('Delete Medical Condition', () => {
    it('passes', () => {
      cy.visit('/');
  
       // Log in
       cy.get('.btn-outline-light').click();
       cy.get('#email').type('A202400001@superbook.com');
       cy.get('#password').type('Pa$$w0rd1234');
       cy.get('.btn-success').click();
   
       // Navigate to the page
       cy.get(':nth-child(7) > [data-bs-toggle="collapse"] > .bi').click();
       
       // List specializations
       cy.get(':nth-child(7) > #rooms-submenu > .nav > :nth-child(2) > .nav-link').click();
  
      // Open Delete Modal
      cy.get('.btn-danger').click();
  
    });
  });
  