# La Debutante · XV años · Two Design

Esta carpeta está completa: invitación, admin y panel de la familia. No depende de ninguna otra.
Es el mismo motor que Dolce Vita y Nácar de Orquídeas (admin, panel, Firebase); cambia el diseño (`index.html`, `img/`, `modelo.js`) y los textos son de XV años, no de boda.

Demo: Isabella Sofía · sábado 16 de octubre de 2027 · misa en la Iglesia de La Merced y recepción en Casa de las Rosas (nombre inventado), Antigua Guatemala.
Evento de la demo en Firebase: `isabellasofiaxv2027` (nuevo, separado de los demás modelos).

## Lo propio de este diseño

- Estilo regencia con hora del té (Bridgerton, Orgullo y prejuicio): azul cielo, marfil y dorado, encaje, porcelana, perlas y tiara. Sin animales ni personajes.
- Apertura: sobre a pantalla completa con solapa azul acolchada con perlas y encaje, borla y sello de cera champán que dice "Mis XV".
  Al tocar el sello: el sello se levanta y se desvanece, la solapa se abre en un video real (`img/sobre.mp4`, 5 s, sin sonido; su primer cuadro es `img/sobre-poster.webp`),
  todo se vuelve luz marfil y aparece la portada. El sello y el nombre del invitado son HTML encima del video, así que el texto siempre se ve nítido.
- Portada bordada a pantalla completa (`img/portada.webp`): cortinas de seda azul abiertas con lazos, óvalo con guirnalda de rosas y perlas, y una taza de té con tiara bordadas abajo.
  El nombre, la fecha y el lugar se escriben dentro del óvalo con un fundido lento.
- Mi familia: sobre el mismo lino marfil (`img/lino.webp`, en mosaico), frase en caligrafía y una tarjeta en arco bordada en seda azul (`img/tarjeta-familia.webp`) con los nombres de papás y padrinos.
- Reserva la fecha: guirnalda bordada (`img/guirnalda.webp`), calendario del mes que se arma solo con la fecha del evento y marca el día con una coronita de rosas (`img/corona.webp`), y cuenta regresiva dentro de una cartela bordada (`img/cartela.webp`).
- Galería: solo fotos, sin textos ni leyendas, en marcos de arco con filo de perlas sobre el lino; flechas y puntitos de perla para avanzar, y vista grande al tocar una foto.
- Misa de acción de gracias y La recepción: viñetas bordadas de la iglesia (`img/iglesia.webp`) y de un patio colonial con fuente (`img/patio.webp`), separadas por un ramito bordado (`img/ramito.webp`); título, hora, lugar en caligrafía, dirección y botones de Google Maps y Waze.
- Itinerario: íconos bordados estilo regencia (`img/ic-iglesia`, `ic-brindis`, `ic-tiara`, `ic-vals`, `ic-cena`, `ic-zapatilla`, `ic-pastel`, `ic-candelabro`, en .webp) que alternan a los lados de un hilo de perlas. Se llena solo con el itinerario del admin; el ícono de cada momento se elige ahí.
- Código de vestimenta: acuarela de invitados de gala sin facciones (`img/acuarela-gala.webp`, se imprime sobre el lino con mix-blend-mode multiply), etiqueta, colores sugeridos con enlace a Pinterest e ideas para ellas y ellos.
- Playlist: gramófono bordado (`img/ic-gramofono.webp`) y botón a Spotify.
- Se quitó la sección del vals (el vals sigue en el itinerario).
- Álbum digital: cámara antigua bordada (`img/ic-camara.webp`), QR en un marquito con filo de perlas, hashtag en caligrafía y botón.
- Lluvia de sobres: sobres lacrados bordados (`img/ic-sobres.webp`) y botón de datos bancarios (ventana emergente).
- Buenos deseos: pluma y tintero bordados (`img/ic-pluma.webp`); las notas son tarjetas marfil con filo de perlas que se pasan con flechas o deslizando.
- Confirmación: el pase va dentro de una tarjeta bordada con borde azul acolchado, perlas y encaje (`img/pase.webp`, a juego con el sobre de la apertura); debajo, "¿Me acompañas?" con los botones.
- Detalles finales: filigrana dorada tipo hot stamping con brillo lento bajo cada título, separadores de perlas entre secciones, apariciones suaves (suben y pasan de desenfocado a nítido) y un destello de luz que recorre la portada al abrirse. Textos pequeños con tamaño mínimo para que se lean en celular.
- Todo el interior va sobre el mismo lino marfil (`img/lino.webp`, en mosaico). Los bordados pasaron por un ajuste de luz para fundirse con el lino.
- Tipografía: Bodoni Moda recta para títulos y nombres, Pinyon Script para frases y lugares, EB Garamond para textos y versalitas. Tinta azul pizarra.
- Galería: 6 fotos, `img/galeria-1.webp` … `galeria-6.webp` (880×1100). Para cambiar fotos, reemplaza esos archivos; para agregar más, copia un bloque `<figure class="gp">` en `index.html`.
- Fuentes cambiables en el admin (lista en `modelo.js`).
- Música: minueto de clavecín y cuerdas generado en el navegador (sin archivo de audio).
- Modo grabación para TikTok: `?video=1` abre solo, baja despacio y abre el pase al llegar a la confirmación.
- Ícono de pestaña: el sello de cera real del modelo.

