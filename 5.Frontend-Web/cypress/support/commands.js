Cypress.Commands.add('login', (email, password) => {
  cy.request({
    method: 'POST',
    url: 'http://localhost:3001/api/v1/user/login',
    body: { email, password },
  }).then((response) => {
    expect(response.status).to.eq(201);
    const token = response.body.data.session_token.replace('JWT ', '');

    window.localStorage.setItem('auth_token', token);
    window.localStorage.setItem('user_data', JSON.stringify(response.body.data));
  });
});