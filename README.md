# analisis-tecnico

Skill de OpenCode para **análisis técnico e ingeniería inversa** de sistemas **Laravel + Livewire** existentes. Inspecciona el código real y genera documentación arquitectónica, un manual técnico de transferencia y diagramas basados en evidencia.

El objetivo es comprender y documentar el sistema sin modificar su comportamiento.

## Qué hace

- Analiza el repositorio: rutas, componentes Livewire, controladores, middleware, modelos Eloquent, migraciones, servicios, acciones, eventos, listeners, jobs, Policies/Gates y dependencias.
- Reconstruye la estructura, el comportamiento, las relaciones, los procesos y las dependencias a partir del código real.
- Genera un **manual técnico** de transferencia (arquitectura, datos, despliegue y mantenimiento) para desarrolladores, DevOps y soporte, con evidencia citada y verificaciones pendientes.
- Genera los diagramas adecuados al alcance: componentes, clases, entidad-relación, secuencia, actividades, estados, casos de uso, BPMN y despliegue (este último solo con evidencia de infraestructura).
- Distingue **hechos comprobados** de **inferencias** y **elementos no determinados**.
- Usa Mermaid, PlantUML o BPMN 2.0 según el tipo de diagrama y las convenciones del proyecto.
- Contrasta modelos Eloquent con migraciones y documenta las discrepancias.
- Retoma y actualiza documentación arquitectónica existente de forma incremental (solo las partes afectadas).
- Aplica un estilo visual limpio, moderno y consistente a todos los diagramas (tema claro, acentos índigo, tipografía y espaciado uniformes).
- Entrega toda la documentación en dos formatos: fuente (`.md`, `.mmd`, `.puml`, `.bpmn`) y **DOCX editable** para Word.
- Incrusta cada diagrama renderizado (SVG vectorial) en el DOCX junto con su código fuente, para poder editarlo y volver a renderizarlo (BPMN 2.0 se entrega como fuente `.bpmn`).
- Incluye un validador estructural (`scripts/validate-documentation.mjs`) que comprueba archivos obligatorios, pares `.md`/`.docx`, enlaces, assets, secciones del manual, ausencia de secretos y que la salida quede fuera del proyecto.
- Genera todo fuera de la carpeta del proyecto, en una carpeta hermana `analisis-tecnico-<nombre-plataforma>`.
- Nunca modifica código de aplicación, configuración ni base de datos; no ejecuta operaciones destructivas; no expone secretos, tokens ni valores sensibles.

## Cómo funciona

1. **Descubrimiento del repositorio**: identifica versiones de Laravel/PHP/Livewire, estructura de directorios, rutas, componentes, modelos, servicios, eventos, autorización, migraciones, configuración operativa, scripts, CI/CD y dependencias.
2. **Inventario arquitectónico**: módulos funcionales, clases principales, responsabilidades, relaciones, entidades, procesos y mecanismos de seguridad. Cada hallazgo se clasifica como comprobado, inferido o no determinado.
3. **Análisis Laravel/Livewire**: sigue rutas, componentes, modelos, procesos, seguridad, permisos y configuración de operación siguiendo las referencias reales del código.
4. **Generación de diagramas**: crea solo los diagramas que aportan valor al alcance solicitado.
5. **Manual técnico**: redacta arquitectura, datos, despliegue y mantenimiento con evidencia citada; lo que no consta en el repositorio se marca como no determinado y se lista como verificación pendiente para el equipo.
6. **Validación**: comprueba sintaxis, nombres, direcciones de dependencias, cardinalidades, flujos, enlaces y ausencia de secretos contra el repositorio.
7. **Renderizado y DOCX**: renderiza cada diagrama a SVG con el estilo definido y convierte cada documento Markdown a DOCX editable con Pandoc, incrustando los diagramas y su código fuente.
8. **Almacenamiento**: escribe la documentación en una carpeta hermana fuera del proyecto, `analisis-tecnico-<nombre-plataforma>`, sin mezclarla con el código.

## Diagramas

| Diagrama | Notación sugerida |
|---|---|
| Componentes (mapa general) | Mermaid |
| Clases | PlantUML / Mermaid |
| Entidad-relación | Mermaid (`erDiagram`) |
| Secuencia | Mermaid / PlantUML |
| Actividades | Mermaid |
| Estados | Mermaid / PlantUML |
| Casos de uso | PlantUML |
| BPMN | BPMN 2.0 |
| Despliegue | Mermaid (solo con evidencia de infraestructura) |

Se generan únicamente los diagramas pertinentes al alcance. No se crean diagramas redundantes ni se fuerzan todos los tipos para todos los módulos.

Todos los diagramas usan un tema visual consistente (config de Mermaid y bloque `<style>` de PlantUML incluidos en la skill), y se renderizan a SVG vectorial para mantener la nitidez dentro del DOCX. Los modelos BPMN 2.0 se entregan como fuente `.bpmn`.

