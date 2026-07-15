/// <reference types="cypress" />

context('Actions', () => {
    beforeEach(() => {
        cy.visit('../../src/components/modal.html')
    })

    // Quand je clique sur le bouton "Display", le modal doit s'afficher
    it('should display the modal', () => {
        cy.get('[cy-data="cypress-button-display-modal"]').click()
        cy.get('[cy-data="cypress-modal"]').should('be.visible')
    })

    // Quand la modale est affichée, elle doit se fermer si le clique nimporte ou en dehors de la modale (un clic en 0 0 des coordonnées de la page)
    it('should close the modal when clicking outside', () => {
        cy.get('[cy-data="cypress-button-display-modal"]').click()
        cy.get('[cy-data="cypress-modal"]').should('be.visible')
        cy.get('body').click(0, 0)
        cy.get('[cy-data="cypress-modal"]').should('not.be.visible')
    })

    // Vérifier la présence du h2 dans la modale avec le texte "Lorem Ipsum" dedans
    it('should have the h2 with the text "Lorem Ipsum"', () => {
        cy.get('[cy-data="cypress-button-display-modal"]').click()
        cy.get('[cy-data="cypress-modal"]').should('be.visible')
        cy.get('[cy-data="cypress-modal-title"]').should('contain.text', 'Lorem Ipsum')
    })
})
