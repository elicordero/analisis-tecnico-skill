<?php

use App\Http\Controllers\ActivoController;
use App\Livewire\ActivoList;
use Illuminate\Support\Facades\Route;

Route::middleware('auth')->group(function () {
    Route::get('/activos', ActivoList::class)->name('activos.index');
    Route::get('/activos/{activo}', [ActivoController::class, 'show'])->name('activos.show');
});
