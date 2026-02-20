import { useState, useEffect } from 'react';
import { api } from '../../services/api';
import axios from 'axios';

export interface Student {
  id: number;
  name: string;
  email: string;
  phone: string;
  address: string;
  photo?: string;
}

export function useStudents() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', address: '', photo: null as File | null });
  const [editingId, setEditingId] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewingStudent, setViewingStudent] = useState<Student | null>(null);
  const [expandedPhoto, setExpandedPhoto] = useState<string | null>(null);

  // Cria uma nova lista para filtrar aluno
  const filteredStudents = students.filter(student => 
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.phone.includes(searchTerm)
  );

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
    setFormData({ name: '', email: '', phone: '', address: '', photo: null });
  };

  // Fnc para abrir modal em modo edição
  const openEditModal = (student: Student) => {
    setEditingId(student.id);
    setFormData({
      name: student.name,
      email: student.email,
      phone: student.phone,
      address: student.address,
      photo: null
    });
    setIsModalOpen(true);
  };

// Fnc para criar/editar aluno
const handleSaveStudent = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    try {
      const payload = new FormData();
      payload.append('name', formData.name);
      payload.append('email', formData.email);
      payload.append('phone', formData.phone);
      payload.append('address', formData.address);
      
      // Só anexa a foto se o usuário tiver escolhido um arquivo
      if (formData.photo) {
        payload.append('photo', formData.photo);
      }

      if (editingId) {
        payload.append('_method', 'PUT');
        await api.post(`/students/${editingId}`, payload, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        alert('Aluno atualizado com sucesso!');
      } else {
        await api.post('/students', payload, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        alert('Aluno registado com sucesso!');
      }
      
      closeModal();
      fetchStudents();
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 409 && error.response?.data?.action === 'restore') {
            const wantToRestore = window.confirm(error.response.data.message);
            if (wantToRestore) {
                try {
                    await api.put(`/students/${error.response.data.id}/restore`);
                    alert('Inscrição restaurada com sucesso!');
                    closeModal();
                    fetchStudents();
                } catch {
                    alert('Erro ao restaurar aluno.');
                }
            }
            return;
        }

        const messages = error.response?.data?.messages;
        if (messages) {
          const errorString = Object.values(messages).join('\n');
          alert(`Atenção:\n${errorString}`);
        } else {
          console.error("Erro do Servidor:", error.response || error);
          alert('Erro ao guardar o aluno.');
        }
      }
    }
  };

  // Fnc para excluir aluno
  const handleDeleteStudent = async (id: number) => {
    // Pede confirmação antes de apagar
    if (window.confirm('Tem certeza que deseja excluir este aluno?')) {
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
    editingId,
    searchTerm,
    setSearchTerm,
    filteredStudents,
    viewingStudent,
    setViewingStudent,
    expandedPhoto,
    setExpandedPhoto
  };
}