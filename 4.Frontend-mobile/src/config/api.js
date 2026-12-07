import { Platform } from 'react-native';

// Cambia '192.168.1.X' por la IPv4 de tu PC si pruebas en celular físico con Expo Go
const LOCAL_IP = '192.168.1.10'; 

const getBaseUrl = () => {
  if (Platform.OS === 'web') {
    return 'http://localhost:3001/api';
  }
  if (Platform.OS === 'android') {
    // 10.0.2.2 apunta al localhost de tu PC desde el emulador de Android Studio
    // Si usas celular físico por Wi-Fi, cambia la siguiente línea por: return `http://${LOCAL_IP}:3001/api`;
    return 'http://10.0.2.2:3001/api';
  }
  return `http://${LOCAL_IP}:3001/api`;
};

export const API_URL = getBaseUrl();