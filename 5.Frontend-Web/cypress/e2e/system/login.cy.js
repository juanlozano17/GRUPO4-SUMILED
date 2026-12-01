describe('Navegación inicial - Frontend Sumiled', () => {
  it('muestra contenido renderizado en la ruta principal', () => {
    cy.visit('/');
    cy.get('#root').should('exist');
  });
});