//directive de refernece pour cypress
///<reference types="cypress"/> 

class produitpom {

    // Locators
    elements = {
        addToCart: () => cy.get('[data-test="add-to-cart-sauce-labs-backpack"]'),
        remove: () => cy.get('[data-test="remove-sauce-labs-backpack"]'),
        badge: () => cy.get('[data-test="shopping-cart-badge"]'),
        panier: () => cy.get('[data-test="shopping-cart-link"]')
    }

    // Actions
    clickAddPanier() {
        this.elements.addToCart().click()
    }

    getRemoveButton() {
        return this.elements.remove()
    }

    getBadge() {
        return this.elements.badge()
    }

    clickPanier() {
        this.elements.panier().click()
    }

    ajoutProduit() {
        this.clickAddPanier()
        this.clickPanier()
    }
}

export default new produitpom()