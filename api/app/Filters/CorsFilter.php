<?php

namespace App\Filters;

use CodeIgniter\Filters\FilterInterface;
use CodeIgniter\HTTP\RequestInterface;
use CodeIgniter\HTTP\ResponseInterface;

class CorsFilter implements FilterInterface
{
    public function before(RequestInterface $request, $arguments = null)
    {
        $allowedOrigin = getenv('CORS_ORIGIN') ?: '*';

        // Autoriza qualquer origem
        header("Access-Control-Allow-Origin: {$allowedOrigin}");
        
        // Autoriza headers que o Axios precisa enviar
        header('Access-Control-Allow-Headers: Origin, X-Requested-With, Content-Type, Accept, Authorization');
        
        // Autoriza os métodos do CRUD
        header('Access-Control-Allow-Methods: GET, POST, OPTIONS, PUT, DELETE, PATCH');
        
        if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
            die();
        }
    }

    public function after(RequestInterface $request, ResponseInterface $response, $arguments = null)
    {
      
    }
}