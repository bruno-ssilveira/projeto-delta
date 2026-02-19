<?php

namespace App\Filters;

use CodeIgniter\Filters\FilterInterface;
use CodeIgniter\HTTP\RequestInterface;
use CodeIgniter\HTTP\ResponseInterface;

class AuthFilter implements FilterInterface
{
    public function before(RequestInterface $request, $arguments = null)
    {
        // Pega o cabeçalho "Authorization" da requisição
        $header = $request->getServer('HTTP_AUTHORIZATION');

        // Se não tiver o cabeçalho, bloqueia a entrada retornando erro 401
        if (!$header) {
            return \Config\Services::response()
                ->setJSON(['error' => 'Acesso não autorizado. É necessário enviar o Token.'])
                ->setStatusCode(ResponseInterface::HTTP_UNAUTHORIZED);
        }
    }

    public function after(RequestInterface $request, ResponseInterface $response, $arguments = null)
    {

    }
}