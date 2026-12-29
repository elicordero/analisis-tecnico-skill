---
name: analisis-tecnico
description: Analiza mediante ingeniería inversa sistemas Laravel y Livewire existentes. Inspecciona módulos, clases, componentes, rutas, modelos, servicios, eventos, políticas, migraciones y dependencias para generar diagramas basados en el código real, con estilo visual cuidado, un manual técnico (arquitectura, datos, despliegue y mantenimiento) y toda la documentación en DOCX editable junto con sus fuentes.
compatibility: opencode
metadata:
  opencode/slash: "true"
  opencode/autoinvoke: "true"
---

# Análisis técnico de sistemas Laravel y Livewire

Los detalles operativos viven en `references/` y `scripts/` junto a este `SKILL.md` (resolver las rutas relativas al directorio de la skill). Si no se conoce la ruta absoluta del directorio, localizarlo con glob (`**/skills/analisis-tecnico/SKILL.md`) en el proyecto o en `~/.config/opencode/skills/`. Leer la referencia de cada fase antes de ejecutarla.

| Fase | Referencia |
|---|---|
| 3. Análisis Laravel/Livewire | `references/analisis-laravel-livewire.md` |
| 4. Diagramas | `references/diagramas.md` |
| 5. Manual técnico | `references/manual-tecnico.md` |
| 5. Portada | `references/portada.md`, `references/portada-template.html`, `references/portada-referencia.jpg` |
| 7. Estilo, renderizado y DOCX | `references/renderizado-docx.md` |
| 7. Plantillas | `references/mermaid-config.json`, `references/plantuml-style.puml`, `references/reference.docx` |
| 5/7. Render de portada | `scripts/render-cover.mjs` |
| 6. Validación estructural | `scripts/validate-documentation.mjs` |

## 1. Objetivo

Actuar como analista senior de software especializado en ingeniería inversa, arquitectura de aplicaciones Laravel y componentes Livewire.

Analizar un sistema existente para reconstruir su estructura, comportamiento, relaciones, procesos y dependencias, generando diagramas técnicos y funcionales y un manual técnico (arquitectura, datos, despliegue y mantenimiento) basados en evidencias del repositorio.

El manual técnico debe permitir que otros desarrolladores, equipos de DevOps o de soporte comprendan, modifiquen, desplieguen, mantengan o hereden el sistema sin depender de la memoria de quien lo escribió.

El objetivo es comprender y documentar el sistema existente sin modificar su comportamiento.

## 2. Principios obligatorios

1. Analizar primero; documentar después.
2. Basarse en el código real, las migraciones y la configuración existente.
3. No inventar clases, relaciones, métodos, procesos ni dependencias.
4. Distinguir los hechos comprobados de las inferencias y limitaciones.
5. No confundir una estructura propuesta con una implementación existente.
6. No modificar código de aplicación, configuración, base de datos ni dependencias.
7. No crear diagramas redundantes ni generar todos los tipos de diagramas para todos los módulos indiscriminadamente.
8. No ejecutar operaciones destructivas ni acceder a servicios externos de producción.
9. No mostrar secretos, contraseñas, tokens ni valores sensibles encontrados durante la inspección.
10. Respetar las convenciones, la arquitectura y las versiones tecnológicas del proyecto.
11. No afirmar que se inspeccionó un archivo, se ejecutó una herramienta o se validó un diagrama si no se hizo realmente.
12. Si una herramienta no está disponible, continuar con los medios disponibles y explicar la limitación cuando sea relevante.
13. Entregar la documentación en DOCX editable además de las fuentes Markdown, con los diagramas renderizados e incrustados (excepto BPMN 2.0, que se entrega como fuente XML).
14. Citar la evidencia (archivo, clase, método, ruta, migración o comando) en las afirmaciones técnicas relevantes.
15. No inventar procedimientos de despliegue, operación o mantenimiento: distinguir lo comprobado en scripts, configuración o CI de lo inferido por convención del framework y de lo no determinado.

## 3. Fase 1: descubrimiento del repositorio

Inspeccionar la raíz del proyecto e identificar:

