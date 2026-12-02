describe('BlazeDemo Tests', () => {
  Cypress.on('uncaught:exception', (err, runnable) => {
      return false;
    });

  before(() => {

  });
  

  it('should submit a flight search using POST', () => {
    cy.request({
      method: 'POST',
      url: 'https://blazedemo.com/reserve.php',
      form: true,
      body: {
        fromPort: 'Paris',
        toPort: 'Buenos Aires'
      }
    }).then((response) => {

      expect(response.status).to.eq(200);
      expect(response.body).to.include('Paris');
      expect(response.body).to.include('Buenos Aires');

    });
  });


  it('should return purchasing confirmation POST', () => {
    cy.request({
      method: 'POST',
      url: 'https://blazedemo.com/confirmation.php',
      form: true,
      body: {
        cardType: 'visa',
        cardType: 11,
        creditCardYear: 2017
      }
    }).then((response) => {

      expect(response.status).to.eq(200);
      expect(response.body).to.include('Thank you for your purchase today!');

    });
  });

});

