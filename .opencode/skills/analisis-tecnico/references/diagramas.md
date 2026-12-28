# Diagramas

Referencia de la Fase 4. Generar únicamente los diagramas adecuados para las evidencias y el alcance del análisis.

## Reglas generales

- No crear diagramas redundantes ni generar todos los tipos para todos los módulos.
- Usar Mermaid para diagramas compatibles, PlantUML para notación UML más formal y BPMN 2.0 solo cuando se reconstruya un proceso de negocio formal.
- Mantener los nombres y formatos existentes si el proyecto ya tiene convenciones establecidas.
- Legibilidad: si un diagrama supera ~25 nodos (o ~15 clases/entidades), dividirlo por módulo o subflujo. Debe poder leerse en una página sin hacer zoom.
- No generar una clase UML por cada archivo si eso vuelve ilegible el diagrama. Agrupar o dividir por módulo cuando sea necesario.
- Los detalles de estilo y renderizado están en `renderizado-docx.md`.

## 1. Diagrama de componentes

Representar módulos, componentes principales, servicios y dependencias.

Usar este diagrama como mapa general de la arquitectura existente.

## 2. Diagrama de clases

Representar las clases relevantes, sus atributos, métodos y asociaciones.

Priorizar las relaciones comprobadas en el código y distinguir las asociaciones inferidas.

## 3. Diagrama entidad-relación

Representar las tablas, claves primarias, claves foráneas y cardinalidades verificables.

Utilizar las migraciones como fuente principal de la estructura física y los modelos Eloquent como fuente complementaria.

Si una relación no está respaldada por una clave foránea, indicar que se trata de una relación lógica cuando corresponda. No presentar una relación de modelo como una restricción física de base de datos sin evidencia.

## 4. Diagrama de secuencia

Reconstruir interacciones relevantes desde la entrada del usuario hasta las operaciones de persistencia y la respuesta.

Ejemplos:

- Navegador → Livewire → servicio → Eloquent → base de datos.
- Ruta → middleware → controlador → servicio → integración externa.
- Evento → listener → notificación o trabajo en cola.

Incluir únicamente los participantes y las llamadas relevantes para el escenario estudiado. Marcar las partes inferidas o no verificadas.

## 5. Diagrama de actividades

Representar la lógica de ejecución, condiciones, alternativas y caminos de error.

Distinguir las decisiones reales del código de los casos que no hayan podido verificarse.

## 6. Diagrama de estados

Identificar los estados de una entidad y las transiciones que puedan comprobarse en las reglas de negocio, validaciones y operaciones existentes.

No inferir una máquina de estados completa solamente a partir de una columna de estado.

## 7. Diagrama de casos de uso

Identificar actores y funcionalidades accesibles mediante rutas, permisos y componentes.

Indicar cuándo la relación entre un actor y una funcionalidad es inferida, ya que el código no siempre permite conocer el comportamiento real de los usuarios.

## 8. Diagrama BPMN

Generar un modelo de proceso cuando se pueda reconstruir un flujo de negocio con responsables, tareas, decisiones y eventos.

Usar BPMN 2.0 para modelos formales cuando corresponda. No presentar un simple diagrama de flujo como si fuera un BPMN formal.

Si la información no permite reconstruir un proceso completo, representar únicamente el flujo comprobado e indicar las lagunas.

El modelo BPMN 2.0 se entrega como archivo `.bpmn` fuente. No se exige renderizarlo a SVG; si el entorno dispone de un renderizador BPMN compatible puede generarse un SVG opcional y enlazarse, pero nunca presentar el `.bpmn` como renderizado si no lo fue.

## 9. Diagrama de despliegue

Generarlo únicamente cuando exista evidencia de infraestructura (Docker, compose, CI/CD, configuración de servidores o topología declarada). Representar nodos, servicios y relaciones comprobadas sin inventar entornos, servidores ni componentes.
