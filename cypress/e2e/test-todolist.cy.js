/// <reference types="cypress" />

context('Actions', () => {
    beforeEach(() => {
        cy.visit('../../src/components/todolist.html')
    })

    // Test adding 4 todos, then delete the number two, then it stay 3 todos
    it('should add 4 todos, then delete the number two, then it stay 3 todos', () => {
        // todo 1
        cy.get('[cy-data="cypress-todo-input"]').type('Todo 1')
        cy.get('[cy-data="cypress-todo-button-add"]').click()

        // todo 2
        cy.get('[cy-data="cypress-todo-input"]').type('Todo 2')
        cy.get('[cy-data="cypress-todo-button-add"]').click()

        // todo 3
        cy.get('[cy-data="cypress-todo-input"]').type('Todo 3')
        cy.get('[cy-data="cypress-todo-button-add"]').click()

        // todo 4
        cy.get('[cy-data="cypress-todo-input"]').type('Todo 4')
        cy.get('[cy-data="cypress-todo-button-add"]').click()

        // delete todo 2
        cy.get('[cy-data="cypress-todo-button-delete"]').eq(1).click()

        // check if there are 3 todos
        cy.get('[cy-data="cypress-todo-list"]').should('have.length', 3)
    })
})
