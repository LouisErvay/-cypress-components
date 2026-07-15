/// <reference types="cypress" />

context('Actions', () => {
    beforeEach(() => {
        cy.visit('../../src/components/modal.html')
    })
    it('should display the modal', () => {
        cy.get('[cy-data="cypress-button-display-modal"]').click()
        cy.get('[cy-data="cypress-modal"]').should('be.visible')
    })

})
