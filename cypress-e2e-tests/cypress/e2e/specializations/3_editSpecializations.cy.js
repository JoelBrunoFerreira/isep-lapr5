describe('Edit Medical Condition', () => {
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
  
      // Open Edit Modal
      cy.get('.btn-warning').click();

      // Fill in the form
      cy.get(':nth-child(3) > .form-control').clear();
      cy.get(':nth-child(3) > .form-control').type('Heart diseases, diagnostic and treatment.');
  
      // Submit the form
      cy.get('.btn-success')
  
    });
  });
  