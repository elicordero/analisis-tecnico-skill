<?php

namespace App\Http\Controllers;

use App\Models\Activo;
use Illuminate\View\View;

class ActivoController extends Controller
{
    public function show(Activo $activo): View
    {
        $this->authorize('view', $activo);

        return view('activos.show', [
            'activo' => $activo,
        ]);
    }
}
