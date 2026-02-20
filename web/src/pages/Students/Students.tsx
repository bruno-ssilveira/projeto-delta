import { useStudents } from './useStudents';
import { useNavigate } from 'react-router-dom';

export function Students() {
  const {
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
    setExpandedPhoto,
  } = useStudents();
  const navigate = useNavigate();

  // Fnc para deslogar
  const handleLogout = () => {
    localStorage.removeItem('@Delta:token');
    localStorage.removeItem('@Delta:user');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Alunos</h1>
          <button 
            onClick={handleLogout}
            className="text-gray-600 hover:text-red-600 font-medium transition-colors"
          >
            Sair do Sistema
          </button>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="p-6 border-b border-gray-200 flex justify-between items-center bg-gray-50">
            <h2 className="text-lg font-semibold text-gray-700">Listagem Geral</h2>
            
            <input
              type="text"
              placeholder="Buscar por nome, e-mail ou telefone..."
              className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-md outline-none focus:border-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition font-medium cursor-pointer">
              + Novo Aluno
            </button>
          </div>

          {loading ? (
            <div className="p-8 text-center text-gray-500">Buscando alunos no servidor...</div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white border-b border-gray-200 text-sm text-gray-600 uppercase tracking-wider">
                  <th className="p-4 font-semibold">Nome</th>
                  <th className="p-4 font-semibold">E-mail</th>
                  <th className="p-4 font-semibold">Telefone</th>
                  <th className="p-4 font-semibold text-center">Ações</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="p-8 text-center text-gray-500">Nenhum aluno cadastrado ainda.</td>
                  </tr>
                ) : (
                  filteredStudents.map((student) => (
                    <tr key={student.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                      <td className="p-4 text-gray-800 font-medium">
                        {student.photo ? (
                          <img 
                            src={`http://localhost:8080/uploads/students/${student.photo}`} 
                            alt={student.name} 
                            className="w-10 h-10 rounded-full object-cover border border-gray-200 cursor-pointer hover:opacity-80 transition-opacity"
                            onClick={() => setExpandedPhoto(`http://localhost:8080/uploads/students/${student.photo}`)}
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
                            {student.name.charAt(0).toUpperCase()}
                          </div>
                        )}
                        {student.name}
                      </td>
                      <td className="p-4 text-gray-600">{student.email}</td>
                      <td className="p-4 text-gray-600">{student.phone}</td>
                      <td className="p-4 text-center">
                        <button 
                          onClick={() => setViewingStudent(student)}
                          className="text-gray-500 hover:text-gray-700 mr-4 font-medium transition-colors cursor-pointer"
                          title="Ver todos os detalhes"
                        >
                          🔍
                        </button>
                        <button
                          onClick={() => openEditModal(student)}
                          className="text-blue-500 hover:text-blue-700 mr-4 font-medium cursor-pointer"
                        >
                          Editar
                        </button>
                        <button
                          onClick={() => handleDeleteStudent(student.id)}
                          className="text-red-500 hover:text-red-700 font-medium cursor-pointer"
                        >
                          Excluir
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* MODAL DE CRIAÇÃO/EDIÇÃO DE ALUNO */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 w-full max-w-md shadow-xl">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">
              {editingId ? 'Editar Aluno' : 'Novo Aluno'}
            </h2>
            
            <form onSubmit={handleSaveStudent} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nome Completo</label>
                <input
                  type="text"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md outline-none focus:border-blue-500"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">E-mail</label>
                <input
                  type="email"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md outline-none focus:border-blue-500"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Telefone</label>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={15}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md outline-none focus:border-blue-500"
                  value={formData.phone}
                  onChange={(e) => {
                    const somenteNumeros = e.target.value.replace(/\D/g, '');
                    setFormData({ ...formData, phone: somenteNumeros });}}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Endereço</label>
                <input
                  type="text"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md outline-none focus:border-blue-500"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Foto de Perfil</label>
                <input
                  type="file"
                  accept="image/png, image/jpeg, image/jpg, image/webp"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md outline-none focus:border-blue-500"
                  onChange={(e) => {
                    if (e.target.files && e.target.files.length > 0) {
                      setFormData({ ...formData, photo: e.target.files[0] });
                    }
                  }}
                />
              </div>

              <div className="flex justify-end gap-3 mt-8">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-md font-medium transition"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium transition"
                >
                  Guardar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL DA LUPA (Ver Detalhes) */}
      {viewingStudent && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 w-full max-w-md shadow-xl relative">
            
            <button 
              onClick={() => setViewingStudent(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 font-bold text-xl"
            >
              &times;
            </button>

            <h2 className="text-2xl font-bold mb-6 text-gray-800 border-b pb-2">Detalhes do Aluno</h2>
            
            <div className="space-y-4">
              {viewingStudent.photo ? (
                <img 
                  src={`http://localhost:8080/uploads/students/${viewingStudent.photo}`} 
                  alt="Foto do Aluno" 
                  // Adicionamos cursor-pointer, hover e o onClick
                  className="w-24 h-24 rounded-full mx-auto object-cover border-4 border-white shadow-lg cursor-pointer hover:opacity-80 transition-opacity"
                  onClick={() => setExpandedPhoto(`http://localhost:8080/uploads/students/${viewingStudent.photo}`)}
                />
              ) : (
                <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto flex items-center justify-center border-2 border-dashed border-gray-400">
                  <span className="text-gray-400 text-sm">Sem Foto</span>
                </div>
              )}

              <div>
                <span className="block text-sm text-gray-500 font-semibold uppercase">Nome Completo</span>
                <p className="text-gray-800 text-lg">{viewingStudent.name}</p>
              </div>
              
              <div>
                <span className="block text-sm text-gray-500 font-semibold uppercase">E-mail</span>
                <p className="text-gray-800">{viewingStudent.email}</p>
              </div>

              <div>
                <span className="block text-sm text-gray-500 font-semibold uppercase">Telefone</span>
                <p className="text-gray-800">{viewingStudent.phone}</p>
              </div>

              <div>
                <span className="block text-sm text-gray-500 font-semibold uppercase">Endereço Completo</span>
                <p className="text-gray-800 bg-gray-50 p-3 rounded border border-gray-100 mt-1">
                  {viewingStudent.address}
                </p>
              </div>
            </div>

            <div className="mt-8 flex justify-end">
              <button
                onClick={() => setViewingStudent(null)}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium transition w-full"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL DA FOTO EXPANDIDA */}
      {expandedPhoto && (
        <div 
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-60 p-4 cursor-pointer"
          onClick={() => setExpandedPhoto(null)} // Fecha ao clicar fora
        >
          {/* Botão de Fechar */}
          <button 
            onClick={() => setExpandedPhoto(null)}
            className="absolute top-6 right-6 text-white hover:text-gray-300 font-bold text-4xl transition-colors"
          >
            &times;
          </button>
          
          <img 
            src={expandedPhoto} 
            alt="Foto Expandida" 
            className="max-w-full max-h-[90vh] rounded-lg shadow-2xl cursor-default"
            onClick={(e) => e.stopPropagation()} // Impede que clicar na própria foto a feche
          />
        </div>
      )}

    </div>
  );
}