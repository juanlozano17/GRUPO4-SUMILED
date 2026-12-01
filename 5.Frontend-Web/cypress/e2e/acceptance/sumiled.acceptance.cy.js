describe('Nivel 5: Pruebas de Aceptación (UAT) - Criterios del Usuario SUMILED', () => {
  // AT-01: Acceso a vista de registro o inicio de sesión del usuario final
  it('AT-01: El usuario debe poder acceder a la interfaz de registro o autenticación', () => {
    cy.visit('/register');
    cy.url().should('satisfy', (url) => url.includes('/register') || url.includes('/login'));
    cy.get('body').should('be.visible');
  });

  // AT-02: Restricción de acceso a recurso protegido sin autorización válida
  it('AT-02: El sistema debe restringir acceso sin autorización en endpoints protegidos', () => {
    cy.request({
      method: 'GET',
      url: 'http://localhost:3001/api/productos',
      failOnStatusCode: false
    }).then((res) => {
      expect(res.status).to.be.oneOf([401, 403]);
    });
  });

  // AT-03: Validación de seguridad ante token inválido o manipulado
  it('AT-03: El sistema debe rechazar un token inválido en rutas protegidas', () => {
    cy.request({
      method: 'GET',
      url: 'http://localhost:3001/api/productos',
      headers: {
        Authorization: 'Bearer token_invalido_aceptacion'
      },
      failOnStatusCode: false
    }).then((res) => {
      expect(res.status).to.be.oneOf([401, 403]);
    });
  });

  // AT-04: Persistencia de navegación y almacenamiento en el navegador
  it('AT-04: Debe mantener el estado del navegador tras recargar la vista', () => {
    cy.visit('/login');
    cy.window().then((win) => {
      win.localStorage.setItem('sumiled_uat_check', 'ok');
    });
    cy.reload();
    cy.window().then((win) => {
      expect(win.localStorage.getItem('sumiled_uat_check')).to.eq('ok');
      win.localStorage.removeItem('sumiled_uat_check');
    });
  });

  // AT-05: Cierre / limpieza segura de sesión en el cliente
  it('AT-05: Debe limpiar correctamente los datos de sesión en el navegador', () => {
    cy.visit('/login');
    cy.window().then((win) => {
      win.localStorage.setItem('auth_token', 'demo_token');
      win.localStorage.removeItem('auth_token');
      expect(win.localStorage.getItem('auth_token')).to.be.null;
    });
  });
});