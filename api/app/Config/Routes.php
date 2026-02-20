<?php

use CodeIgniter\Router\RouteCollection;

/****** API Routes ******/

$routes->get('/', function() {
    return response()->setJSON(['status' => 'API Delta Global rodando com sucesso!']);
});

$routes->group('api', ['namespace' => 'App\Controllers\Api'], function($routes) {
    // Rota de Login
    $routes->post('login', 'AuthController::login');
    
    // Rota para restaurar um aluno excluído caso for regresso
    $routes->put('students/(:num)/restore', 'StudentController::restore/$1', ['filter' => 'auth']);

    // Rotas de Alunos (cria os endpoints padrão RESTful)
    $routes->resource('students', ['controller' => 'StudentController', 'filter' => 'auth']);

    // Libera requisições
    $routes->options('(:any)', static function () {});
});