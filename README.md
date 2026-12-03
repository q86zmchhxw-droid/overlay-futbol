# Overlay de fútbol – Marcador en vivo

Marcador con cronómetro, animación de gol, presentación y resultado final, con fondo transparente para OBS.
El panel se puede manejar **desde cualquier navegador o dispositivo** (PC, celular, tablet): todos se sincronizan en tiempo real.

- `control.html` – panel de control
- `overlay.html` – lo que sale en la transmisión (1920×1080, fondo transparente)
- `logos/` – logos predeterminados (ANFA Quillota, AFLP, ARFA)

## Cómo funciona

Cada partido usa un **código de sala** (por ejemplo `k7m2xq9a`). El panel y el overlay que tienen el mismo código
están conectados entre sí a través de un servidor público de mensajería en tiempo real (MQTT, `broker.emqx.io`).

## Uso

1. Abre el panel: https://q86zmchhxw-droid.github.io/overlay-futbol/control.html
   Se crea una sala automáticamente y la dirección cambia a `control.html?sala=XXXX`.
2. En la sección **Sala y links**, copia el **link del overlay** y pégalo en OBS:
   **+ → Navegador**, ancho `1920`, alto `1080`.
3. Copia el **link del panel** y ábrelo donde quieras manejar el marcador: otro navegador, el celular o el computador de un ayudante.
   Guárdalo en favoritos para usar la misma sala en cada partido.

Mientras uses el mismo código de sala, no tienes que volver a configurar OBS.

## Durante el partido

- **▶ Iniciar / ⏸ Pausar** el cronómetro (o barra espaciadora en el PC).
- **¡GOL!** suma un gol y lanza la animación. **+ / −** corrigen sin animación.
- **Fijar** pone el reloj en un tiempo exacto (ej. `40:00` al empezar el 2T).
- **Marcador / Presentación / Entretiempo / Resultado** muestran u ocultan cada pieza.
- **Tamaño y forma del marcador** (sección Marcador): 3 tamaños (Chico 80 %, Mediano original, Grande 120 %) y 3 formas (Clásica, Cápsula con puntas redondas, Angular con cortes diagonales). Tarjetas, LED, adición, franja y aviso de tarjeta se ajustan solos. Versión anterior: rama `respaldo-antes-estilos`.
- **Tarjetas** amarillas y rojas por equipo (aparecen junto a la abreviatura en el marcador).
- **LED rojo** junto al reloj: encendido y parpadeando mientras el cronómetro corre.
- **Aviso de tarjeta**: al sumar una amarilla o roja aparece bajo el marcador "TARJETA AMARILLA/ROJA · EQUIPO" por unos segundos.
- **Penales**: sección propia en el panel (✓ Gol, ✕ Falló, deshacer, clic en los círculos para corregir, + posición). 5 posiciones por equipo; se agregan más automáticamente.
- **Goleadores**: "¡GOL!" anota el minuto según el cronómetro; luego se elige el jugador (sección Goleadores). Se ven en Resultado y Entretiempo.
- **Formaciones**: pega la nómina ("10 Nombre" por línea, la línea SUPLENTES separa la banca). Botones "Formación local / visita" la muestran. "Guardar en biblioteca" la deja disponible para próximos partidos en todos tus dispositivos.
- **Estadio**: se escribe en Textos y aparece en la franja inferior del Entretiempo.
- **Tiempo agregado**: +1 a +5 o un número a elección; aparece en un cuadro bajo el reloj. "Quitar" lo oculta.
- Nombres, abreviaturas, logos, textos y colores se cambian en vivo.

## Formaciones: número por jugador

Pega la nómina en el cuadro de texto. Debajo aparece cada jugador con un casillero de número a la izquierda. El número se detecta solo, esté al inicio o al final de la línea (`10 Juan`, `#10 Juan`, `N°10 Juan`, `10.- Juan`, `Juan 10`, `Juan (10)`). Si no viene, el casillero queda vacío para escribirlo ahí; en pantalla también sale el casillero vacío.

## Formaciones: plantel, once titular y suplentes

