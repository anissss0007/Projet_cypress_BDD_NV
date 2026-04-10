const { defineConfig } = require("cypress");
const cucumber = require("cypress-cucumber-preprocessor").default; //a ajouter pour le preprocessor

module.exports = defineConfig({
  // il faut mettre allowCypressEnv a true sinon les tests vont echouer
  allowCypressEnv: true,

  e2e: {
    specPattern: "**/*.feature", // a ajouter pour le preprocessor
    setupNodeEvents(on, config) {
      // implement node event listeners here
      on("file:preprocessor", cucumber()); // ajouter pour le preprocessor
      return config;
    },
  },
});