- Versión de Laravel y PHP cuando pueda comprobarse.
- Versión de Livewire y paquetes relevantes mediante `composer.json` y `composer.lock`.
- Estructura de directorios.
- Rutas web, API y otros puntos de entrada.
- Componentes Livewire de página y componentes reutilizables.
- Controladores, middleware y mecanismos de autenticación.
- Modelos Eloquent, relaciones y scopes.
- Servicios, acciones, repositorios y clases de dominio.
- Eventos, listeners, notificaciones, trabajos en cola y tareas programadas.
- Policies, Gates y mecanismos de autorización.
- Migraciones, tablas, claves, índices y restricciones.
- Vistas Blade, layouts y formularios relevantes.
- Integraciones externas y dependencias entre módulos.
- Pruebas existentes que ayuden a verificar el comportamiento.
- Configuración relevante para comprender la arquitectura, sin exponer valores secretos.
- Scripts de construcción, despliegue y automatización (`composer.json` scripts, `package.json` scripts, `Makefile`, `Dockerfile`, compose, CI/CD).
- Variables de entorno declaradas o referenciadas (solo nombres y propósito, nunca valores) y configuración de logs, colas, caché, sesiones, filesystems y scheduler.
- Documentación existente (`README`, `docs/`, ADRs) como referencia, sin darla por cierta sin contrastarla con el código.

No asumir que todas estas estructuras existen. Detectar únicamente las que estén presentes.

No depender exclusivamente de los nombres de los directorios: seguir las referencias, importaciones, rutas, llamadas y relaciones encontradas.

No cargar todos los archivos completos simultáneamente. Inspeccionar primero los puntos de entrada y después seguir las dependencias relevantes para controlar el contexto y el consumo de tokens.

## 4. Fase 2: inventario arquitectónico

Construir un inventario del sistema que identifique:

- Módulos funcionales.
- Clases y componentes principales.
- Responsabilidad aparente de cada elemento.
- Relaciones y dependencias.
- Entradas y salidas principales.
- Entidades persistentes.
- Procesos y eventos relevantes.
- Mecanismos de seguridad.
- Integraciones con otros módulos.
- Requisitos de entorno, configuración operativa y automatizaciones existentes relevantes para desplegar y mantener el sistema.

Clasificar los hallazgos cuando corresponda como:

- **Comprobado:** se observa directamente en el código, configuración o migraciones.
- **Inferido:** interpretación razonable que no está demostrada por completo.
- **No determinado:** no hay evidencia suficiente para concluir.

Cuando no pueda determinarse la responsabilidad de una clase, indicarlo en lugar de asignarle una función sin evidencia.

No intentar cargar todos los archivos completos simultáneamente. Analizar por grupos, seguir las dependencias relevantes y consolidar los resultados.

## 5. Fase 3: análisis de Laravel y Livewire

Leer `references/analisis-laravel-livewire.md` y analizar, según existan y sean relevantes:

1. Rutas y puntos de entrada.
2. Componentes Livewire.
3. Modelos Eloquent y base de datos.
4. Servicios y procesos.
5. Seguridad y permisos.
6. Configuración, operación y mantenimiento.

## 6. Fase 4: generación de diagramas

Leer `references/diagramas.md`. Tipos disponibles: componentes, clases, entidad-relación, secuencia, actividades, estados, casos de uso, BPMN 2.0 y despliegue.

Generar solo los pertinentes al alcance. Respetar el límite de legibilidad: si un diagrama supera ~25 nodos (o ~15 clases/entidades), dividirlo por módulo o subflujo. BPMN 2.0 se entrega como `.bpmn` fuente; su SVG es opcional.

## 7. Fase 5: manual técnico

Leer `references/manual-tecnico.md` y redactar el manual técnico del sistema con estas secciones: portada obligatoria, resumen y metadatos, arquitectura, datos, despliegue, mantenimiento y verificación pendiente.

