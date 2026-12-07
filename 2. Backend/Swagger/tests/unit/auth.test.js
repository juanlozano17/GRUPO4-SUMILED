import { jest } from '@jest/globals';
import bcrypt from 'bcryptjs';
import { verificarToken } from '../../src/middlewares/auth.middleware.js';

describe('Nivel 1: Pruebas Unitarias - Backend (SUMILED)', () => {

  // UT-03: Middleware rechaza peticiones sin token
  test('UT-03: verificarToken debe retornar 403 si no hay token', () => {
    const req = { cookies: {}, headers: {} };
    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };
    const next = jest.fn();

    verificarToken(req, res, next);

    expect(res.status).toHaveBeenCalledWith(403);
    expect(res.json).toHaveBeenCalledWith({
      status: 'error',
      message: 'Acceso denegado. No se proporcionó un token de seguridad.'
    });
    expect(next).not.toHaveBeenCalled();
  });

  // UT-04: Encriptar contraseña con bcrypt
  test('UT-04: bcrypt debe encriptar la contraseña', async () => {
    const hash = await bcrypt.hash('miPassword123', 10);
    expect(hash).not.toBe('miPassword123');
    expect(hash).toMatch(/^\$2[ayb]\$.{56}$/);
  });

  // UT-05: Validar contraseña con bcrypt
  test('UT-05: bcrypt.compare debe validar contraseñas', async () => {
    const hash = await bcrypt.hash('miPassword123', 10);
    expect(await bcrypt.compare('miPassword123', hash)).toBe(true);
    expect(await bcrypt.compare('password_incorrecta', hash)).toBe(false);
  });

});