/// <reference types="cypress" />

context('Actions', () => {
    beforeEach(() => {
        cy.visit('../../src/components/scroll-to-top.html')
    })

    // Le bouton "scroll-to-top" doit être visible quand je scroll vers le bas de la page
    it('button "scroll-to-top" should be visible when scrolling down', () => {
        cy.scrollTo('bottom')
        cy.get('[cy-data="cypress-button-scroll-to-top"]').should('be.visible')
    })

    // Tester que le bouton "scroll-to-top" ramène en haut de la page et devient invisible quand je clique dessus
    it('button "scroll-to-top" should scroll to top and become invisible when clicked', () => {
        cy.scrollTo('bottom')
        cy.get('[cy-data="cypress-button-scroll-to-top"]').click()
        cy.get('[cy-data="cypress-button-scroll-to-top"]').should('not.be.visible')
        cy.window().should('have.property', 'pageYOffset', 0)
    })
    
})