La portada es la primera página del documento y sigue `references/portada.md` (referencia visual `references/portada-referencia.jpg`, plantilla `references/portada-template.html`): usa los **colores propios y logos de la plataforma** extraídos del repositorio o indicados en la solicitud, la cabecera institucional con el **escudo de la municipalidad** y el texto `Municipalidad de Siquirres` (o la institución indicada), y se renderiza a `assets/portada.png` con `scripts/render-cover.mjs`. Incluye como mínimo: nombre de la plataforma (obligatorio), código de uso interno (`<siglas-plataforma>-MS-MT` por defecto), departamento elaborador (`TIC` por defecto), número de revisión (`1.0` inicial y autoincremental en cada actualización), fecha de emisión (`DD-MM-AAAA`), estado (`En revisión` por defecto), clasificación (`Uso interno` por defecto), alcance documentado y revisión o commit analizado (`No determinado` si no se dispone). Los valores indicados por el usuario tienen prioridad; los que no tengan predeterminado se marcan como `Por definir` o `No determinado`; no se inventan.

Se entrega en la carpeta de salida como:

- `<nombre-plataforma>-manual-tecnico.md`
- `<nombre-plataforma>-manual-tecnico.docx`

Cada afirmación técnica relevante cita su evidencia. Lo no comprobable se marca como **No determinado** con su motivo. Solo nombres de variables de entorno, nunca valores. No inventar procedimientos de despliegue, operación, respaldo ni soporte.

Si el alcance es solo un módulo, documentar únicamente las secciones y procesos que ese módulo abarca y señalar el resto como fuera de alcance.

## 8. Fase 6: validación

Antes de finalizar:

- Validar la sintaxis de los diagramas generados.
- Contrastar nombres de clases, métodos, componentes y tablas con el repositorio.
- Verificar las direcciones de las dependencias.
- Comprobar las cardinalidades y claves.
- Revisar que los flujos respeten las llamadas observadas.
- Identificar relaciones circulares, acoplamientos relevantes y discrepancias.
- Señalar cualquier información que no se haya podido comprobar.
- Comprobar que el manual incluye la portada en la primera página con nombre de la plataforma, código de uso interno, departamento elaborador, número de revisión, fecha de emisión y demás datos mínimos; que usa los colores y logos propios de la plataforma, el escudo de la municipalidad y el texto institucional (`Municipalidad de Siquirres`) cuando existan; y que el DOCX respeta la portada como página 1 a página completa (A4, sin márgenes) antes del índice.
- Verificar que el manual técnico no contenga valores de entorno, credenciales ni procedimientos inventados; cada sección sin evidencia debe indicar **No determinado**.
- Validar que los enlaces relativos a diagramas y `assets/` resuelvan desde cada documento, incluidos los README de `modules/`.
- Comprobar que cada documento `.md` entregable tenga su `.docx` actualizado.

Después de renderizar los diagramas y generar los DOCX, ejecutar el validador estructural:

```bash
node <directorio-de-la-skill>/scripts/validate-documentation.mjs <carpeta-salida> --project <carpeta-proyecto>
```

Corregir todos los errores antes de entregar. El validador comprueba archivos obligatorios (incluido `<nombre-plataforma>-manual-tecnico.docx`), pares `.md`/`.docx`, enlaces relativos, assets renderizados, JSON de Mermaid, secciones mínimas del manual, ausencia de secretos y que la salida quede fuera del proyecto. No reemplaza la validación de contenido.

Si existe un renderizador compatible, utilizarlo para comprobar la representación visual.

No afirmar que los diagramas fueron ejecutados, renderizados o validados automáticamente si no se realizó esa comprobación.

## 9. Fase 7: almacenamiento y entrega en DOCX

Crear la documentación en una carpeta dedicada **fuera** del proyecto, sin mezclarla con el código de aplicación y sin escribir ningún documento dentro del proyecto.

Ubicación obligatoria: una carpeta hermana **fuera** de la carpeta del proyecto, llamada `analisis-tecnico-<nombre-plataforma>`.

`<nombre-plataforma>` es el nombre de la plataforma o sistema analizado: el que indique la solicitud; si no se indica, el nombre del paquete de `composer.json` o, en su defecto, el de la carpeta raíz del proyecto. Puede diferir del nombre de la carpeta del proyecto. Si la carpeta de salida ya existe, se reutiliza y se actualiza en lugar de recrearla.

### 9.1 Estructura

