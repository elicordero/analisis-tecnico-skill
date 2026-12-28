<?php

namespace App\Livewire;

use App\Models\Activo;
use Livewire\Component;

class ActivoList extends Component
{
    public string $search = '';

    public function render()
    {
        $activos = Activo::activos()
            ->where('nombre', 'like', "%{$this->search}%")
            ->orderBy('nombre')
            ->get();

        return view('livewire.activo-list', [
            'activos' => $activos,
        ]);
    }
}
