describe('login OrangeHRM', () => {
    beforeEach(() => {
        cy.visit('https://opensource-demo.orangehrmlive.com/')
    })
    it('Login válido', () => {
       cy.login('admin', 'admin123')
       
       cy.url().should('include', '/dashboard')
       
       cy.contains('Dashboard', { timeout: 10000 }).should('be.visible');
    })
    it('Login com senha incorreta', () => {
        cy.login('admin', 'senhaErrada')

        cy.contains('Invalid credentials').should('be.visible')
    })
    it('Login com usuário incorreto', () => {
        cy.login('UsuarioErrado', 'admin123')

        cy.contains('Invalid credentials').should('be.visible')
    })
    it('Login com usuário correto e senha vazia', () => {
        cy.get('input[name="username"]').type('Admin')
        cy.get('button[type="submit"]').click()
        
        cy.contains('Required').should('be.visible')
    })
    it('login com senga correta e usuario vazio', () => {
        cy.get('input[name="password"]').type('admin123')
        cy.get('button[type="submit"]').click()

        cy.contains('Required').should('be.visible')
    })
    it('Login com ambos os campos vazio', () => {
        cy.get('button[type="submit"]').click()
        
        cy.contains('Required').should('be.visible')
    })
    //Fluxos de Exceção
    it('Login com espaços em branco nos campos', () => {
  cy.get('input[name="username"]').type('   ')
  cy.get('input[name="password"]').type('   ')
  cy.get('button[type="submit"]').click()

  cy.contains('Required').should('be.visible')
    })
    it('Login com caracteres especiais nos campos', () => {
  cy.get('input[name="username"]').type('!@#$%^&*')
  cy.get('input[name="password"]').type('!@#$%^&*')
  cy.get('button[type="submit"]').click()

  cy.contains('Invalid credentials').should('be.visible')
    })
    it('Login válido e logout', () => {
  cy.login('Admin', 'admin123');

  cy.url().should('include', '/dashboard');
  cy.contains('Dashboard').should('be.visible');

  cy.logout();

  cy.url().should('include', '/auth/login')
  cy.contains('Login').should('be.visible')
})

})