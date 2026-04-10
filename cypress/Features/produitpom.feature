Feature: page produit avec pom
    Background:
        Given je suiss sur la page de loginnnn
        When je me connectee "standard_user" et "secret_sauce"
        
    @smoke @regression
    Scenario: page produit
        
        Given je suis rediriger vers la page iventoryy
        When je click sur add to cart
        Then  le button remove est visible
        And cart badge contient le numero 1
        When je click sur le panier
        Then je suis rederiger vers la page panier
        

        



