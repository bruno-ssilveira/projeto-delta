<?php

namespace App\Controllers\Api;

use CodeIgniter\RESTful\ResourceController;

class StudentController extends ResourceController
{
    protected $modelName = 'App\Models\StudentModel';
    protected $format    = 'json';

    // Fnc para listar todos alunos cadastrados (GET /api/students)
    public function index()
    {
        $alunos = $this->model->findAll();
        return $this->respond($alunos);
    }

    // Fnc para visualizar dados de um aluno especifico (GET /api/students/{id})
    public function show($id = null)
    {
        $aluno = $this->model->find($id);
        
        if ($aluno) {
            return $this->respond($aluno);
        }
        
        return $this->failNotFound('Aluno não encontrado.');
    }

    // Fnc para adicionar novo aluno (POST /api/students)
    public function create()
    {
        // Regras de validação
        $rules = [
            'name'    => [
                'rules'  => 'required|min_length[3]',
                'errors' => [
                    'required'   => 'O campo Nome é obrigatório.',
                    'min_length' => 'O Nome deve ter pelo menos 3 caracteres.'
                ]
            ],
            'email'   => [
                'rules'  => 'required|valid_email',
                'errors' => [
                    'required'    => 'O campo E-mail é obrigatório.',
                    'valid_email' => 'Por favor, insira um e-mail válido (ex: email@dominio.com).'
                ]
            ],
            'phone'   => [
                'rules'  => 'required|numeric', // Bloqueia letras no backend
                'errors' => [
                    'required' => 'O campo Telefone é obrigatório.',
                    'numeric'  => 'O campo Telefone deve conter APENAS NÚMEROS.'
                ]
            ],
            'address' => [
                'rules'  => 'required',
                'errors' => [
                    'required' => 'O campo Endereço é obrigatório.'
                ]
            ],
            'photo'   => [
                'rules'  => 'permit_empty|is_image[photo]|mime_in[photo,image/jpg,image/jpeg,image/png,image/webp]|max_size[photo,2048]',
                'errors' => [
                    'is_image' => 'O arquivo enviado não é uma imagem válida.',
                    'mime_in'  => 'A foto deve estar no formato JPG, JPEG, PNG ou WEBP.',
                    'max_size' => 'A foto não pode ter mais de 2MB.'
                ]
            ],
        ];

        if (!$this->validate($rules)) {
            return $this->response->setStatusCode(400)->setJSON([
                'messages' => $this->validator->getErrors()
            ]);
        }

        $json = [];
        $contentType = $this->request->getHeaderLine('Content-Type');
        if (strpos($contentType, 'application/json') !== false) {
            $json = $this->request->getJSON(true) ?? [];
        }
        $email   = $json['email']   ?? $this->request->getVar('email');
        $phone   = $json['phone']   ?? $this->request->getVar('phone');
        $name    = $json['name']    ?? $this->request->getVar('name');
        $address = $json['address'] ?? $this->request->getVar('address');

        // Caso for um aluno inativo, faz restauração
        $deletedStudent = $this->model->withDeleted()
                                      ->where('deleted_at IS NOT NULL')
                                      ->groupStart()
                                          ->where('email', $email)
                                          ->orWhere('phone', $phone)
                                          ->orWhere('name', $name)
                                      ->groupEnd()
                                      ->first();

        if ($deletedStudent) {
            $campo = 'dado';
            if ($deletedStudent['email'] === $email) $campo = 'e-mail';
            elseif ($deletedStudent['phone'] === $phone) $campo = 'telefone';
            elseif ($deletedStudent['name'] === $name) $campo = 'nome';

            return $this->response->setStatusCode(409)->setJSON([
                'action'  => 'restore',
                'id'      => $deletedStudent['id'],
                'message' => "O {$campo} introduzido já pertence a um aluno inativo. Deseja restaurar a inscrição deste aluno?"
            ]);
        }

        // Verifica se já existe um aluno ATIVO com os dados inseridos, evitando duplicação
        $activeStudent = $this->model->groupStart()
                                     ->where('email', $email)
                                     ->orWhere('phone', $phone)
                                     ->orWhere('name', $name)
                                     ->groupEnd()
                                     ->first();

        if ($activeStudent) {
            $campo = 'dado';
            if ($activeStudent['email'] === $email) $campo = 'e-mail';
            elseif ($activeStudent['phone'] === $phone) $campo = 'telefone';
            elseif ($activeStudent['name'] === $name) $campo = 'nome';

            return $this->response->setStatusCode(400)->setJSON([
                'messages' => [
                    'conflict' => "Este {$campo} já está registado num aluno ativo. Por favor, verifique os dados."
                ]
            ]);
        }

        // Upload da foto
        $photoName = null;
        $file = $this->request->getFile('photo');
        
        if ($file && $file->isValid() && !$file->hasMoved()) {
            // Gera um nome aleatório único para não haver conflitos (ex: 168434_foto.jpg)
            $photoName = $file->getRandomName();
            // Salva na pasta public/uploads/students
            $file->move(ROOTPATH . 'public/uploads/students', $photoName);
        }
        
        // Salva o aluno
        $data = [
            'name'    => $name,
            'email'   => $email,
            'phone'   => $phone,
            'address' => $address,
            'photo'   => $photoName
        ];

        $this->model->insert($data);
        $data['id'] = $this->model->getInsertID();

        return $this->respondCreated($data, 'Aluno cadastrado com sucesso.');
    }