1. **Plantel:** pega la nómina (N°, nombre y, opcional, posición: `10 Juan Pérez - Delantero`). Es solo para cargar datos; no decide quién juega.
2. **Once titular:** elige el esquema (4-3-3: 1-4-3-3 · 4-4-2: 1-4-4-2) y llena cada puesto eligiendo al jugador del plantel. El número y el nombre se completan solos y se pueden corregir; la posición la da el puesto. Un jugador ya usado no aparece en otros puestos. Al cambiar de esquema, el 3.er delantero pasa a 4.º medio (y al revés), sin perder a nadie.
3. **Suplentes:** se agregan a mano desde el plantel.

"Guardar en biblioteca" guarda plantel, once y suplentes con el nombre del equipo.

**Hinchas animados:** con el botón "🙌 Hinchas animados" encendido, al mostrar la formación de un equipo aparecen 6 hinchas de ese equipo (3 a cada lado de la tarjeta), con la camiseta elegida en "Camiseta de los hinchas". Se van al ocultar la formación. Los hinchas sostienen dos lienzos que flamean (uno por lado) con el grito de su equipo — "LEPELEPELE!" para Los Placeres y "¡AGUANTE QUILLOTA!" para Quillota —, con papel picado y fuegos artificiales en los colores del equipo. En modo cancha, los círculos de Quillota van en azul con número amarillo.

**Vista en pantalla:** *Lista* (N°, nombre y posición, de arquero a delanteros) o *Cancha* (cada jugador en su puesto, con número y nombre; los puestos vacíos se ven como círculo punteado). Con `&fondo=verde` la cancha sale azul para el chroma key.

## Panel con pestañas

El panel tiene 3 pestañas: **📋 Pre-partido** (Equipos, Formaciones, Holograma, Textos, Colores), **🔴 Durante el partido** (Mostrar en pantalla, Marcador, Cronómetro, Goleadores, Penales) y **⚙️ Sistema** (Sala y links, Respaldo, Rendimiento). La pestaña "Durante el partido" muestra un punto rojo cuando hay gráficos al aire, y arriba se indica qué está en pantalla. La **vista previa en vivo** queda fija arriba a la derecha (en el celular, arriba de las pestañas) y se puede ocultar para ahorrar recursos. Cada sección se pliega con un clic en su título; "Expandir todo" / "Contraer todo" actúan sobre la pestaña abierta. La pestaña elegida se recuerda en cada dispositivo.

Volver a la versión anterior: rama `respaldo-antes-pestanas`.

## Rendimiento

Las animaciones del holograma y de los hinchas usan transformaciones que ejecuta la tarjeta gráfica (sin recalcular la página en cada cuadro). En **Sistema → Rendimiento** está el **⚡ Modo liviano**, que apaga los efectos continuos (escaneo, parpadeo, giro y flotación del holograma; movimientos, lienzos ondulando y fuegos artificiales de los hinchas; el papel picado se reduce) y mantiene las entradas y salidas. En OBS también ayuda: fuente de navegador a 30 FPS, "Apagar la fuente cuando no está visible" y aceleración por hardware activada.

Volver a la versión anterior a esta optimización: rama `respaldo-antes-optimizacion`.

## Penales: dos diseños

En la sección Penales del panel eliges el diseño en pantalla: **⚔️ Duelo central** (tarjeta ancha abajo, cada equipo con sus colores y el marcador grande al medio) o **📺 Barra inferior TV** (barra delgada estilo transmisión). Ambos marcan el tiro que viene, animan cada gol o falla, agregan casilleros para la muerte súbita y destacan al ganador al definirse la tanda. Versión anterior guardada en la rama `respaldo-antes-penales`.

## Banner CAMPEÓN

