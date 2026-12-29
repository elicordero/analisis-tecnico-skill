# Portada del manual técnico

La portada del documento final (`<nombre-plataforma>-manual-tecnico.docx`) es la **primera página** del documento, antes del índice y del contenido. Debe verse como una portada institucional de la plataforma: usar sus **colores propios**, sus **logos** y sus datos mínimos.

Referencia visual: `portada-referencia.jpg` (misma carpeta `references/`). La imagen es una guía de composición y jerarquía; no copiar sus textos genéricos ("Su Plataforma", "Soluciones Digitales") ni su paleta azul si la plataforma tiene otra identidad.

## Composición de referencia

- Formato vertical **A4 exacto** (210×297 mm; renderizar a 1240×1754 px). La portada se inserta a **página completa, sin márgenes**, ocupando todo el ancho y todo el alto de la primera página del DOCX.
- **Cabecera institucional**: escudo de la municipalidad + texto `Municipalidad de Siquirres` (o la institución indicada). Debe aparecer siempre en la portada.
- **Bloque de plataforma**: logo de la plataforma + divisor vertical + nombre de la plataforma + subtítulo/tagline institucional.
- **Bloque de título**: etiqueta `MANUAL TÉCNICO` en mayúsculas con espaciado, línea de acento; título grande `Manual Técnico de <Plataforma>`; subtítulo `Guía de referencia para el desarrollo, mantenimiento y operación técnica.` (o equivalente).
- **Fondo**: formas geométricas suaves y cinta diagonal en esquinas con la paleta de la plataforma.
- **Bloque de metadatos**: campos obligatorios de la portada con sus valores predeterminados (ver `manual-tecnico.md`): número de revisión (`1.0`, autoincremental), fecha de emisión (`DD-MM-AAAA`), departamento elaborador (`TIC`), código de uso interno (`<siglas-plataforma>-MS-MT`), estado (`En revisión`), clasificación (`Uso interno`), alcance y revisión/commit analizado (`No determinado`).
- **Pie**: línea de acento + tagline institucional (por ejemplo `TECNOLOGÍA • INNOVACIÓN • SOPORTE` si aplica a la plataforma).

## Identidad visual de la plataforma

Antes de diseñar la portada, buscar en el repositorio la identidad real:

- **Escudo de la municipalidad**: por defecto la institución es `Municipalidad de Siquirres`. Buscar el escudo en `public/images`, `public/img`, `resources/images`, `resources/assets`, `storage/app/public` o vistas Blade (archivos o referencias `escudo`, `municipalidad`, `alcaldia`). Copiarlo a `assets/branding/` y usarlo en `{{ESCUDO_SRC}}`. Si no está en el repositorio, pedirlo al usuario; no inventar ni dibujar un escudo oficial.
- **Logos de la plataforma**: `public/images`, `public/img`, `public/favicon.*`, `resources/images`, `resources/assets`, `storage/app/public` o referencias `<img>`/`logo` en vistas Blade. Preferir SVG o PNG con fondo transparente. Copiar el logo usado a `assets/branding/` en la carpeta de salida y usarlo desde el HTML.
- **Colores**: variables CSS (`resources/css/*.css`, `resources/scss/*.scss`), `tailwind.config.*`, tokens/theme de `config/` y vistas, README/docs, manual de usuario o instrucción explícita de la solicitud.
- Si el repositorio no tiene logo, colores o escudo comprobables: pedir al usuario que los indique. Si no los aporta, usar la plantilla con una paleta neutra derivada de los colores existentes del producto, monograma con la inicial de la plataforma y registrar la ausencia en **Verificación pendiente** (`Escudo oficial: Por definir`, `Logo oficial: Por definir`, `Colores corporativos: Por definir`). Nunca inventar un escudo ni un logo oficial.

## Generación

1. Copiar `portada-template.html` a `<carpeta-salida>/assets/portada.html`.
2. Reemplazar las variables CSS (`--brand-primary`, `--brand-dark`, `--brand-light`, `--brand-mid`) por los colores de la plataforma y los marcadores `{{...}}` por los datos reales (los faltantes: `Por definir` o `No determinado`). Usar `{{INSTITUCION}}` = `Municipalidad de Siquirres` por defecto (o la institución indicada).
3. Insertar el escudo municipal en `{{ESCUDO_SRC}}`, el logo de la plataforma en `{{LOGO_SRC}}` y, en ambos casos, usar data URI (`data:image/svg+xml;base64,...` o `data:image/png;base64,...`) o ruta relativa al archivo copiado en `assets/branding/`. Si no existe logo de plataforma, reemplazar su `<img>` por `<div class="logo-fallback">{{INICIAL}}</div>`; el escudo municipal no debe faltar (si no se dispone, pedirlo al usuario y dejarlo documentado como pendiente).
4. Renderizar a PNG con el script de la skill (detecta Chrome/Edge; se puede forzar con la variable `CHROME_PATH`):

```bash
node <directorio-de-la-skill>/scripts/render-cover.mjs assets/portada.html assets/portada.png --width 1240 --height 1754
```

Si no hay navegador headless disponible, preguntar antes de instalar; no dejar la portada sin renderizar sin reportarlo.

5. El manual Markdown empieza con la imagen de portada (ver `renderizado-docx.md`); el DOCX final se construye con `scripts/build-manual-docx.py`, que quita la imagen del flujo del documento y la inserta anclada a la página completa (A4, márgenes cero) como primera página. El contenido empieza en la página 2 con márgenes normales de 2 cm:

```bash
python <directorio-de-la-skill>/scripts/build-manual-docx.py \
  <nombre-plataforma>-manual-tecnico.md assets/portada.png \
  --reference-doc reference.docx
```

6. Mantener `assets/portada.html` y `assets/portada.png` (1240×1754) en la carpeta de salida junto al logo copiado. Conservar además la tabla de campos en la sección **Resumen y metadatos** del manual para que los datos sigan siendo editables y buscables en Word.
7. Verificar en el DOCX que la portada ocupa la página 1 completa (de borde a borde, sin márgenes) y que la tabla de contenido/contenido empieza en la página 2.
