# PENDIENTE · Formación 3D (lineup con nombres)

Idea pedida: formación titular en 3D con el jugador Mixamo (Ch38), nombres de cada jugador,
toma frontal superior baja que recorre desde los delanteros hasta el arquero.

Estado: borrador aprobado visualmente, aún sin elegir opción final ni subir animaciones.

- `opciones_formacion_3d.jpg`: hoja con las 8 opciones (1-4 = recorrido en la cancha; 5 fila Champions;
  6 fila diagonal; 7 escalones; 8 uno a uno con lista).
- `lineup.html?opt=inicio|volantes|arquero|general|fila|diagonal|escalones|unoauno`: escena de borrador (three.js).

Para continuar:
1. Elegir opción (o combinación, p. ej. 1→2→3→4 + lista de la 8).
2. Animaciones de Mixamo para el mismo personaje Ch38: FBX Binary, Without Skin, 30 fps, In Place
   (brazos cruzados, calentando, saltitos, mirando a cámara, aplaudiendo, arquero en posición).
3. Se dibuja en vivo en OBS con los datos de Pre-partido → Formaciones (no es video pre-renderizado).
   Opcional: botón para grabarlo como MP4.
4. Integrar como botón "Formación 3D" y bloque de tanda; punto de restauración y pruebas completas.