Se publica tal cual (Cloudflare Pages, Netlify u otro hosting de archivos).

## Qué hay aquí

| Archivo | Para qué es |
| --- | --- |
| `index.html` + `img/` | La invitación (el diseño de este modelo) |
| `modelo.js` | Lo propio de este diseño: secciones, datos de ejemplo, íconos, tipografías y palabras de XV años |
| `campos.js` | Lista de textos y enlaces editables (respaldo para el admin) |
| `admin.html` | Admin de Two Design: invitados, textos, enlaces, funciones del panel, mensajes |
| `panel.html` | Panel de la familia: confirmaciones, mensajes, mesas en 3D, banquete, llegadas |
| `contenido.js`, `mensajes.js`, `firebase-db.js` | Motor (no hace falta tocarlos) |
| `firebase-config.js` | Conexión a Firebase y datos del evento |
| `panel.webmanifest` | Para instalar el panel en el celular |

Nota: en el motor, los campos internos se siguen llamando `novios` y `pareja` (así los lee Firebase y el dashboard). En este modelo guardan el nombre de la quinceañera.

## Para cada XV años nuevo

1. Copia esta carpeta completa y ponle el nombre del evento.
2. En `firebase-config.js` cambia:
   - `defaultEventId`: un nombre único, sin espacios ni acentos (ej. `valeriaxv2028`).
   - `pareja`: nombre de la quinceañera y fecha.
3. Publica la carpeta.
4. Entra al admin: `https://TU-SITIO/admin?k=CLAVE-DE-TWO-DESIGN`
   - **Invitación → Enlace de la invitación:** pega la dirección del sitio.
   - **Invitación → Datos de los XV años:** nombre, iniciales (sello del pase y clave), fecha, fecha límite, lugar, álbum, banco, itinerario y textos.
   - **Invitados:** agrégalos uno por uno o con **Subir lista** (Excel, Word, PDF, texto).
   - **Panel de la familia → Clave de la familia:** toca **Generar** (iniciales del sello + día y mes, ej. `is-1610` para el 16 de octubre), **Guardar clave** y copia el link para enviárselo.
5. Cambia en `index.html` la línea `og:image` por la dirección completa de `img/og.jpg`
   (es la imagen que se ve al compartir el link por WhatsApp).
6. Las fotos de la galería (`img/galeria-1.webp` a `galeria-6.webp`) se cambian reemplazando los archivos con el mismo nombre. La portada lleva el nombre en texto, así que se edita desde el admin.

Esta carpeta trae su propia clave de respaldo del panel (huella en `firebase-config.js` y `panel.html`); solo se usa mientras no se cree una clave desde el admin.

## Direcciones

- Invitación de un invitado: `https://TU-SITIO/?id=1`
- Panel de la familia: `https://TU-SITIO/panel?k=CLAVE-DE-LA-FAMILIA`
- Admin: `https://TU-SITIO/admin?k=CLAVE-DE-TWO-DESIGN`
- Vista previa del admin: `?preview=1` · Grabación: `?video=1` · Fases: `#hoy` y `#despues` en la vista previa

## Firebase

Cada evento vive en `eventos/{defaultEventId}` con estas secciones, que se crean solas:
`invitados`, `rsvp`, `deseos`, `contenido` (lo editado en el admin) y `panel` (grupos, mesas, plano, envíos, llegadas, ajustes).
Las reglas deben permitir leer y escribir en `contenido` y `panel` además de las de siempre.

## Si cambias el diseño de este modelo

Puedes cambiar estilos y textos libremente. Si cambias la estructura de `index.html`, conserva estas piezas que usan el admin y el panel:
`#gateName`, `#gName`, `#gPass`, `#gWord`, los botones `.yn` (Sí / No), `#stTxt`, `#wall`, `#dots`, `#openWish`,
`#tl` (itinerario), `#qrLink`, `#albumBtn`, `#qr`, `#openBank`, `a.cal`, `#monoT` y las secciones listadas en `modelo.js`.
Después vuelve a generar `campos.js`.
