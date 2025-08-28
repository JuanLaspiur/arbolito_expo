import axios from 'axios';
import Constants from 'expo-constants';

const { API_URL, API_KEY } = Constants.expoConfig?.extra || {};
// Crear una instancia de Axios apuntando a la carpeta `data` local
const api = axios.create({
  baseURL: API_URL || 'http://localhost:3000', // depende de dónde estés sirviendo el JSON
  headers: {
    'Content-Type': 'application/json',
  },
});


