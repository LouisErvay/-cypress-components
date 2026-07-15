/// <reference types="cypress" />

context('Actions', () => {
    beforeEach(() => {
        cy.visit('../../src/components/smart-tag.html')
    })

    // Tester que le smart tag affiche quand je survole la div qui à le texte "See more"
    it('smart tag should display when hovering over the div with the text "See more"', () => {
        cy.get('[cy-data="cypress-smart-tag"]').trigger('mouseover')
        cy.get('[cy-data="cypress-smart-tag-content"]').should('be.visible')
    })

    // Les smart tag doit disparaitre quand j'arrête de survoler la div qui à le texte "See more"
    it('smart tag should disappear when stopping to hover over the div with the text "See more"', () => {
        cy.get('[cy-data="cypress-smart-tag"]').trigger('mouseover')
        cy.get('[cy-data="cypress-smart-tag-content"]').should('be.visible')
        cy.get('[cy-data="cypress-smart-tag-title"]').trigger('mouseover')
        cy.get('[cy-data="cypress-smart-tag-content"]').should('not.be.visible')
    })
    
})
