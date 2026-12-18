describe('Navegación principal y acceso sin login', () => {
  it('entra directo a la página principal sin login y navega entre rutas en escritorio y móvil', () => {
    cy.viewport(1280, 720);
    cy.visit('/');

    cy.contains('h1', 'Biblioteca Lecturas para Todos').should('be.visible');
    cy.contains('Géneros disponibles: 5').should('be.visible');
    cy.contains('Usuarios registrados: 6').should('be.visible');

    cy.contains('a', 'Ver libros por género').click();
    cy.url().should('include', '/libros');
    cy.contains('h1', 'Catálogo de Libros por Género').should('be.visible');

    cy.contains('nav a', 'Usuarios').click();
    cy.url().should('include', '/usuarios');
    cy.contains('h1', 'Usuarios y Libros Prestados').should('be.visible');

    cy.viewport(375, 667);
    cy.contains('nav a', 'Inicio').click();
    cy.url().should('eq', `${Cypress.config().baseUrl}/`);
    cy.contains('h1', 'Biblioteca Lecturas para Todos').should('be.visible');
  });

  it('muestra la vista de ruta no encontrada y permite volver al inicio', () => {
    cy.visit('/ruta-invalida');
    cy.contains('h1', 'Página no encontrada').should('be.visible');
    cy.contains('a', 'Volver al inicio').click();
    cy.url().should('eq', `${Cypress.config().baseUrl}/`);
  });
});
