describe('Catálogo de libros por género (GraphQL)', () => {
  it('muestra máximo 10 libros en Ficción, detalles de copias/usuarios y permite filtrar por género', () => {
    cy.visit('/libros');

    cy.get('[data-testid="book-card"]').should('have.length', 10);
    cy.get('[data-testid="books-summary"]').should(
      'contain.text',
      'Mostrando 10 de 12 libros en Ficción (máximo 10 por género)'
    );

    cy.contains('[data-testid="book-card"]', 'Cien años de soledad').within(() => {
      cy.contains('Gabriel García Márquez').should('be.visible');
      cy.contains('978-0-307-47472-8').should('be.visible');
      cy.get('[data-testid="available-copies"]').should('contain.text', 'Disponibles: 3');
      cy.get('[data-testid="loaned-copies"]').should('contain.text', 'Prestadas: 2');
      cy.contains('Camila Rojas').should('be.visible');
      cy.contains('Matías Fernández').should('be.visible');
    });

    cy.contains('button', 'Ciencia Ficción').click();
    cy.get('[data-testid="book-card"]').should('have.length', 5);
    cy.contains('[data-testid="book-card"]', 'Dune').within(() => {
      cy.contains('Frank Herbert').should('be.visible');
      cy.contains('Camila Rojas').should('be.visible');
    });

    cy.contains('button', 'Tecnología').click();
    cy.get('[data-testid="book-card"]').should('have.length', 3);
    cy.contains('[data-testid="book-card"]', 'Código limpio').within(() => {
      cy.contains('Diego Morales').should('be.visible');
    });
  });
});
