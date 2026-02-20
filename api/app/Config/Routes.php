<?php

use CodeIgniter\Router\RouteCollection;

/****** API Routes ******/

$routes->get('/', function() {
    return response()->setJSON(['status' => 'API Delta Global rodando com sucesso!']);
});

$routes->group('api', ['namespace' => 'App\Controllers\Api'], function($routes) {
    // Rota de Login
    $routes->post('login', 'AuthController::login');

    // Rotas de Alunos (cria os endpoints padrão RESTful)
    $routes->resource('students', ['controller' => 'StudentController', 'filter' => 'auth']);

    // Libera requisições
    $routes->options('(:any)', static function () {});
});