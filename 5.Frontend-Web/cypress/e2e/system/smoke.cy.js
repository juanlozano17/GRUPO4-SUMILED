describe('Prueba de humo - Frontend Sumiled', () => {
  it('verifica que http://localhost:5173 carga correctamente', () => {
    cy.visit('/');
    cy.get('body').should('be.visible');
  });
});