**Tanda comercial de entretiempo (pestaña 📺 Tanda):** 9 bloques animados (cortina de entrada, resumen del partido, presentado por, aviso a pantalla completa, aviso en marco L, muro de auspiciadores, autopromoción, próximos partidos y cortina de salida con cuenta regresiva) que se encienden con un botón. Modo **manual** (cada bloque queda hasta elegir otro) o **automático** (recorre los bloques marcados ☑ con su duración y se apaga sola al terminar la cuenta). Cada bloque se edita por completo en "✏️ Editar bloques" (textos, imágenes, logos, colores, duración), se puede agregar desde plantillas, duplicar, ordenar, guardar como plantilla propia y eliminar (con deshacer). **Sincronizado con el marcador global:** el resumen toma nombres completos, escudos, marcador, goles (minuto y jugador) y tarjetas de cada equipo (amarillas y rojas, en ese orden); la franja inferior y la cortina de salida también. El contenido viaja por su propio canal (`/tanda`) y qué bloque se ve se calcula con la hora, así OBS, la vista previa y el celular muestran lo mismo. Las imágenes se reducen y se guardan en WebP. El respaldo incluye la tanda. Archivos: `tanda.js`, `tanda.css`. Versión anterior: rama `respaldo-antes-tanda`.

**Tiempo de la tanda:** en Control se ve la duración total (bloques incluidos ☑ + cortina de salida) y, al aire en automático, el tiempo transcurrido, lo que queda y una barra de avance de toda la tanda. "⏱ Asignar tiempo total y repartirlo" pide el tiempo para los bloques y los segundos de cuenta regresiva de la cortina de salida (que se suman al total) y reparte en forma proporcional, dando más tiempo a Autopromoción, Presentado por y Muro de auspiciadores. Respeta un mínimo por bloque para que cada animación se vea completa, los bloques con 🔒 conservan su duración, la suma es exacta y se puede deshacer. Con "Mantener el total" se reparte de nuevo al agregar, quitar o desmarcar bloques. Versión anterior: rama `respaldo-antes-tiempo-tanda`.

**Pantalla inclinada de la autopromoción:** en el editor del bloque, "Pantalla inclinada" permite elegir **Dibujo** (cancha con el marcador), **Video** (las 2 repeticiones de `videos/promo1.mp4` y `videos/promo2.mp4`, una tras otra en bucle, sin audio y sin cortes negros gracias a dos reproductores alternados) o **Foto**. Los videos solo corren mientras el bloque está al aire. Se optimizaron a 720p sin audio (de ~23 MB a ~3,7 MB en total). Para cambiarlos, reemplaza esos archivos (mismo nombre) o agrega otros en `TND_VIDEOS` de `tanda.js`. Versión anterior: rama `respaldo-antes-video-promo`.

**Guardado seguro:** cada cambio queda guardado al instante en el navegador del panel y marcado como "pendiente" hasta que el servidor confirma que lo recibió. Si se refresca la página o se corta internet, al volver se conserva la versión más nueva y lo pendiente se reenvía solo (un cambio más nuevo hecho desde otro equipo no se pisa). Al refrescar, cerrar o cambiar de pestaña se envía y guarda todo de inmediato. Arriba del panel se ve el estado: ✓ Guardado · ⏳ Guardando… · ⚠ Sin conexión. Versión anterior: rama `respaldo-antes-guardado-seguro`.

**Perfiles de la tanda (Comienzo · Entretiempo · Final):** arriba de la pestaña 📺 Tanda se elige el perfil; cada uno tiene sus propios bloques, orden, duraciones, tiempo total y texto de la franja. El perfil al aire muestra un punto rojo y el sugerido según el período (antes del inicio, ET o FINAL) dice ★ sugerido. Un bloque se puede copiar a otro perfil ("📋 Copiar a otro perfil…"). La tanda que ya existía pasa sola al perfil Entretiempo.
- **Comienzo:** bienvenida (logo de la liga + PVA Sport), ficha del partido (escudos, estadio, fecha y hora), camino a la final (desde el Holograma), formación titular de cada equipo (desde Formaciones, con esquema y DT), árbitros y directores técnicos, auspiciadores, cuenta regresiva al inicio (minutos) y cortina "¡COMIENZA LA FINAL!". La franja dice PREVIA y "vs".
- **Final:** final del partido con el resultado (y penales), resumen del partido, figura del partido (número, nombre, detalle y foto opcional), campeón (muestra el banner real de campeón con el ganador automático), agradecimientos a los auspiciadores, créditos en desplazamiento, autopromoción, próximos partidos y despedida con Instagram y WhatsApp.
Versión anterior: rama `respaldo-antes-perfiles-tanda`.

