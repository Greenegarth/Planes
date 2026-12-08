# Planes de redes — cómo publicarla en GitHub Pages

1. Entra a github.com y crea un repositorio nuevo, **público** (por ejemplo `planes`).
2. En el repositorio: **Add file → Upload files** y sube **todos** los archivos de esta carpeta
   (index.html, manifest.webmanifest, sw.js y los 3 íconos .png). Deben quedar en la raíz, sin subcarpetas.
3. Ve a **Settings → Pages**. En *Source* elige **Deploy from a branch**, rama **main**, carpeta **/ (root)**, y guarda.
4. Espera 1–2 minutos. Tu app quedará en `https://TU-USUARIO.github.io/planes/`.

## Instalación
- Android (Chrome) y computadora (Chrome/Edge): al abrir el enlace aparece el aviso «Instalar».
- iPhone/iPad (Safari): Apple no permite ese aviso; aparece una guía para Compartir → Añadir a pantalla de inicio.

## Notas
- Los planes que se editen se guardan en el dispositivo donde se editan. Usa **Editar → Respaldo** para copiarlos a otro.
- Para cambiar los planes de ejemplo que vienen en el código, edita `index.html` (arreglo `seed`) o simplemente edítalos dentro de la app.
- Si cambias el código, sube el archivo de nuevo; la app se actualiza sola al abrirla con internet.
