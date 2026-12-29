# Estilo, renderizado y DOCX

Referencia de la Fase 7. Los archivos mencionados están en este mismo directorio `references/` de la skill.

## Estilo visual de los diagramas

Todos los diagramas deben compartir un estilo limpio, moderno y consistente: mismo tipo de letra, misma paleta, mismo grosor de línea y mismos márgenes. La apariencia es parte del entregable, no un detalle opcional.

Usar un tema base claro con acentos en índigo y gris pizarra. Para Mermaid, `htmlLabels: false` es obligatorio para que el SVG se incruste correctamente en Word. Para PlantUML, usar un bloque `<style>` en lugar de `skinparam`.

- Copiar `references/mermaid-config.json` a la carpeta de salida como `mermaid-config.json` y usarlo al renderizar. Debe quedar guardado junto a las fuentes para poder reproducir el renderizado.
- Copiar el bloque de `references/plantuml-style.puml` al inicio de cada archivo `.puml`.

## Portada del manual en DOCX

La portada del manual técnico se diseña y renderiza según `portada.md` (referencia visual `portada-referencia.jpg`, plantilla `portada-template.html`, script `scripts/render-cover.mjs`), con los colores y logos propios de la plataforma. Generar `assets/portada.html`, `assets/portada.png` (1240×1754, proporción A4) y, si hay logo, copiarlo a `assets/branding/`.

La portada debe ocupar la **primera página completa, de borde a borde y sin márgenes**. Para lograrlo, el manual Markdown empieza con la imagen de portada y un salto de página OpenXML, y el DOCX se construye con `scripts/build-manual-docx.py`: el script omite esa imagen del cuerpo, ejecuta Pandoc sin `--toc` y antepone la portada anclada a la página A4 completa en una sección de márgenes cero; el contenido continúa en una sección A4 con márgenes de 2 cm.

````markdown
![Portada del manual técnico](assets/portada.png)

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

## Tabla de contenido
````

Para el manual técnico, no usar `--toc` de Pandoc (coloca la tabla de contenido antes de la portada). Incluir la tabla de contenido después de la portada como sección `## Tabla de contenido` con enlaces a las secciones, y generar el DOCX con:

```bash
python <directorio-de-la-skill>/scripts/build-manual-docx.py <nombre-plataforma>-manual-tecnico.md \
  assets/portada.png --reference-doc reference.docx
```

(No usar el comando simple de Pandoc para el manual: la portada quedaría dentro de los márgenes y no a página completa. Los README, `findings` y módulos no llevan portada y sí usan Pandoc normal.)

Verificar en el DOCX que la portada es la página 1 a página completa sin márgenes y que la tabla de contenido/contenido empieza en la página 2. Mantener además la tabla de campos de la portada en la sección **Resumen y metadatos** para que los datos sigan siendo editables y buscables en Word.

Los selectores de PlantUML varían según la familia de diagrama (secuencia, clases, actividades). Renderizar un diagrama de prueba antes de aplicar el estilo a todo el conjunto.

## Renderizado de diagramas

Renderizar cada diagrama a SVG dentro de `assets/`:

```bash
mmdc -i diagrama.mmd -o assets/diagrama.svg -c mermaid-config.json -b transparent
java -jar plantuml.jar -charset UTF-8 -tsvg -o <ruta-absoluta-a-assets> diagrama.puml
```

La opción `-o` de PlantUML es relativa a la ubicación del `.puml`; usar una ruta absoluta al directorio `assets/` de salida (o `../../assets` desde un módulo) para que todos los SVG queden juntos.

Los enlaces a `assets/` en cada Markdown son relativos a su ubicación: `assets/...` desde la raíz de salida y `../../assets/...` desde un README de módulo.

El SVG es vectorial: se mantiene nítido al ampliar en Word. Guardar siempre el `.mmd`/`.puml` de origen junto al SVG renderizado. Si el SVG no puede incrustarse, exportar PNG de alta resolución (`mmdc -s 3 -b white`) y usar ese archivo.

