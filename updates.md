# Registro de versiones de Pipa Pong

## En desarrollo — 2026-12-14

- Creada la carpeta `src/loading_screen/` con el archivo vacío `pantalla-de-carga.js`, preparado para implementar la pantalla de carga.
- PixiJS instalado como dependencia del proyecto; versión instalada comprobada: `8.23.0`.
- Importada la clase `Application` y creada la instancia `juego` en `src/main.js`.
- Esbozada la función `iniciarJuego()` para configurar un canvas de 1920 × 1080 y añadirlo al HTML.
- Recordatorio: ejecutar `npm run dev` desde la carpeta del proyecto para abrir la página en local.
- Pendiente: declarar `iniciarJuego()` como `async`, esperar a `juego.init()` con `await` y llamar a la función para completar el arranque.
- Pendiente: dibujar las palas y la pelota, y comenzar la lógica del juego.

## 0.0.0 — 2026-11-30

- Inicio del seguimiento del proyecto en Git, en la rama `main`.
- Base HTML con el título Pipa Pong y entrada JavaScript en `src/main.js`.
- Entorno Vite configurado para desarrollo local, build y previsualización.
- Dependencias y archivos generados excluidos del repositorio mediante `.gitignore`.
- Pendiente: instalar PixiJS y comenzar la lógica del juego.
