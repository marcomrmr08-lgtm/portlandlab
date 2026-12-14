# Seguridad y privacidad de Flexeo

- Sin servidor ni base de datos propios: cada persona guarda sus datos en su dispositivo y en su propio Google Drive.
- Permisos de Google mínimos: `drive.file` (solo archivos que crea la app) y `drive.appdata` (su archivo oculto). Sin acceso al correo.
- El acceso de Google dura una hora y solo se guarda en la memoria de la página.
- **Política de seguridad (CSP)** en `index.html`: solo código de la propia app y del inicio de sesión de Google; solo conexiones con Google (Drive, inicio de sesión y el script de Apps Script de Flexeo en vivo).
- **Texto siempre escapado** con `esc()`; los datos que llegan de Drive o de Luria Lab se sanean al cargar (`sanear()` en `js/store.js`).
- En el diario y las fichas, nunca datos que identifiquen a pacientes.
- **Flexeo en vivo** (`js/sesiones.js`): la app solo lee del script de la hoja las sesiones de quien tiene el código, y solo le envía las valoraciones que la persona decide enviar. El script comprueba el código, limita la longitud de los textos y evita que un comentario se interprete como fórmula.
