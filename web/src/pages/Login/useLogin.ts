import { useState } from 'react';
import { api } from '../../services/api';
import axios from 'axios';

export function useLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    setError('');

    try {
      // Vai no Back-end validar
      const response = await api.post('/login', { email, password });
      
      const { token, user } = response.data;

      // Salva no navegador
      localStorage.setItem('@Delta:token', token);
      localStorage.setItem('@Delta:user', JSON.stringify(user));

      alert('Login realizado com sucesso!');
      
    } catch (err) {
      if (axios.isAxiosError(err)) {
        console.error("Erro da API:", err.response?.data || err.message);
      } else {
        console.error("Erro genérico:", err);
      }
      setError('Credenciais inválidas. Tente novamente.');
    }
  };

  return {
    email,
    setEmail,
    password,
    setPassword,
    error,
    handleLogin
  };
}