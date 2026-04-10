import {Given, When, Then} from "cypress-cucumber-preprocessor/steps";

Given('je suis sur la page de loginn', () => {
  cy.visit('https://www.saucedemo.com/');
})

When('je saisis {string} et {string}', (username,password) => {
cy.get('#user-name').type(username);
cy.get('#password').type(password);

})

When('je clique sur le bouton de login', () => {
cy.get('#login-button').click();
})

Then('le resultat {string}', (result) => {
  if(result==="success"){


        cy.url().should('include','/inventory.html')}

        else if (result=="failure"){
            cy.get('[data-test="error"]').should('be.visible')}
})





