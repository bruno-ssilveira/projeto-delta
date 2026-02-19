<?php

namespace App\Controllers\Api;

use CodeIgniter\RESTful\ResourceController;
use App\Models\UserModel;

class AuthController extends ResourceController
{
    protected $format = 'json';

    public function login()
    {
        // 1. Regras de validação
        $rules = [
            'email'    => 'required|valid_email',
            'password' => 'required'
        ];

        if (!$this->validate($rules)) {
            return $this->fail($this->validator->getErrors());
        }

        // 2. Pegar os dados JSON enviados
        $json = $this->request->getJSON();
        $email = $json->email ?? '';
        $password = $json->password ?? '';

        // 3. Buscar usuário no banco de dados
        $userModel = new UserModel(); 
        $user = $userModel->where('email', $email)->first();

        // 4. Verificar se usuário existe e a senha bate
        if (!$user || !password_verify($password, $user['password'])) {
            return $this->failUnauthorized('Email ou senha inválidos.');
        }

        // 5. Retornar sucesso com um token fictício
        return $this->respond([
            'message' => 'Login realizado com sucesso',
            'user' => [
                'id' => $user['id'],
                'email' => $user['email']
            ],
            'token' => bin2hex(random_bytes(32)) 
        ]);
    }
}