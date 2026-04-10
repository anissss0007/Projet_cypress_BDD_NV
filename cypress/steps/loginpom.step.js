import {Given, When, Then} from "cypress-cucumber-preprocessor/steps";
import anis from "../pages/loginpom.page.js"

Given('je suis sur la page de loginnn', () => {
cy.visit('https://www.saucedemo.com/');
})

When('je saisis le champ usernamee {string}', (username) => {
anis.saisirusername(username)
  })

When('je saisis le mot de passee {string}', (password) => {
anis.saisirpass(password)
})


When('je click sur le buttonn login', () => {
anis.click_btn()
})

Then('je suis rediriger verss la page iventory', () => {
  cy.url().should('include','/inventory.html')
})

Then('un message d erreur s afficheee', () => {
anis.error_message().should('be.visible')
})


