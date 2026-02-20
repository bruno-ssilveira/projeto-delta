import { useState, useEffect } from 'react';
import { api } from '../../services/api';
import axios from 'axios';

export interface Student {
  id: number;
  name: string;
  email: string;
  phone: string;
  address: string;
}

export function useStudents() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', address: '' });
  const [editingId, setEditingId] = useState<number | null>(null);

  // Fnc para buscar alunos
  const fetchStudents = async () => {
    try {
      const response = await api.get('/students');
      setStudents(response.data);
    } catch (error) {
      console.error('Erro ao buscar alunos:', error);
    } finally {
      setLoading(false);
    }
  };

  // O useEffect faz a busca rodar automaticamente assim que a tela abre
  useEffect(() => {
    fetchStudents();
  }, []);

  // Fnc para fechar/limpar modal
  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
    setFormData({ name: '', email: '', phone: '', address: '' });
  };

  // Fnc para abrir modal em modo edição
  const openEditModal = (student: Student) => {
    setEditingId(student.id);
    setFormData({
      name: student.name,
      email: student.email,
      phone: student.phone,
      address: student.address
    });
    setIsModalOpen(true);
  };

  // Fnc para criar/editar aluno
  const handleSaveStudent = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        // Se tem ID de edição, atualiza (PUT)
        await api.put(`/students/${editingId}`, formData);
        alert('Aluno atualizado com sucesso!');
      } else {
        // Se não tem ID, cria um novo (POST)
        await api.post('/students', formData);
        alert('Aluno registado com sucesso!');
      }
      
      closeModal();
      fetchStudents();
    } catch (error) {
      if (axios.isAxiosError(error)) {
        alert(error.response?.data?.messages?.email || 'Erro ao guardar o aluno.');
      }
    }
  };

  // Fnc para excluir aluno
  const handleDeleteStudent = async (id: number) => {
    // Pede confirmação antes de apagar
    if (window.confirm('Tem a certeza que deseja excluir este aluno? Esta ação não pode ser desfeita.')) {
      try {
        await api.delete(`/students/${id}`);
        fetchStudents(); // Recarrega a lista
        alert('Aluno excluído com sucesso!');
      } catch {
        alert('Erro ao excluir o aluno.');
      }
    }
  };

  return { 
    students, 
    loading, 
    isModalOpen, 
    setIsModalOpen, 
    formData, 
    setFormData, 
    handleSaveStudent,
    openEditModal,
    closeModal,
    handleDeleteStudent,
    editingId
  };
}