///<reference types="cypress"/> 

class loginpom {
      
//locators
elements={

username :()=>cy.get("#user-name"),
password :()=>cy.get("#password"),
loginbtn :()=>cy.get("#login-button"),
msg_err :()=>cy.get('[data-test="error-button"]'),
}

//methodes
saisirusername(u)
{
    this.elements.username().type(u)
}

saisirpass(p)
{
    this.elements.password().type(p)
}


click_btn()
{
    this.elements.loginbtn().click()
}


error_message()
{
   return this.elements.msg_err()
}


se_connecter(u,p)
{
    this.saisirusername(u)
    this.saisirpass(p)
    this.click_btn()
}
    
}

export default new loginpom()