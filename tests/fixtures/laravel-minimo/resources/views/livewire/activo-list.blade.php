<div>
    <input type="search" wire:model.live="search" placeholder="Buscar activo">
    <ul>
        @foreach ($activos as $activo)
            <li>{{ $activo->codigo }} - {{ $activo->nombre }}</li>
        @endforeach
    </ul>
</div>
