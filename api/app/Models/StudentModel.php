<?php

namespace App\Models;

use CodeIgniter\Model;

class StudentModel extends Model
{
    protected $table            = 'students';
    protected $primaryKey       = 'id';
    protected $useAutoIncrement = true;
    protected $returnType       = 'array';
    
    // Ativa a exclusão segura (Soft Delete) apenas preenchendo a data de exclusão e mantendo o registro para análises de dados.
    protected $useSoftDeletes   = true; 

    // Campos que podem ser preenchidos pelo usuário
    protected $allowedFields    = ['name', 'email', 'phone', 'address', 'photo'];

    // Gerenciamento automático de datas pelo CodeIgniter
    protected $useTimestamps = true;
    protected $createdField  = 'created_at';
    protected $updatedField  = 'updated_at';
    protected $deletedField  = 'deleted_at';
}