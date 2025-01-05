describe('template spec', () => {
  it('should remove medical condition of medical record', () => {
    cy.visit('/');

    // Log in
    cy.get('.btn-outline-light').click();
    cy.get('#email').type('doctor01@superbook.com');
    cy.get('#password').type('P@ssword012345');
    cy.get('.btn-success').click();

    //manage patients
    cy.get(':nth-child(2) > .nav-link').click();
    cy.get('.mt-4.mb-3 > .form-control').click().type('jaqueline adamastor');

    cy.get(':nth-child(1) > :nth-child(8) > .bi')
      .should('be.visible')
      .click();

    //select medical condition tab
    cy.get('.modal-body > .nav > :nth-child(1) > .nav-link').click();
    
    //add medical condition
    cy.get('.active > .d-flex > .btn').click();

    //select medical condition
    cy.get('.form-select').select('Gripe');

    //save medical condition
    cy.get('.card-body > .btn').click();
    
    //assert existence of medical condition added
    cy.get('.modal-body')
      .should('contain', 'Gripe');

    //click on allergy to expand details
    cy.contains('Gripe').click();

    cy.get(':nth-child(1) > .mt-3 > .px-3 > .d-flex > .text-danger').click();

    //verify allergy was removed
    cy.get('.modal-body')
      .should('not.contain', 'Gripe');

      cy.get('.btn-secondary').click();
      cy.get('.btn').click();
  })
})