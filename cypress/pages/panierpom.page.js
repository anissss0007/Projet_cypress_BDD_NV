///<reference types="cypress"/> 
class panierpom {

    // Locators
    elements = {
        produitPanier: () => cy.get('[data-test="inventory-item"]'),
        checkout: () => cy.get('[data-test="checkout"]'),
        removePanier: () => cy.get('[data-test="remove-sauce-labs-backpack"]'),
        continueShopping: () => cy.get('[data-test="continue-shopping"]')
    }

    // Methods

    getProduitPanier() {
        return this.elements.produitPanier()
    }

    clickCheckout() {
        this.elements.checkout().click()
    }

    getCheckout() {
        return this.elements.checkout()
    }

    clickRemovePanier() {
        this.elements.removePanier().click()
    }

    clickContinueShopping() {
        this.elements.continueShopping().click()
    }
}

export default new panierpom()