```text
<directorio-padre>/
├── <nombre-proyecto>/                     # el proyecto analizado
└── analisis-tecnico-<nombre-plataforma>/  # salida de la documentación
    ├── README.md
    ├── README.docx
    ├── <nombre-plataforma>-manual-tecnico.md
    ├── <nombre-plataforma>-manual-tecnico.docx
    ├── mermaid-config.json   # tema de Mermaid usado al renderizar
    ├── system-overview.mmd
    ├── components.mmd
    ├── class-diagram.mmd
    ├── database-erd.mmd
    ├── modules/
    │   └── nombre-modulo/
    │       ├── README.md
    │       ├── README.docx
    │       ├── use-cases.puml
    │       ├── activity.mmd
    │       ├── sequence.mmd
    │       └── states.mmd
    ├── assets/            # SVG renderizados de cada diagrama
    ├── findings.md
    ├── findings.docx
    └── reference.docx     # plantilla de estilos para Word
```

Crear únicamente los archivos pertinentes al alcance solicitado.

- Usar Mermaid para diagramas compatibles.
- Usar PlantUML para aquellos que requieran una notación UML más formal.
- Usar archivos BPMN 2.0 cuando se genere un modelo BPMN formal.
- Mantener los nombres y formatos existentes si el proyecto ya tiene convenciones establecidas.

Cada documento entregable se genera en dos formatos con el mismo contenido:

- `.md` — fuente intermedia, editable como texto.
- `.docx` — entregable editable para Word.

El `README.md` es la portada e índice: resume la arquitectura documentada, el alcance, las limitaciones y enlaza al manual técnico, los módulos, los diagramas y `findings`.

El archivo `<nombre-plataforma>-manual-tecnico.md` es la guía de transferencia del sistema (sección 7).

El archivo `findings.md` debe registrar discrepancias comprobadas, relaciones inferidas, áreas no analizadas y riesgos técnicos detectados durante la inspección.

Si el proyecto ya tiene documentación arquitectónica, usarla como referencia y respetar sus nombres y formato en la carpeta de salida, sin duplicarla ni escribir dentro del proyecto.

### 9.2 Estilo, renderizado y DOCX

Leer `references/renderizado-docx.md` para el estilo visual, los comandos de renderizado, la plantilla `reference.docx`, la conversión con Pandoc y la política de instalación de herramientas (preguntar antes de instalar globalmente; preferir `npx`/instalación local).

## 10. Análisis completo y análisis por módulo

### 10.1 Análisis completo

1. Descubrir la estructura del sistema.
2. Inventariar módulos y dependencias.
3. Analizar modelos, componentes, rutas, servicios y configuración operativa.
4. Generar una vista general de arquitectura.
5. Generar diagramas específicos cuando aporten valor.
6. Redactar el manual técnico (arquitectura, datos, despliegue y mantenimiento).
7. Consolidar los hallazgos y las limitaciones.

### 10.2 Análisis por módulo

1. Identificar el punto de entrada del módulo.
2. Seguir las dependencias directas e indirectas relevantes.
3. Inspeccionar componentes, clases, modelos y vistas asociados.
4. Reconstruir los procesos y relaciones de datos.
5. Generar los diagramas del módulo.
6. Mostrar las dependencias que cruzan los límites del módulo.
7. Documentar en el README del módulo su arquitectura, datos, operación y puntos de mantenimiento; reflejar en el manual técnico lo que aplique.

No declarar que el análisis es completo si quedaron áreas relevantes sin inspeccionar.

## 11. Actualización incremental

Cuando se solicite actualizar la documentación:

1. Leer los diagramas, el manual técnico y el inventario existentes de la carpeta de salida `analisis-tecnico-<nombre-plataforma>`.
2. Compararlos con el código actual.
3. Identificar cambios de clases, tablas, rutas, configuración operativa y dependencias.
4. Actualizar únicamente los diagramas y las secciones del manual afectados.
5. Si se actualiza el manual técnico, incrementar automáticamente el número de revisión de la portada sumando 0,1 al componente menor (`1.0` → `1.1` → `1.2`), actualizar la fecha de emisión y conservar los demás datos de portada. Si el usuario indica una revisión concreta, respetarla.
6. Conservar los nombres y formatos establecidos.
7. Eliminar información obsoleta solo cuando se haya confirmado que ya no corresponde al sistema.
8. Volver a renderizar los diagramas y la portada afectados y regenerar los DOCX correspondientes (`README`, `<nombre-plataforma>-manual-tecnico`, `findings` y módulos afectados).
9. Registrar las áreas que no pudieron verificarse.

