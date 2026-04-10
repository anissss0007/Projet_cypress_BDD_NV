import {Given, When, Then} from "cypress-cucumber-preprocessor/steps";
import LoginPage from "../pages/loginpom.page.js"
import PanierPage from "../pages/panierpom.page.js"
import ProduitPage from "../pages/produitpom.page.js"

Given('je suiss sur la page de loginnnn', () => {
cy.visit('https://www.saucedemo.com/');
})

When('je me connectee {string} et {string}', (name, pass) => {
  LoginPage.se_connecter(name,pass)
})

Given('je suis rediriger vers la page iventoryy', () => {
 cy.url().should('include','/inventory.html')
})

When('je click sur add to cart', () => {
ProduitPage.clickAddPanier()
})

Then('le button remove est visible', () => {
ProduitPage.getRemoveButton().should("be.visible")
})

Then('cart badge contient le numero {int}', (int) => {
ProduitPage.getBadge().contains(int)
})

When('je click sur le panier', () => {
ProduitPage.clickPanier()
})

Then('je suis rederiger vers la page panier', () => {
  cy.url().should('include','/cart.html')
})


