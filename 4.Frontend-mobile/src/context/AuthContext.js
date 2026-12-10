import React, { createContext, useState, useEffect, useContext } from 'react';
import { API_URL } from '../config/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const response = await fetch(`${API_URL}/usuarios/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        correo: email,
        contrasena: password,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || data.error || 'Credenciales incorrectas');
    }

    const userData = data.usuario || data.user || data;
    setUser(userData);

    return data;
  };

  const register = async (email, password, nombre) => {
    const formData = new FormData();
    formData.append('nombre', nombre);
    formData.append('correo', email);
    formData.append('contrasena', password);
    formData.append('id_rol', '2');

    const response = await fetch(`${API_URL}/usuarios`, {
      method: 'POST',
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || data.error || 'Error al registrar usuario');
    }

    const userData = data.usuario || data.user;
    if (userData) {
      setUser(userData);
    } else {
      await login(email, password);
    }

    return data;
  };

  const logout = async () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);