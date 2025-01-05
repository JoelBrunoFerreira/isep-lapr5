describe('template spec', () => {
  it('should remove allergy of medical record', () => {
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

    //click on allergy to expand details
    cy.contains('Camarao').click();

    //click delete button
    cy.get(':nth-child(1) > .card-body > .px-3 > .d-flex > .text-danger').click();

    //verify allergy was removed
    cy.get('.modal-body')
      .should('not.contain', 'Camarao');

    cy.get('.btn-secondary').click();
    cy.get('.btn').click();

  })
})