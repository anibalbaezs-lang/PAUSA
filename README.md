# PAUSA · Aula universitaria
Proyecto PIE-INT 2025-06. ULPGC y ULL.

## Revisión
En un ordenador, abre docs/index.html para revisar la interfaz. Para probar el modo sin conexión, ejecuta desde la raíz del proyecto `python -m http.server 8080 --bind 127.0.0.1 --directory docs` y abre http://127.0.0.1:8080/ . Espera a que aparezca «Disponible sin conexión» antes de desconectar.

Para probar en iPhone y Android, sirve docs/ en un alojamiento HTTPS con acceso restringido al equipo. Abre la URL en Safari o Chrome. En iPhone, usa Compartir y Añadir a pantalla de inicio. No uses la vista previa de Archivos para ejecutar la aplicación.

## GitHub
Crea un repositorio privado vacío, por ejemplo pausa-aula. Sube README.md y docs/ conservando su estructura. Mantén Pages desactivado durante la revisión. Antes de publicar, confirma los permisos y la licencia con el equipo. La ruleta se encuentra en la aplicación. Distribuye su URL HTTPS para utilizarla en móviles y tabletas.

Una vez autorizada la publicación y revisada la visibilidad, utiliza la rama main y la carpeta /docs como origen de Pages. La aplicación emplea rutas relativas y funciona bajo un subdirectorio. En cada entrega cambia el sufijo de cacheName en docs/sw.js y actualiza la lista de recursos si cambia el inventario.
 
## Privacidad
La ronda se guarda localmente por navegador. El contenido en caché puede permanecer en el dispositivo tras cerrar la sesión. En equipos compartidos borra los datos del sitio tras la prueba. El modo sin conexión requiere que el navegador permita guardar los recursos. Para verificarlo recarga la URL sin red.
