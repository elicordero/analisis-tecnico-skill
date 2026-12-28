# Análisis de Laravel y Livewire

Referencia de la Fase 3. Inspeccionar solo lo que exista y seguir las referencias reales del código; no asumir estructuras por los nombres de los directorios.

## 1. Rutas y puntos de entrada

Seguir las rutas hasta sus controladores, componentes Livewire, closures o acciones correspondientes.

Identificar middleware, autenticación, autorización y parámetros relevantes.

Distinguir entre rutas registradas, rutas generadas por paquetes y rutas que no pudieron verificarse.

## 2. Componentes Livewire

Inspeccionar:

- Propiedades públicas y estado del componente.
- Métodos invocables.
- Métodos de ciclo de vida.
- Validaciones.
- Autorizaciones.
- Eventos escuchados y emitidos.
- Consultas y operaciones de persistencia.
- Vistas Blade asociadas.
- Componentes hijos y relaciones entre componentes.
- Servicios y clases externas utilizadas.
- Actualizaciones de estado y efectos secundarios relevantes.

Distinguir entre las acciones del usuario, los métodos internos y las operaciones de persistencia.

No asumir que una propiedad pública representa una columna de base de datos. Comprobar su uso antes de clasificarla.

## 3. Modelos Eloquent y base de datos

Inspeccionar:

- Atributos y casts.
- Relaciones declaradas.
- Claves primarias y foráneas.
- Scopes.
- Observers.
- Eventos del modelo.
- Soft deletes.
- Relaciones polimórficas.
- Tablas pivote.
- Restricciones presentes en migraciones.
- Consultas relevantes y operaciones de escritura.

Contrastar las relaciones declaradas en los modelos con las migraciones. Si existe una discrepancia, documentarla.

No ejecutar migraciones ni modificar la base de datos para realizar el análisis.

## 4. Servicios y procesos

Seguir las llamadas relevantes entre componentes, controladores, servicios, acciones, eventos, trabajos en cola y modelos.

Identificar transacciones, decisiones, excepciones y efectos secundarios cuando puedan comprobarse.

No interpretar una llamada a un método como prueba de que todas sus ramas se ejecutan en producción.

## 5. Seguridad y permisos

Identificar, cuando exista evidencia:

- Middleware de autenticación y autorización.
- Policies y Gates.
- Validaciones de entrada.
- Comprobaciones de propiedad o acceso a registros.
- Protección de operaciones sensibles.
- Límites entre roles, usuarios y módulos.

Documentar posibles ausencias o riesgos únicamente después de inspeccionar el flujo relevante. No declarar una vulnerabilidad solo porque una comprobación no aparece en un archivo aislado; seguir el flujo hasta donde sea posible.

## 6. Configuración, operación y mantenimiento

Inspeccionar, cuando exista evidencia:

- `.env.example`, usos de `env()` y archivos `config/*.php`: registrar únicamente nombres de variables y su propósito, nunca valores.
- Scripts de `composer.json` y `package.json`, `Makefile`, contenedores, CI/CD y comandos Artisan propios.
- Configuración de logs, colas, scheduler, caché, sesiones, filesystems y manejo de errores.
- Pruebas existentes y la forma de ejecutarlas.
- Documentación del proyecto orientada a desarrollo u operación, contrastada con el código.

Los pasos de despliegue u operación que no consten en el repositorio se registran como **No determinado** y se listan como verificación pendiente para el equipo; no se inventan.
