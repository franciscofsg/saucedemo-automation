/// <reference types="cypress" />

describe('TC-02 - Agregar producto al carrito', () => {

  it('Agregar Sauce Labs Backpack al carrito', () => {

    cy.visit('https://www.saucedemo.com/')
    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()

    cy.url().should('include', 'inventory.html')

    cy.contains('.inventory_item', 'Sauce Labs Backpack')
      .find('button')
      .click()

    cy.get('.shopping_cart_badge').should('have.text', '1')

    cy.get('.shopping_cart_link').click()

    cy.get('.cart_item').should('have.length', 1)
  })

})
