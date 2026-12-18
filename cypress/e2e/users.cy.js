describe('Usuarios y libros prestados (REST)', () => {
  it('lista los usuarios con título, autor, ISBN y fechas de préstamo y devolución', () => {
    cy.visit('/usuarios');

    cy.get('[data-testid="user-card"]').should('have.length', 6);

    cy.contains('[data-testid="user-card"]', 'Camila Rojas').within(() => {
      cy.contains('Cien años de soledad').should('be.visible');
      cy.contains('Gabriel García Márquez').should('be.visible');
      cy.contains('978-0-307-47472-8').should('be.visible');
      cy.contains('2026-12-01').should('be.visible');
      cy.contains('2026-12-22').should('be.visible');
    });

    cy.contains('[data-testid="user-card"]', 'Nicolás Paredes').within(() => {
      cy.contains('No registra libros prestados.').should('be.visible');
    });
  });
});
