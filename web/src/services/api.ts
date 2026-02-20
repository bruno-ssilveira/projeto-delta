import axios from 'axios';

// Instância do Axios apontando para o servidor CodeIgniter
export const api = axios.create({
  baseURL: 'http://localhost:8080/api',
});

// Intercepta as requisições antes de saírem para o servidor
api.interceptors.request.use((config) => {
  // Pega o token salvo no Login
  const token = localStorage.getItem('@Delta:token');
  
  // Se tiver token, injeta no cabeçalho de Autorização
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  
  return config;
});