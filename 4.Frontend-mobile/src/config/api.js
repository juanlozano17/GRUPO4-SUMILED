import { Platform } from 'react-native';

const LOCAL_IP = '172.16.0.2';
const PORT = '3001'; // ⚠️ Confirma que sea el mismo puerto de tu API / Swagger

const getBaseUrl = () => {
  if (Platform.OS === 'web') {
    return `http://localhost:${PORT}/api`;
  }
  return `http://${LOCAL_IP}:${PORT}/api`;
};

export const API_URL = getBaseUrl();