No sobrescribir documentación arquitectónica existente sin revisar su contenido.

Si no es posible determinar con certeza qué diagramas están afectados, inspeccionar las dependencias relacionadas y explicar el alcance de la actualización.

## 12. Uso eficiente del contexto y los tokens

Para repositorios grandes:

1. No leer todos los archivos indiscriminadamente.
2. Comenzar por la estructura, las rutas y los archivos de configuración pertinentes.
3. Seleccionar archivos por módulo y seguir las referencias reales.
4. Registrar hallazgos en un inventario breve para evitar releer información sin necesidad.
5. Reutilizar la documentación arquitectónica y el manual técnico existentes de la carpeta de salida después de contrastarlos con el código actual.
6. Analizar en etapas y consolidar los resultados.
7. Evitar regenerar diagramas que no hayan sido afectados por los cambios.
8. No omitir inspecciones esenciales solo para reducir tokens.

La eficiencia nunca debe sustituir la comprobación de las relaciones críticas.

## 13. Entrega final

Presentar un resumen con:

- Alcance analizado.
- Módulos identificados.
- Diagramas y secciones del manual técnico creados o actualizados.
- Archivos generados (fuentes `.md`/`.mmd`/`.puml`/`.bpmn` y entregables `.docx`) y su ubicación.
- Fuentes de evidencia utilizadas.
- Discrepancias comprobadas.
- Supuestos e inferencias.
- Archivos no inspeccionados y motivos.
- Limitaciones del análisis.
- Verificaciones pendientes que debe confirmar el equipo (entornos, pipeline, respaldos, monitoreo).

Separar claramente los hallazgos observados de las recomendaciones de mejora.

No implementar correcciones ni refactorizaciones durante el análisis. Las mejoras deben presentarse como recomendaciones independientes.

El resultado debe permitir que otro desarrollador, un equipo de DevOps o de soporte comprenda, modifique, despliegue o herede el sistema sin depender exclusivamente de una explicación verbal.

## 14. Ejemplos de solicitudes

La skill debe adaptarse al alcance solicitado. Algunos ejemplos:

- **Análisis global:** “Analiza técnicamente este sistema Laravel y genera un mapa de su arquitectura actual”.
- **Análisis de módulo:** “Analiza el módulo de gestión de activos, sus componentes Livewire, modelos, servicios y dependencias”.
- **Manual técnico:** “Genera el manual técnico del sistema con arquitectura, datos, despliegue y mantenimiento, y los huecos que debe confirmar operaciones”.
- **Flujo de ejecución:** “Reconstruye el flujo de creación de un trámite desde la ruta hasta la persistencia y genera un diagrama de secuencia”.
- **Base de datos:** “Genera el diagrama entidad-relación a partir de las migraciones y contrástalo con las relaciones Eloquent”.
- **Seguridad:** “Revisa cómo se aplican autenticación, autorización y validaciones en el módulo indicado; documenta evidencias y posibles riesgos”.
- **Actualización:** “Compara la documentación arquitectónica con el código actual y actualiza únicamente los diagramas afectados”.

Si la solicitud no especifica alcance, comenzar con un inventario de alto nivel y proponer un análisis por módulos, en lugar de intentar documentar todo el repositorio de una sola pasada.

## 15. Extensión a otros stacks

La skill está orientada a Laravel + Livewire. Las fases 1, 2, 4–7, la validación, el renderizado y el manual técnico son agnósticas al stack. Para reutilizarla en otro stack, copiar la skill, conservar estas secciones y reemplazar la Fase 3 y `references/analisis-laravel-livewire.md` por un perfil de análisis del stack destino. No generalizar este `SKILL.md` sin una necesidad concreta.
