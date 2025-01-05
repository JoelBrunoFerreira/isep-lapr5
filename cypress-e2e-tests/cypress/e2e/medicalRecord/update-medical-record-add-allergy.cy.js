describe('Update Medical Record - Add Allergy', () => {
  it('should add allergy to medical record', () => {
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

    //select allergy tab
    cy.get('.modal-body > .nav > :nth-child(2) > .nav-link').click();
    
    //add allergy
    cy.get('.active > .d-flex > .btn').click();

    //select allergy
    cy.get('.form-select').select('Camarao');

    //save allergy
    cy.get('.card-body > .btn').click();
    
    //assert existence of allergy added
    cy.get('.modal-body')
      .should('contain', 'Camarao');

    cy.get('.btn-secondary').click();
    cy.get('.btn').click();
    
  })
})