## Manual técnico

El entregable central es el manual técnico (`<nombre-plataforma>-manual-tecnico.md` / `<nombre-plataforma>-manual-tecnico.docx`), pensado para que otro desarrollador, un equipo de DevOps o soporte pueda entender, modificar, desplegar y heredar el sistema sin depender de quien lo escribió. Incluye una **portada obligatoria** en la primera página (página completa A4, de borde a borde y sin márgenes, generada con `build-manual-docx.py`) con los colores propios y logos de la plataforma, la cabecera institucional con el escudo de la municipalidad y el texto `Municipalidad de Siquirres`, basada en la referencia visual incluida (`references/portada-referencia.jpg`), y estos valores predeterminados: código de uso interno `<siglas-plataforma>-MS-MT`, departamento elaborador `TIC`, número de revisión `1.0` (autoincremental en cada actualización), fecha de emisión `DD-MM-AAAA`, estado `En revisión`, clasificación `Uso interno`, alcance documentado y revisión/commit (`No determinado` si no se dispone):

- **Arquitectura**: capas, módulos, flujos, patrones, dependencias externas, seguridad y puntos de extensión.
- **Datos**: modelo de datos, integridad, migraciones y seeders, almacenamiento complementario, datos sensibles y retención/respaldos (si constan).
- **Despliegue**: requisitos de entorno, variables de entorno (solo nombres, nunca valores), procesos (web, cola, scheduler, build), pasos, CI/CD, observabilidad y rollback.
- **Mantenimiento**: dónde tocar cada tipo de cambio, comandos de pruebas/calidad, diagnóstico de fallos, tareas periódicas, deuda técnica y cómo actualizar la documentación.
- **Verificación pendiente**: información operativa que no puede deducirse del repositorio y que el equipo debe confirmar.

Cada afirmación técnica relevante cita su fuente (archivo, símbolo, ruta, migración o comando). Lo no comprobable se marca como **No determinado**; no se inventan procedimientos de despliegue u operación.

## Estructura

```
skills.sh.json                                # discovery para `npx skills add`
.opencode/
└── skills/
    └── analisis-tecnico/
        ├── SKILL.md                         # flujo y principios de la skill
        ├── references/
        │   ├── analisis-laravel-livewire.md # Fase 3 (se carga bajo demanda)
        │   ├── diagramas.md                 # Fase 4: tipos y reglas de legibilidad
        │   ├── manual-tecnico.md            # Fase 5: estructura y reglas del manual
        │   ├── portada.md                   # Fase 5: diseño de la portada (colores, logos, campos)
        │   ├── portada-template.html        # plantilla HTML de portada (1240×1754, A4)
        │   ├── portada-referencia.jpg       # referencia visual de portada
        │   ├── renderizado-docx.md         # Fase 7: estilo, render, Pandoc, herramientas
        │   ├── mermaid-config.json          # tema Mermaid (plantilla)
        │   ├── plantuml-style.puml          # bloque <style> PlantUML (plantilla)
        │   └── reference.docx               # plantilla Word propia (Segoe UI, 2 cm, índigo)
        └── scripts/
            ├── validate-documentation.mjs   # validador estructural de la salida
            ├── render-cover.mjs             # renderiza la portada HTML a PNG A4 (Chrome/Edge headless)
            └── build-manual-docx.py         # manual DOCX con portada a página completa sin márgenes
tests/
├── README.md                                # comandos de autotest y smoke test
└── fixtures/laravel-minimo/                 # repo Laravel+Livewire estático de prueba
```

Las referencias se cargan bajo demanda: el `SKILL.md` solo apunta a ellas, reduciendo el contexto que se consume al invocar la skill.

## Instalación

### Con npx skills (recomendado)

```bash
# Proyecto actual
npx skills add elicordero/analisis-tecnico-skill --skill analisis-tecnico -a opencode

# Global (todos los proyectos)
npx skills add elicordero/analisis-tecnico-skill --skill analisis-tecnico -a opencode -g
```

La skill se descubre en `.opencode/skills/analisis-tecnico` mediante `skills.sh.json` de la raíz del repositorio. El instalador copia la carpeta completa (`SKILL.md`, `references/` y `scripts/`). Añade `--copy` si prefieres copiar en lugar de usar symlinks.

### Instalación manual

La skill se resuelve desde un directorio `skills/`. Elige un ámbito:

#### Global (todos tus proyectos)

```powershell
New-Item -ItemType Directory -Force "$HOME\.config\opencode\skills" | Out-Null
Copy-Item ".opencode\skills\analisis-tecnico" "$HOME\.config\opencode\skills\analisis-tecnico" -Recurse -Force
```

#### Por proyecto

Clona o copia `.opencode/skills/analisis-tecnico` dentro del `.opencode/skills/` del proyecto destino (carpeta completa, incluyendo `references/` y `scripts/`).

