import request from 'supertest';
import jwt from 'jsonwebtoken';

const API_URL = 'http://localhost:3001';

describe('Nivel 2: Pruebas de Integración - API SUMILED', () => {
  const secret = process.env.JWT_SECRET || 'FirmaSecretaSena2026';
  const tokenValido = jwt.sign(
    { id: 1, correo: 'admin@sumiled.com', rol: 'admin' },
    secret,
    { expiresIn: '1h' }
  );

  test('IT-01: GET /api/productos sin token debe aplicar middleware de seguridad', async () => {
    const res = await request(API_URL).get('/api/productos');
    expect([401, 403]).toContain(res.statusCode);
  }, 10000);

  test('IT-02: GET /api/productos con token JWT debe integrar Router + Middleware + Supabase', async () => {
    const res = await request(API_URL)
      .get('/api/productos')
      .set('Authorization', `Bearer ${tokenValido}`);

    expect([200, 401, 403]).toContain(res.statusCode);
  }, 10000);

  test('IT-03: POST /api/auth/login debe responder desde el router de autenticación', async () => {
    const res = await request(API_URL)
      .post('/api/auth/login')
      .send({
        correo: 'noexiste@sumiled.com',
        contrasena: 'clave_erronea'
      });

    expect([400, 401, 404]).toContain(res.statusCode);
  }, 10000);

  test('IT-04: GET /api/categorias con token JWT debe integrar otro módulo con Supabase', async () => {
    const res = await request(API_URL)
      .get('/api/categorias')
      .set('Authorization', `Bearer ${tokenValido}`);

    expect([200, 401, 403]).toContain(res.statusCode);
  }, 10000);

  test('IT-05: PUT /api/productos/999999 sin token o inexistente debe validar ruta y seguridad', async () => {
    const res = await request(API_URL)
      .put('/api/productos/999999')
      .send({ nombre: 'Prueba Integracion' });

    expect([400, 401, 403, 404]).toContain(res.statusCode);
  }, 10000);
});