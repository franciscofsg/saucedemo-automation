/// <reference types="cypress" />

describe('TC-03 - Checkout completo en SauceDemo', () => {

  it('Debería completar un checkout exitoso', () => {

    // --- PASO 1: LOGIN (precondición) ---
    cy.visit('https://www.saucedemo.com/')
    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()

    // Verifica que está en inventario
    cy.url().should('include', 'inventory.html')

    // --- PASO 2: Agregar un producto al carrito ---
    cy.contains('.inventory_item', 'Sauce Labs Backpack')
      .find('button')
      .click()

    // Ir al carrito
    cy.get('.shopping_cart_link').click()

    // Verificamos que hay 1 producto
    cy.get('.cart_item').should('have.length', 1)

    // --- PASO 3: Iniciar checkout ---
    cy.get('[data-test="checkout"]').click()

    // --- PASO 4: Llenamos formulario del checkout 
    cy.get('[data-test="firstName"]').type('Juan')
    cy.get('[data-test="lastName"]').type('Perez')
    cy.get('[data-test="postalCode"]').type('12345')
    cy.get('[data-test="continue"]').click()

    //---Finalizar compra
    cy.get('[data-test="finish"]').click()

    // -Verificamos confirmación 
    cy.get('.complete-header')
      .should('contain.text', 'Thank you for your order!')

  })

})
