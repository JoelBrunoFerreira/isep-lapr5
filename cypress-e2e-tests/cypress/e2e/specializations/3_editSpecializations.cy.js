describe('Edit Medical Condition', () => {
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
  
      // Open Edit Modal
      cy.get(':nth-child(3) > .card > .card-footer > .btn-warning').click();

      // Fill in the form
      cy.get(':nth-child(3) > .form-control').clear();
      cy.get(':nth-child(3) > .form-control').type('Diagnosis and treatment of eye conditions, such as cataracts, glaucoma, and retinal disorders.');
  
      // Submit the form
      cy.get('.btn-success').click();
  
    });
  });
  