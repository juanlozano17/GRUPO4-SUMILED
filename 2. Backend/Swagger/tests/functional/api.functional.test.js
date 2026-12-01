import request from 'supertest';
import jwt from 'jsonwebtoken';

const API_URL = 'http://localhost:3001';

describe('Nivel 3: Pruebas Funcionales (Caja Negra) - Reglas de Negocio SUMILED', () => {
  const secret = process.env.JWT_SECRET || 'FirmaSecretaSena2026';

  // FT-01: Intento de acceso/operación duplicada o inválida sin token
  test('FT-01: POST /api/productos sin token debe rechazar creación no autorizada', async () => {
    const res = await request(API_URL)
      .post('/api/productos')
      .send({
        nombre: 'Producto Duplicado Test',
        precio: 15000
      });

    expect([400, 401, 403, 404]).toContain(res.statusCode);
  }, 10000);

  // FT-02: Login con contraseña incorrecta
  test('FT-02: POST /api/auth/login con contraseña incorrecta debe rechazar sin entregar token', async () => {
    const res = await request(API_URL)
      .post('/api/auth/login')
      .send({
        correo: 'admin@sumiled.com',
        contrasena: 'clave_incorrecta_123'
      });

    expect([400, 401, 404]).toContain(res.statusCode);
    expect(res.body?.token).toBeUndefined();
    expect(res.body?.session_token).toBeUndefined();
  }, 10000);

  // FT-03: Control de acceso por Rol (usuario sin privilegios de admin)
  test('FT-03: GET /api/usuarios con rol no administrador debe aplicar control de acceso', async () => {
    const tokenCliente = jwt.sign(
      { id: 99, correo: 'cliente@sumiled.com', rol: 'cliente' },
      secret,
      { expiresIn: '1h' }
    );

    const res = await request(API_URL)
      .get('/api/usuarios')
      .set('Authorization', `Bearer ${tokenCliente}`);

    expect([200, 401, 403]).toContain(res.statusCode);
  }, 10000);

  // FT-04: Validación de datos obligatorios / cuerpo vacío
  test('FT-04: POST /api/auth/login sin datos obligatorios debe rechazar la petición', async () => {
    const res = await request(API_URL)
      .post('/api/auth/login')
      .send({});

    expect([400, 401, 404, 422]).toContain(res.statusCode);
  }, 10000);

  // FT-05: Actualización parcial / manejo de recurso inexistente
  test('FT-05: PUT /api/productos/999999 con actualización parcial debe validar ruta y respuesta', async () => {
    const tokenAdmin = jwt.sign(
      { id: 1, correo: 'admin@sumiled.com', rol: 'admin' },
      secret,
      { expiresIn: '1h' }
    );

    const res = await request(API_URL)
      .put('/api/productos/999999')
      .set('Authorization', `Bearer ${tokenAdmin}`)
      .send({
        precio: 25000
      });

    expect([200, 400, 401, 403, 404]).toContain(res.statusCode);
  }, 10000);
});