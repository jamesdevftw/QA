describe('BlazeDemo Application', () => {
  Cypress.on('uncaught:exception', (err, runnable) => {
      return false;
    });

    
  beforeEach(() => {
    cy.visit('https://blazedemo.com/index.php')
  });

  it('travel', function() {
      cy.contains('Find Flights').click()
      cy.contains('Flights from Paris to Buenos Aires:').should('be.visible');
  });

  it('travel 2', function() {
      cy.contains('Find Flights').click()
      cy.contains('Flights from Paris to Buenos Aires:').should('be.visible');
      cy.get('tr:nth-child(1) input.btn').click();
      cy.get('h2').should('have.text', 'Your flight from TLV to SFO has been reserved.')
  });

});

