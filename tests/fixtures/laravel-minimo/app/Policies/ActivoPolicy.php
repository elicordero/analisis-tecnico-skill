<?php

namespace App\Policies;

use App\Models\Activo;
use App\Models\User;

class ActivoPolicy
{
    public function view(User $user, Activo $activo): bool
    {
        return $user->can('ver-activos');
    }

    public function update(User $user, Activo $activo): bool
    {
        return $user->can('editar-activos');
    }
}
