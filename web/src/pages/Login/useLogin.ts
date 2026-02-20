import { useState } from 'react';
import { api } from '../../services/api';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export function useLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const navigate = useNavigate();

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

      navigate('/alunos');
      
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