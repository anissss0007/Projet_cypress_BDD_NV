import {Given, When, Then} from "cypress-cucumber-preprocessor/steps";

Given('je suis sur la page de login', () => {
  cy.visit('https://www.saucedemo.com/');
         
})

When('je saisis le champ username {string}', (s) => {
  cy.get('#user-name').type(s);
                
})

When('je saisis le mot de passe {string}', (s) => {
  //saisir mot de passe
        cy.get('#password').type(s);
                
})

When('je click sur le button login', () => {
  //click sur login
        cy.get('#login-button').click();
})

Then('je suis rediriger vers la page iventory', () => {
  cy.url().should('include','/inventory.html')
})


Then('un message d erreur s affiche', () => {
  cy.get('[data-test="error"]').should('be.visible')
})









