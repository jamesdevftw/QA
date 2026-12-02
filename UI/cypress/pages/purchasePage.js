class PurchasePage {

    // Selectors
    elements = {
        nameInput: () => cy.get('#inputName'),
        cardType: () => cy.get('#cardType'),
        creditCardMonth: () => cy.get('#creditCardMonth'),
        creditCardYear: () => cy.get('#creditCardYear'),
        purchaseButton: () => cy.get('input[type="submit"]')
    }

    // Actions
    enterName(name) {
        this.elements.nameInput().type(name);
    }

    selectCardType(type) {
        this.elements.cardType().select(type);
    }

    enterExpirationMonth(month) {
        this.elements.creditCardMonth().type(month);
    }

    enterExpirationYear(year) {
        this.elements.creditCardYear().type(year);
    }

    clickPurchase() {
        this.elements.purchaseButton().click();
    }

    // Combined action
    completePurchaseForm(data) {
        this.enterName(data.name);
        this.selectCardType(data.cardType);
        this.enterExpirationMonth(data.cardMonth);
        this.enterExpirationYear(data.cardYear);
    }
}

export default PurchasePage;