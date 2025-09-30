describe('validação inicial - pagina correta', () => {
    beforeEach(() => {
        cy.visit('https://opensource-demo.orangehrmlive.com/')
    })
    it('deve carregar na URL correta', () => {
        cy.url().should('include', '/auth/login')
        cy.title().should('include', 'OrangeHRM')
    })
})