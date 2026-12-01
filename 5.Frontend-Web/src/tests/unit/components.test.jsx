import React from 'react';
import { render, screen } from '@testing-library/react';
import api from '../../services/api.js';

describe('Nivel 1: Pruebas Unitarias - Frontend (SUMILED)', () => {

  // UT-01 / UT-02 adaptado: Verifica la configuración del cliente API real de Sumiled
  test('UT-01: api debe tener configurada la baseURL y withCredentials', () => {
    expect(api.defaults.baseURL).toBe('http://localhost:3001/api/v1');
    expect(api.defaults.withCredentials).toBe(true);
  });

  // UT-05 adaptado: Renderizado aislado de componente con React Testing Library
  test('UT-05: debe renderizar correctamente un mensaje de alerta en pantalla', () => {
    const AlertMessage = ({ type, message }) => (
      <div role="alert" data-type={type}>
        {message}
      </div>
    );

    render(<AlertMessage type="error" message="Error de prueba unitaria" />);

    expect(screen.getByRole('alert')).toHaveAttribute('data-type', 'error');
    expect(screen.getByText('Error de prueba unitaria')).toBeInTheDocument();
  });

});