BPMN 2.0 se entrega como `.bpmn` fuente; no requiere SVG (ver `diagramas.md`).

Un diagrama solo se considera entregado cuando su imagen renderizada se inserta en el DOCX junto con su código fuente (salvo BPMN, que se entrega como fuente XML).

## Generación del DOCX editable

Plantilla propia versionada: copiar `references/reference.docx` a la carpeta de salida como `reference.docx` la primera vez. Si faltara, regenerarla con `pandoc -o reference.docx --print-default-data-file reference.docx` y personalizarla (fuentes, títulos, márgenes, tablas); la plantilla incluida en la skill ya fija tipografía Segoe UI, títulos con acento índigo y márgenes de 2 cm.

Convertir cada documento Markdown a DOCX con Pandoc, ejecutando desde la carpeta de salida:

```bash
pandoc README.md -o README.docx --standalone --toc --toc-depth=3 \
  --metadata toc-title="Tabla de contenido" \
  --reference-doc=reference.docx \
  --resource-path=.
```

Siempre que se use `--toc`, añadir `--metadata toc-title="Tabla de contenido"` para que el título de la tabla de contenido quede en español (Pandoc usa "Table of Contents" por defecto).

Para documentos en subcarpetas, incluir su carpeta en `--resource-path` para resolver los enlaces relativos (por ejemplo, `pandoc modules/nombre-modulo/README.md -o modules/nombre-modulo/README.docx ... --resource-path=modules/nombre-modulo:.`). Generar `<nombre-plataforma>-manual-tecnico.docx`, `findings.docx` y los README de módulo con el mismo procedimiento y la misma plantilla.

En cada documento que incluya un diagrama, insertar la imagen y, a continuación, el código fuente del diagrama en un bloque de código:

~~~markdown
![Diagrama de componentes](assets/components.svg){width=100%}

```mermaid
...contenido de components.mmd...
```
~~~

Esto produce un DOCX editable: el texto es editable de forma nativa y cada diagrama se puede recuperar y modificar a partir del código fuente incluido. No presentar la imagen como un objeto editable de Word; la edición real se hace sobre el `.mmd`/`.puml` y se vuelve a renderizar.

## Herramientas requeridas

El entregable requiere herramientas externas. Detectar su disponibilidad. **Preguntar al usuario antes de instalar herramientas globales o del sistema** y preferir ejecución sin instalación global (`npx -y @mermaid-js/mermaid-cli`, instalación local del proyecto o contenedor) o versiones fijadas. Si el usuario no autoriza la instalación o no es posible, continuar con lo que haya, entregar las fuentes y reportar el comando exacto pendiente.

- `pandoc` — conversión Markdown a DOCX. `winget install JohnMacFarlane.Pandoc`, `brew install pandoc`, `apt install pandoc`.
- `mmdc` (`@mermaid-js/mermaid-cli`) — renderizado de Mermaid. Preferir `npx -y @mermaid-js/mermaid-cli`; instalación global alternativa: `npm i -g @mermaid-js/mermaid-cli`.
- `java` + `plantuml.jar` — renderizado de PlantUML. Instalar un JDK y descargar el jar, o `winget install plantuml` / `choco install plantuml`.
- Opcional: `rsvg-convert` o `inkscape` como conversión alternativa de SVG.
- Opcional: renderizador BPMN 2.0 si se generan modelos formales.
- `Chrome`, `Edge` o `Chromium` headless — renderizado de la portada HTML a PNG (`scripts/render-cover.mjs`, ruta forzable con `CHROME_PATH`).
- `python` 3 (solo biblioteca estándar) — construcción del DOCX del manual con portada a página completa (`scripts/build-manual-docx.py`).

Informar siempre qué herramientas se instalaron. No instalar de forma silenciosa.
