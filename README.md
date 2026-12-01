# Calendario de adviento

Un calendario de adviento de 24 puertas, hecho como sitio estático (sin build, sin dependencias). Se abre una puerta por día y cada una guarda una carta, una foto opcional y un vale. Algunas puertas van envueltas como regalo y se desenvuelven al abrirlas.

Publicado en <https://worellana.github.io/adviento/>.

## Personalizarlo

Todo el contenido está en **`assets/js/contenido.js`**. Ahí cambias:

- `nombre` — cómo la llamas (sale en el título y en la portada).
- `remitente` — la firma de cada carta y del pie.
- `anio` — el año del calendario (`0` = el año en curso).
- `entradilla`, `pie` — los textos de portada y pie.
- `musica` — ruta a un mp3 opcional; si lo pones, aparece un botón para encenderla.
- `dias` — las 24 cartas. Cada una acepta `titulo`, `texto`, `vale`, `foto` y `regalo`.

Las puertas se abren a **medianoche en El Salvador (GMT-6)**, sin importar la zona horaria que tenga configurada el teléfono o la computadora: aunque el dispositivo esté en otra zona, el día 2 se abre a las 00:00 de El Salvador.

### Regalos envueltos

Con `regalo: true` la puerta se ve como un regalo envuelto y, la primera vez que se abre, el papel y el lazo se separan antes de mostrar la carta. El 24 viene envuelto por defecto; los días 6, 13 y 20 también. Cámbialos a tu gusto (o quítalos) en `contenido.js`:

```js
{
  titulo: "Tu voz",
  regalo: true,
  texto: "…"
}
```

### Fotos

Copia tus imágenes a `assets/img/` y referencia la ruta en el día:

```js
{
  titulo: "La primera vez que te vi",
  texto: "…",
  foto: "assets/img/dia-04.jpg"
}
```

Si la foto no existe, la carta simplemente se muestra sin ella. Usa JPG de 1200 px de ancho como máximo para que cargue rápido.

### Añadir una canción

Copia el archivo a `assets/audio/` y pon:

```js
musica: "assets/audio/cancion.mp3"
```

Empieza siempre apagada y hay un botón abajo a la derecha para encenderla.

## Verlo en local

```bash
cd adviento
python3 -m http.server 8000
```

Abre <http://localhost:8000>.

## Trucos de prueba

| URL | Qué hace |
|---|---|
| `?todo=1` | Abre las 24 puertas (para revisar el diseño). |
| `?fecha=2026-12-10` | Simula otro día para comprobar el bloqueo. |
| `?reiniciar=1` | Borra las puertas abiertas guardadas en el navegador. |

Se pueden combinar: `?fecha=2026-12-10&todo=1`.

## Publicarlo gratis en GitHub Pages

1. Crea un repositorio nuevo en GitHub (por ejemplo `adviento`). **Ojo:** en un repositorio público el contenido es público; cualquiera con la URL puede leerlo. Si quieres que sea privado, usa Netlify o Vercel (ambos tienen plan gratis con repo privado) en lugar de Pages.
2. Sube el proyecto:

   ```bash
   cd adviento
   git remote add origin https://github.com/TU-USUARIO/adviento.git
   git push -u origin main
   ```

3. En GitHub ve a **Settings → Pages**, en *Source* elige **Deploy from a branch**, rama `main` y carpeta `/ (root)`. Guarda.
4. En un par de minutos estará en `https://TU-USUARIO.github.io/adviento/`.

No hay build ni Actions: GitHub Pages sirve los archivos tal cual.

## Estructura

```
index.html              página única
assets/css/estilo.css   estilos
assets/js/contenido.js  textos y configuración (lo que editas)
assets/js/app.js        lógica: puertas, bloqueo, cuenta atrás
assets/img/             fotos y favicon
```