Reinicia OpenCode para que detecte la skill.

## Uso

```
/analisis-tecnico
@analisis-tecnico
```

Ejemplos:

- `@analisis-tecnico analiza técnicamente este sistema Laravel y genera un mapa de su arquitectura actual.`
- `/analisis-tecnico analiza el módulo de gestión de activos, sus componentes Livewire, modelos, servicios y dependencias.`
- `Genera el manual técnico del sistema con arquitectura, datos, despliegue y mantenimiento, y los huecos que debe confirmar operaciones.`
- `Reconstruye el flujo de creación de un trámite desde la ruta hasta la persistencia y genera un diagrama de secuencia.`
- `Genera el diagrama entidad-relación a partir de las migraciones y contrástalo con las relaciones Eloquent.`
- `Revisa cómo se aplican autenticación, autorización y validaciones en el módulo indicado; documenta evidencias y posibles riesgos.`
- `Compara la documentación arquitectónica con el código actual y actualiza únicamente los diagramas afectados.`

Si la solicitud no especifica alcance, la skill comienza con un inventario de alto nivel y propone un análisis por módulos.

## Salida

La documentación se genera **fuera de la carpeta del proyecto**, en una carpeta hermana llamada `analisis-tecnico-<nombre-plataforma>`:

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
    ├── assets/            # SVG de diagramas, portada.html/png y branding/
    ├── findings.md
    ├── findings.docx
    └── reference.docx     # plantilla de estilos para Word
```

`<nombre-plataforma>` es el nombre de la plataforma o sistema analizado: el que indique la solicitud; si no se indica, el nombre del paquete de `composer.json` o, en su defecto, el de la carpeta raíz del proyecto. Los documentos nunca se escriben dentro del proyecto. Si la carpeta de salida ya existe, se reutiliza y actualiza.

- `README.md` / `README.docx`: portada e índice con alcance, limitaciones y enlaces al manual, módulos, diagramas y `findings`.
- `<nombre-plataforma>-manual-tecnico.md` / `.docx`: guía de transferencia del sistema con portada (código de uso interno, departamento elaborador, número de revisión, nombre de la plataforma y otros datos), arquitectura, datos, despliegue, mantenimiento y verificaciones pendientes.
- `findings.md` / `findings.docx`: discrepancias comprobadas, relaciones inferidas, áreas no analizadas y riesgos técnicos.
- `assets/`: SVG vectoriales de cada diagrama, incrustados en el DOCX junto a su código fuente.
- `reference.docx`: plantilla de estilos propia incluida en la skill (Segoe UI, títulos índigo, márgenes 2 cm), copiada a la salida para reproducir el formato en Word.
- Si el proyecto ya tiene documentación arquitectónica, se usa como referencia y se respeta su formato en la carpeta de salida; no se escribe dentro del proyecto.

Cada documento se entrega como fuente (`.md`/`.mmd`/`.puml`/`.bpmn`) y como DOCX editable. En el DOCX, el texto es editable de forma nativa y cada diagrama incluye su código fuente para poder modificarlo y volver a renderizarlo. No se presenta la imagen del diagrama como un objeto editable de Word.

Solo se crean los archivos pertinentes al alcance solicitado.

## Validación y pruebas

```bash
# autotest del validador (sin herramientas externas)
node .opencode/skills/analisis-tecnico/scripts/validate-documentation.mjs --self-test

# validar una salida generada
node .opencode/skills/analisis-tecnico/scripts/validate-documentation.mjs <carpeta-salida> --project <carpeta-proyecto>
```

`tests/README.md` describe el smoke test completo usando `tests/fixtures/laravel-minimo`.

## Requisitos

- OpenCode con soporte de skills.
- Herramientas para el entregable: la skill detecta las disponibles y **pregunta antes de instalar** herramientas globales o del sistema; prefiere `npx` o instalación local.
  - `pandoc` — conversión Markdown a DOCX.
  - `mmdc` (`@mermaid-js/mermaid-cli`) — renderizado de diagramas Mermaid.
  - `java` + `plantuml.jar` — renderizado de diagramas PlantUML.
- Opcional: `rsvg-convert` o `inkscape` como conversión alternativa de SVG.
- Opcional: renderizador BPMN 2.0 si se generan modelos formales.
- `Chrome`, `Edge` o `Chromium` headless — renderizado de la portada HTML a PNG (`scripts/render-cover.mjs`; se puede indicar la ruta con `CHROME_PATH`).
- `python` 3 (biblioteca estándar) — genera el manual DOCX con portada a página completa sin márgenes (`scripts/build-manual-docx.py`).

Si alguna herramienta no puede instalarse, la skill entrega las fuentes e indica el comando exacto pendiente.

## Licencia

[MIT](./LICENSE) © 2026 Eli Cordero
