describe('template spec', () => {
  it('passes', () => {
    cy.visit('https://automationteststore.com/index.php?rt=account/login')
    cy.get('[name="loginname"]').type('SANDRO')
    cy.get('[name="password"]').type('Sandro1234')
    cy.get('[title="Login"]').click()
    cy.contains("My Account").should('be.visible')
    
  })
})
it('should edit account details', () => {
    cy.visit('https://automationteststore.com/index.php?rt=account/login')
    cy.get('[name="loginname"]').type('SANDRO')
    cy.get('[name="password"]').type('Sandro1234')
    cy.get('[title="Login"]').click()

  cy.visit('https://automationteststore.com/index.php?rt=account/edit')
  cy.get('.maintext').contains('My Account Information').should('be.visible')
  cy.contains('Your Personal Details').should('be.visible')
cy.get('[name="firstname"]').clear().type('TEST123')
cy.get('[name="lastname"]').clear().type('Password123')
cy.get('[name="telephone"]').clear().type('1234567890')
cy.get('[title="Continue"]').click()
})
it('should change address', () => {
 cy.visit('https://automationteststore.com/index.php?rt=account/login')
    cy.get('[name="loginname"]').type('SANDRO')
    cy.get('[name="password"]').type('Sandro1234')
    cy.get('[title="Login"]').click()
    cy.contains("My Account").should('be.visible')
    cy.visit('https://automationteststore.com/index.php?rt=account/address')
    cy.get('.maintext').contains(' Address Book').should('be.visible')
    cy.contains('Address Book Entries').should('be.visible')  
    cy.get('[title="Edit"]').click()
    cy.get('[name="address_1"]').clear().type('Nigozeti')
    cy.get('[name="city"]').clear().type('Chiatura')
cy.get('[name="zone_id"]').select('Imereti')
}  

)

it('change password', () => {
 cy.visit('https://automationteststore.com/index.php?rt=account/login')
    cy.get('[name="loginname"]').type('SANDRO')
    cy.get('[name="password"]').type('Sandro123')
    cy.get('[title="Login"]').click()
    cy.contains("My Account").should('be.visible')
   cy.visit('https://automationteststore.com/index.php?rt=account/password') 
   cy.get('.maintext').contains(' Change Password').should('be.visible')
   cy.contains('To update your password, please provide current and new password details').should('be.visible')
   cy.get('[name="current_password"]').type('Sandro123')
   cy.get('[name="password"]').type('Sandro1234')
   cy.get('[name="confirm"]').type('Sandro1234')
   cy.get('[title="Continue"]').click()
}  

)
 