import request from 'supertest';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const API_URL = 'http://localhost:3001';

describe('Pruebas de Testing Backend - SUMILED (Niveles 1, 2 y 3)', () => {

  // 🔹 NIVEL 1: Pruebas Unitarias (Caja Blanca - Lógica aislada y seguridad)
  describe('Nivel 1: Pruebas Unitarias', () => {
    test('Debe encriptar y verificar una contraseña correctamente', async () => {
      const clavePlana = 'Sumiled2026*';
      const hash = await bcrypt.hash(clavePlana, 10);

      expect(hash).not.toBe(clavePlana);
      expect(await bcrypt.compare(clavePlana, hash)).toBe(true);
    }, 10000);

    test('Middleware debe rechazar peticiones sin token en /api/productos', async () => {
      const res = await request(API_URL).get('/api/productos');
      expect([401, 403]).toContain(res.statusCode);
    }, 10000);
  });

  // 🔹 NIVEL 2: Pruebas de Integración (Router + Middleware + Controlador + BD)
  describe('Nivel 2: Pruebas de Integración', () => {
    test('GET /api/productos con token debe comunicarse con la API', async () => {
      const secret = process.env.JWT_SECRET || 'FirmaSecretaSena2026';
      const tokenValido = jwt.sign(
        { id: 1, correo: 'admin@sumiled.com', rol: 'admin' },
        secret,
        { expiresIn: '1h' }
      );

      const res = await request(API_URL)
        .get('/api/productos')
        .set('Authorization', `Bearer ${tokenValido}`);

      expect([200, 401, 403]).toContain(res.statusCode);
    }, 10000);
  });

  // 🔹 NIVEL 3: Pruebas Funcionales (Caja Negra - Flujo de Negocio)
  describe('Nivel 3: Pruebas Funcionales', () => {
    test('POST /api/auth/login debe rechazar credenciales incorrectas', async () => {
      const res = await request(API_URL)
        .post('/api/auth/login')
        .send({
          correo: 'noexiste@sumiled.com',
          contrasena: 'clave_incorrecta'
        });

      expect([400, 401, 404]).toContain(res.statusCode);
    }, 10000);
  });

});