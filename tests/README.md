# Tests

## Validador estructural

Autotest del validador (crea un fixture temporal, no requiere herramientas externas):

```bash
node .opencode/skills/analisis-tecnico/scripts/validate-documentation.mjs --self-test
```

## Smoke test de la skill

`fixtures/laravel-minimo/` es un repositorio Laravel + Livewire estático (no ejecutable) pensado para probar que la skill genera la salida esperada sin romper el formato.

1. Copiar el fixture a una carpeta temporal con un directorio padre propio:

```powershell
$smoke = Join-Path $env:TEMP "analisis-tecnico-smoke"
Remove-Item $smoke -Recurse -Force -ErrorAction SilentlyContinue
New-Item -ItemType Directory -Force $smoke | Out-Null
Copy-Item "tests\fixtures\laravel-minimo" (Join-Path $smoke "laravel-minimo") -Recurse -Force
```

2. Abrir OpenCode en `$smoke\laravel-minimo` (con la skill `analisis-tecnico` instalada) y ejecutar:

```text
/analisis-tecnico analiza este sistema y genera el manual técnico, los diagramas y la documentación.
```

3. Validar la salida generada (debe salir con código 0):

```powershell
node "<ruta-a-la-skill>\scripts\validate-documentation.mjs" "$smoke\analisis-tecnico-laravel-minimo" --project "$smoke\laravel-minimo"
```

4. Revisar manualmente:
   - `<nombre-plataforma>-manual-tecnico.md` y `.docx` existen y tienen las secciones Arquitectura, Datos, Despliegue y Mantenimiento.
   - `assets/portada.png` existe, tiene proporción A4 (1240×1754), es la página 1 completa sin márgenes del DOCX, usa los colores de `resources/css/app.css`, incluye el escudo `public/images/escudo.svg` con el texto `Municipalidad de Siquirres` y el logo `public/images/logo.svg`.
   - Las variables de `.env.example` aparecen solo por nombre, sin valores.
   - Lo no comprobable en el repositorio (CI/CD, respaldos, monitoreo) figura como **No determinado** en la sección de verificación pendiente.
   - No se escribió ningún archivo dentro de `$smoke\laravel-minimo`.
