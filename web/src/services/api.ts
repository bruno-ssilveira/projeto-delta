import axios from 'axios';

// Instância do Axios apontando para o servidor CodeIgniter
export const api = axios.create({
  baseURL: 'http://localhost:8080/api',
});