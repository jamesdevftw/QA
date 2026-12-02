import PurchasePage from '../../pages/purchasePage';

describe('Purchase Page Tests', () => {
 Cypress.on('uncaught:exception', (err, runnable) => {
      return false;
    });
    
    const purchasePage = new PurchasePage();

    beforeEach(() => {
        cy.visit('https://blazedemo.com/purchase.php');
    });

    it('should complete purchase form', () => {

        const purchaseData = {
            name: 'John Doe',
            cardType: 'visa',
            cardMonth: '11',
            cardYear: '2017',
        };

        purchasePage.completePurchaseForm(purchaseData);

        purchasePage.clickPurchase();

        cy.contains('Thank you for your purchase').should('be.visible');
    });
});