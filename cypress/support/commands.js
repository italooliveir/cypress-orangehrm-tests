// cypress/support/commands.js
Cypress.Commands.add('login', (username, password) => {
  cy.visit('https://opensource-demo.orangehrmlive.com/');
  cy.get('input[name="username"]').should('be.visible').type(username);
  cy.get('input[name="password"]').should('be.visible').type(password);
  cy.get('button[type="submit"]').click();
});
// cypress/support/commands.js
Cypress.Commands.add('logout', () => {
  cy.get('p.oxd-userdropdown-name').click();
  cy.contains('Logout').click();
  cy.url().should('include', '/auth/login');
});
