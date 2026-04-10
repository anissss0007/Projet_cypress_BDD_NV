Feature: Login sur sauce demo
    Background:
        Given je suis sur la page de loginnn
    @smoke @regression
    Scenario: login with valid
        
        When je saisis le champ usernamee "standard_user"
        And je saisis le mot de passee "secret_sauce"
        And je click sur le buttonn login
        Then je suis rediriger verss la page iventory
        
       

    @valid @regression
    Scenario: login with Invalid
        
        When je saisis le champ usernamee "dftu"
        And je saisis le mot de passee "dfthdryu"
        And je click sur le buttonn login
        Then un message d erreur s afficheee



    


        
