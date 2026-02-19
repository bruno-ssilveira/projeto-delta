<?php

namespace App\Models;

use CodeIgniter\Model;

class UserModel extends Model
{
    protected $table            = 'users';
    protected $primaryKey       = 'id';
    protected $useAutoIncrement = true;
    protected $returnType       = 'array';

    // Campos que podem ser manipulados (Segurança)
    protected $allowedFields    = ['email', 'password'];

    // MySQL já preenche o created_at sozinho
    protected $useTimestamps = false; 
}