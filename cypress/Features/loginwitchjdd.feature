Feature: login avec jdd
    Background: 
        Given je suis sur la page de loginn

    @regression @e2e
    Scenario Outline: login avec jdd
        When je saisis "<username>" et "<password>"
        And je clique sur le bouton de login
        Then le resultat "<resultat> est afficher"
       

    

        
    Examples: 
            | username                | password     | resultat |
            | standard_user           | secret_sauce | success  |
            | locked_out_user         | secret_sauce | failure  |
            | problem_user            | secret_sauce | success  |
            | performance_glitch_user | secret_sauce | success  |
            | visual_user             | secret_sauce | success  |
           
           