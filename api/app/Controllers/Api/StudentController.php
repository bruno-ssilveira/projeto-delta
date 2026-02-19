<?php

namespace App\Controllers\Api;

use CodeIgniter\RESTful\ResourceController;

class StudentController extends ResourceController
{
    protected $modelName = 'App\Models\StudentModel';
    protected $format    = 'json';

    // 1. Listar todos os alunos cadastrados (GET /api/students)
    public function index()
    {
        $alunos = $this->model->findAll();
        return $this->respond($alunos);
    }

    // 2. Visualizar os detalhes de um aluno específico (GET /api/students/{id})
    public function show($id = null)
    {
        $aluno = $this->model->find($id);
        
        if ($aluno) {
            return $this->respond($aluno);
        }
        
        return $this->failNotFound('Aluno não encontrado.');
    }

    // 3. Adicionar um novo aluno (POST /api/students)
    public function create()
    {
        // Regras de validação
        $rules = [
            'name'    => 'required|min_length[3]',
            'email'   => 'required|valid_email|is_unique[students.email]',
            'phone'   => 'required',
            'address' => 'required'
        ];

        if (!$this->validate($rules)) {
            return $this->fail($this->validator->getErrors());
        }

        // Pega os dados JSON enviados
        $data = $this->request->getJSON(true);

        // Salva no banco de dados
        $this->model->insert($data);
        $data['id'] = $this->model->getInsertID();

        return $this->respondCreated($data, 'Aluno cadastrado com sucesso.');
    }

    // 4. Atualizar as informações de um aluno (PUT /api/students/{id})
    public function update($id = null)
    {
        // Verifica se o aluno existe primeiro
        if (!$this->model->find($id)) {
            return $this->failNotFound('Aluno não encontrado para atualização.');
        }

        $data = $this->request->getJSON(true);

        // Atualiza no banco
        $this->model->update($id, $data);
        
        return $this->respond([
            'message' => 'Aluno atualizado com sucesso.',
            'data'    => $data
        ]);
    }

    // 5. Excluir um aluno do sistema (DELETE /api/students/{id})
    public function delete($id = null)
    {
        if (!$this->model->find($id)) {
            return $this->failNotFound('Aluno não encontrado.');
        }

        // Preenche coluna deleted_at
        $this->model->delete($id);
        
        return $this->respondDeleted(['id' => $id, 'message' => 'Aluno excluído com sucesso.']);
    }
}