**Jugador 3D junto al holograma:** al mostrar el holograma de un equipo aparece a un costado un jugador 3D real (personaje de Mixamo) con la camiseta, short, medias y escudo de ese equipo (según "Camiseta de los hinchas"). Entra y sale con un portal de luz cian, espera y celebra con los brazos arriba cada pocos segundos. Va en el espacio libre: holograma a la izquierda → jugador a la derecha, y viceversa. Se activa o desactiva en **Pre-partido → Holograma → Jugador 3D a un costado**. Se carga solo cuando se usa (carpeta `lib3d/`, modelo de 13 MB) y no gasta tarjeta gráfica mientras está oculto. En modo liviano baja la resolución y quita la sombra. Versión anterior: rama `respaldo-antes-jugador3d`.

En la pestaña **Durante el partido → Campeón**, el botón **🏆 Campeón: [equipo]** muestra una cinta flameante con los colores del equipo campeón (según su "Camiseta de los hinchas"), sus escudos, la franja "SUB 17 · 2026", 6 hinchas saltando con banderas (todos con ambos brazos arriba, movimientos suaves), gritos de alegría, papel picado en toda la pantalla y fuegos artificiales. El título y la franja se pueden editar. Con `&fondo=verde` el verde de Los Placeres sale oscuro para el chroma. Versión anterior: rama `respaldo-antes-campeon`.

## Holograma (camino a la final)

En la sección **Holograma** del panel cargas por equipo: los resultados de octavos, cuartos y semifinal (rival, goles a favor y en contra, y la tanda de penales si la hubo), hasta 3 goleadores y el cuerpo técnico (cargo y nombre). El resumen (PJ, GF, GC, DIF, vallas invictas) se calcula solo. Se muestra con **Holograma local** / **Holograma visita**.

- **Cuerpo técnico:** pega la lista desde el portapapeles, una persona por línea (`Director Técnico: Juan Pérez`, `Pedro Soto - Preparador Físico`, `DT Hugo Lara`). El cargo se detecta solo; si no viene, se elige en la lista: Director Técnico, Ayudante Técnico, Preparador Físico, Preparador de Arqueros, Kinesiólogo, Coordinador y Asistente Técnico. "Guardar cuerpo técnico" la deja en la biblioteca con el nombre del equipo, para cargarla en otro partido o dispositivo.
- **Posición:** Izquierda, Centro o Derecha. A los costados se achica un poco y deja libre la mitad de la pantalla para que alguien se pare al lado.
- **Translúcido (OBS):** se ve el pasto a través del holograma.
- **Sólido (chroma key):** sin transparencias, para fondo verde.
- Para la YoloBox, usa el link del overlay agregando `&fondo=verde`: fondo verde puro y estilo sólido automático.

## Respaldo

- **Descargar respaldo** (sección Respaldo del panel) guarda todo en un archivo `.json`: marcador, cronómetro, textos, colores, logos (también los subidos), goleadores, penales y biblioteca de formaciones.
- **Restaurar respaldo**: elige el archivo, revisa el resumen y presiona "Restaurar respaldo" (pide un segundo clic). El cronómetro vuelve detenido en el tiempo que tenía.
- Además, cada cambio queda copiado en el navegador del panel. Si el servidor pierde los datos de la sala, el panel los recupera solo al abrirse.

## Notas

- El indicador arriba a la derecha del panel muestra si está **Conectado**.
- Cualquiera que tenga el link del panel puede cambiar el marcador: no lo publiques.
- El servidor MQTT es público y gratuito. Si algún día falla, se puede usar otro agregando
  `&broker=wss://broker.hivemq.com:8884/mqtt` al final de **ambos** links (panel y overlay).
