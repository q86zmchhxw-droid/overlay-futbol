# Overlay de fútbol – Marcador en vivo

Marcador con cronómetro, animación de gol, presentación y resultado final, con fondo transparente para OBS.

- `control.html` – panel de control (marcador, cronómetro, textos, logos, colores)
- `overlay.html` – lo que sale en la transmisión (1920×1080, fondo transparente)
- `logos/` – logos de ANFA Quillota, AFLP y ARFA

## 1. Subir a GitHub Pages

1. Repositorio: `q86zmchhxw-droid/overlay-futbol` (público).
2. En el repositorio: **Add file → Upload files** y arrastra **todo el contenido** de esta carpeta (incluida la carpeta `logos`). Presiona **Commit changes**.
3. Ve a **Settings → Pages**. En *Branch* elige `main` y `/ (root)` y presiona **Save**.
4. Espera 1–2 minutos. Tu sitio queda en: `https://q86zmchhxw-droid.github.io/overlay-futbol/`

## 2. Configurar OBS

**Overlay (lo que se ve en la transmisión)**
1. En tu escena: **+ → Navegador (Browser)**.
2. URL: `https://q86zmchhxw-droid.github.io/overlay-futbol/overlay.html`
3. Ancho `1920`, alto `1080`. Ponla encima de la cámara.

**Panel de control (dentro de OBS)**
1. Menú **Docks → Docks de navegador personalizados…**
2. Nombre: `Marcador` – URL: `https://q86zmchhxw-droid.github.io/overlay-futbol/control.html`
3. Aparece una ventana con el panel. Puedes acoplarla donde quieras.

> Importante: el panel y el overlay se comunican a través del navegador interno de OBS.
> Por eso el panel **debe abrirse como Dock dentro de OBS**, no en Chrome aparte.

## 3. Durante el partido

- **▶ Iniciar / ⏸ Pausar** el cronómetro (o barra espaciadora).
- **¡GOL!** suma un gol y lanza la animación. **+ / −** corrigen sin animación.
- **Fijar** pone el reloj en un tiempo exacto (ej. `40:00` al empezar el 2T).
- **Marcador / Presentación / Resultado** muestran u ocultan cada pieza con su animación.
- Nombres, abreviaturas, logos, textos y colores se cambian en vivo desde el panel.
