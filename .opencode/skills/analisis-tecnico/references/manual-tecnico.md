# Manual técnico

Referencia de la Fase 5. El manual técnico es el documento de transferencia del sistema. Se entrega como `<nombre-plataforma>-manual-tecnico.md` y `<nombre-plataforma>-manual-tecnico.docx` en la carpeta de salida. Debe ser autocontenido, navegable con índice y enlazar los diagramas, módulos y `findings` en lugar de duplicarlos.

## Portada obligatoria

El manual comienza con una portada en la primera página, antes del índice y del contenido. En el DOCX la portada ocupa una página propia y el contenido comienza en la página siguiente.

La portada debe diseñarse según `references/portada.md`, usando la referencia visual `references/portada-referencia.jpg`, los **colores propios y logos de la plataforma** y la **cabecera institucional con el escudo de la municipalidad y el texto `Municipalidad de Siquirres`** (o la institución indicada), extraídos del repositorio o indicados en la solicitud. La portada se genera como imagen (`assets/portada.png`, con su fuente `assets/portada.html`) y se inserta como primera página del DOCX (ver `renderizado-docx.md`).

La portada debe mostrar, como mínimo, una tabla o bloque con estos campos:

| Campo | Valor predeterminado |
|---|---|
| Nombre de la plataforma | `<nombre-plataforma>` completo (obligatorio). |
| Código de uso interno | `<siglas-plataforma>-MS-MT`. Las siglas son las indicadas por el usuario o, en su defecto, las iniciales en mayúsculas de las palabras significativas del nombre de la plataforma. Si no pueden determinarse, usar `Por definir-MS-MT`. |
| Departamento elaborador (área/proyecto/solicitud) | `TIC`. Si el usuario indica otro departamento o encargo, respetarlo. |
| Número de revisión | Inicial `1.0`. En cada actualización incremental se autoincrementa el componente menor: `1.0` → `1.1` → `1.2`. Si el usuario indica una revisión concreta, usar esa. |
| Fecha de emisión | Fecha del análisis en formato `DD-MM-AAAA`. |
| Estado del documento | `En revisión` (`Borrador`, `En revisión` o `Aprobado`). |
| Clasificación de la información | `Uso interno`. |
| Alcance documentado | Plataforma completa o módulos incluidos. |
| Revisión o commit analizado | Rama y commit del repositorio si están disponibles; si no, `No determinado`. |

Estos son los valores predeterminados; si el usuario o la solicitud indican otros, tienen prioridad. Los datos no indicados que no tengan predeterminado se marcan como `Por definir` o `No determinado`, nunca se inventan. Pueden añadirse otros datos útiles para la organización (contacto técnico, sistema origen, fecha de última actualización) si se conocen.

## Estructura mínima

Incluir siempre estas secciones. Si una parte no aplica o no puede comprobarse, dejar la sección con el estado **No determinado** y el motivo.

1. **Resumen y metadatos**
   - Propósito del sistema (comprobado en código, rutas, vistas o documentación existente).
   - Alcance documentado, fecha del análisis y revisión o commit analizado si está disponible.
   - Stack y versiones comprobadas (PHP, Laravel, Livewire, paquetes relevantes).
   - Tabla de contenido (índice de secciones).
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
