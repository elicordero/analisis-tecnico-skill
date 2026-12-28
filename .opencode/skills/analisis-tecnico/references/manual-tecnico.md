# Manual técnico

Referencia de la Fase 5. El manual técnico es el documento de transferencia del sistema. Se entrega como `<nombre-plataforma>-manual-tecnico.md` y `<nombre-plataforma>-manual-tecnico.docx` en la carpeta de salida. Debe ser autocontenido, navegable con índice y enlazar los diagramas, módulos y `findings` en lugar de duplicarlos.

## Portada obligatoria

El manual comienza con una portada en la primera página, antes del índice y del contenido. En el DOCX la portada ocupa una página propia y el contenido comienza en la página siguiente.

La portada debe diseñarse según `references/portada.md`, usando la referencia visual `references/portada-referencia.jpg` y los **colores propios y logos de la plataforma** extraídos del repositorio o indicados en la solicitud. La portada se genera como imagen (`assets/portada.png`, con su fuente `assets/portada.html`) y se inserta como primera página del DOCX (ver `renderizado-docx.md`).

La portada debe mostrar, como mínimo, una tabla o bloque con estos campos:

| Campo | Contenido |
|---|---|
| Nombre de la plataforma | `<nombre-plataforma>` completo |
| Código de uso interno | Código asignado por la organización. Si no fue indicado en la solicitud ni consta en el repositorio, usar `Por definir`; no inventarlo. |
| Encargo de elaboración | Área, proyecto o solicitud que origina el documento. Si no se conoce, usar `Por definir`. |
| Número de revisión | Revisión del documento (por ejemplo `01`, `02`, `1.0`). Si no fue indicada, usar `Por definir`. |
| Fecha de elaboración | Fecha del análisis (`AAAA-MM-DD`). |
| Autor / equipo elaborador | Responsable de la elaboración. Si no se indicó, usar `Por definir`. |
| Estado del documento | `Borrador`, `En revisión` o `Aprobado`; por defecto `Borrador`. |
| Clasificación de la información | Por ejemplo `Uso interno`; por defecto `Uso interno` salvo indicación contraria. |
| Alcance documentado | Plataforma completa o módulos incluidos. |
| Revisión o commit analizado | Rama y commit del repositorio si están disponibles; si no, `No determinado`. |

Pueden añadirse otros datos útiles para la organización (área responsable, contacto técnico, sistema origen, fecha de última actualización) si se conocen. Los valores proporcionados por el usuario tienen prioridad; los que falten se marcan como `Por definir` o `No determinado`, nunca se inventan.

## Estructura mínima

Incluir siempre estas secciones. Si una parte no aplica o no puede comprobarse, dejar la sección con el estado **No determinado** y el motivo.

1. **Resumen y metadatos**
   - Propósito del sistema (comprobado en código, rutas, vistas o documentación existente).
   - Alcance documentado, fecha del análisis y revisión o commit analizado si está disponible.
   - Stack y versiones comprobadas (PHP, Laravel, Livewire, paquetes relevantes).
   - Índice de secciones.
2. **Arquitectura**
   - Vista general y enlace al diagrama de componentes.
   - Capas, módulos y responsabilidades con su ubicación en el repositorio.
   - Flujos principales de extremo a extremo y enlaces a diagramas de secuencia, actividad o estados.
   - Patrones y convenciones observados.
   - Dependencias externas y servicios (base de datos, colas, caché, almacenamiento, APIs).
   - Seguridad y autorización: middleware, Policies/Gates, roles y validaciones relevantes.
   - Puntos de extensión, acoplamientos y restricciones comprobadas.
3. **Datos**
   - Modelo de datos: entidades, tablas, claves, índices y relaciones físicas; enlace al ERD.
   - Relaciones lógicas sin clave y discrepancias modelo-migración.
   - Reglas de integridad y ciclo de vida del dato (soft deletes, observers, eventos, transacciones).
   - Migraciones y seeders: ubicación, convenciones y particularidades observadas.
   - Almacenamiento complementario: archivos, caché, sesiones, colas.
   - Datos sensibles: dónde se ubican y cómo se tratan, sin exponer valores.
   - Retención, respaldos y restauración: solo si constan en el repositorio; si no, **No determinado**.
4. **Despliegue**
   - Requisitos de entorno comprobados: versión de PHP, extensiones, Node/build, servicios y dependencias externas.
   - Variables de entorno en tabla con nombre, propósito, obligatoriedad y archivo donde se lee; **nunca valores**. Fuente: `.env.example`, `config/*.php`, usos de `env()`.
   - Procesos necesarios: servidor web, cola, scheduler, build de assets, enlaces de almacenamiento.
   - Pasos de instalación, actualización y arranque. Distinguir lo documentado en scripts, README o CI de lo que es convención estándar del framework (inferido).
   - Orden de despliegue, migraciones y refresco de cachés de configuración, rutas y vistas.
   - CI/CD, contenedores, scripts y automatizaciones existentes; si no hay, **No determinado**.
   - Observabilidad: logs, monitoreo, healthchecks y alertas comprobados.
   - Rollback: solo mecanismos comprobados; si no, **No determinado**.
5. **Mantenimiento**
   - Mapa práctico: dónde modificar cada tipo de cambio (campo, tabla, ruta, componente Livewire, permiso, integración, comando).
   - Comandos de desarrollo, pruebas y calidad existentes (`composer.json`, `package.json`, `Makefile`, CI).
   - Diagnóstico de fallos: síntomas y dónde revisar (logs, colas fallidas, caché, estados), solo con base en el código y la configuración.
   - Tareas periódicas que el sistema requiera (scheduler, limpieza, colas).
   - Deuda técnica, riesgos, acoplamientos y áreas frágiles, remitiendo a `findings`.
   - Cómo actualizar esta documentación (fuentes editables y regeneración incremental).
6. **Verificación pendiente**
   - Lista de información operativa que no puede deducirse del repositorio y debe confirmar el equipo: entornos reales, URLs, pipeline, respaldos, monitoreo, responsables y contactos.

## Reglas de evidencia y seguridad

- Cada afirmación técnica relevante cita su fuente: archivo y clase, método, ruta, migración o comando. Resumir la evidencia sin copiar bloques de código completos.
- Usar la clasificación **Comprobado**, **Inferido** y **No determinado** del inventario.
- No inventar procedimientos de despliegue, operación, respaldo ni soporte. Los comandos estándar del framework son procedimientos inferidos por convención y deben identificarse como tales.
- Solo nombres de variables de entorno; nunca valores, credenciales, tokens ni cadenas de conexión reales.
- Contrastar la documentación existente del proyecto con el código antes de reutilizarla.
- Enlazar `README.md`, diagramas, módulos y `findings` en vez de repetir su contenido.

Si el alcance solicitado es solo un módulo, documentar únicamente las secciones y procesos que ese módulo abarca y señalar el resto como fuera de alcance.
