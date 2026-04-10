Feature: Login sur sauce demo
    Background:
        Given je suis sur la page de login
    @smoke @regression
    Scenario: login with valid
        
        When je saisis le champ username "standard_user"
        And je saisis le mot de passe "secret_sauce"
        And je click sur le button login
        Then je suis rediriger vers la page iventory
       

    @valid @regression
    Scenario: login with Invalid
        
        When je saisis le champ username "dftu"
        And je saisis le mot de passe "dfthdryu"
        And je click sur le button login
        Then un message d erreur s affiche



    


        