    // Fnc atualiza informações de um aluno (PUT /api/students/{id})
    public function update($id = null)
    {
        $alunoAntigo = $this->model->find($id);
        
        if (!$alunoAntigo) {
            return $this->failNotFound('Aluno não encontrado para atualização.');
        }

        $json = [];
        $contentType = $this->request->getHeaderLine('Content-Type');
        if (strpos($contentType, 'application/json') !== false) {
            $json = $this->request->getJSON(true) ?? [];
        }
        
        $data = [
            'name'    => $json['name']    ?? $this->request->getVar('name'),
            'email'   => $json['email']   ?? $this->request->getVar('email'),
            'phone'   => $json['phone']   ?? $this->request->getVar('phone'),
            'address' => $json['address'] ?? $this->request->getVar('address'),
        ];

        // Processa a nova foto se for enviada
        $file = $this->request->getFile('photo');
        
        if ($file && $file->isValid() && !$file->hasMoved()) {
            $photoName = $file->getRandomName();
            $file->move(ROOTPATH . 'public/uploads/students', $photoName);
            $data['photo'] = $photoName;

            // Se o aluno já tinha uma foto, apaga a antiga para não acumular lixo no servidor
            if (!empty($alunoAntigo['photo']) && file_exists(ROOTPATH . 'public/uploads/students/' . $alunoAntigo['photo'])) {
                unlink(ROOTPATH . 'public/uploads/students/' . $alunoAntigo['photo']);
            }
        }

        $this->model->update($id, $data);
        
        return $this->respond([
            'message' => 'Aluno atualizado com sucesso.',
            'data'    => $data
        ]);
    }

    // Fnc aplica data de deleção do aluno (DELETE /api/students/{id})
    public function delete($id = null)
    {
        if (!$this->model->find($id)) {
            return $this->failNotFound('Aluno não encontrado.');
        }

        $this->model->delete($id);
        
        return $this->respondDeleted(['id' => $id, 'message' => 'Aluno excluído com sucesso.']);
    }

    // Fnc restaura aluno inativo (PUT /api/students/{id}/restore)
    public function restore($id)
    {
        // Limpa a data de deleted_at
        $this->model->builder()->where('id', $id)->update(['deleted_at' => null]);
        
        return $this->response->setJSON(['message' => 'Aluno restaurado com sucesso!']);
    }
}