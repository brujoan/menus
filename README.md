# MENUS

Simuladores interactivos de equipos audiovisuales. Web estática, sin servidor, dependencias externas ni API.

## Abrir
- Local: descargar o clonar el repositorio y abrir `index.html`.
- GitHub Pages: Settings → Pages → Build and deployment → Source: Deploy from a branch → main / (root) → Save. La URL prevista es https://brujoan.github.io/menus/ (solo después de que GitHub Pages esté activado y publicado).

## Catálogo
- Cámaras: Sony α7R IV (ILCE-7RM4), firmware 1.20, español — beta.
- Transmisores Hollyland: categoría preparada, sin modelos documentados todavía.
- Focos Aputure: categoría preparada, sin modelos documentados todavía.

## Controles
Ratón o pantalla táctil: pulsar pestañas, puntos de página, filas, opciones y botones de la rueda.
Teclado: ↑/↓ selección, ←/→ página o pestaña, Enter aceptar, Escape retroceder, Q/E pestañas.
Desde Mi Menú, añadir elementos y usar Fn para abrir/cerrar favoritos. Búsqueda lateral por ajuste o página. Los cambios se guardan en localStorage por dispositivo y firmware; el botón de restablecer elimina únicamente los cambios de esta simulación.

## Fuentes y alcance
Grabaciones aportadas por el usuario: 480_1_SHGN7_S001_S001_T002.mov (7:38), seguido de 480_2_SHGN7_S001_S001_T003.mov (4:43). En el segundo vídeo, 03:22, se lee «Cuerpo: ILCE-7RM4 / Ver. 1.20». El identificador de modelo se corrigió a partir de esa pantalla. No se incluyen los vídeos originales en el repositorio público.

Se han transcrito 41 páginas principales y 20 submenús, con 263 entradas de búsqueda. El aspecto de la pantalla es una reconstrucción HTML/CSS (no capturas). Algunas listas de valores se han completado de forma aproximada para permitir practicar, sin pretender certificarlas como idénticas al firmware. Los ajustes sin selector documentado muestran un aviso de cobertura pendiente. Los avisos de objetivo/tarjeta/RAW reproducen el contexto de la grabación y no son todavía una simulación completa de dependencias entre parámetros. Las funciones físicas, grabación, red, actualización de firmware y personalización avanzada no realizan operaciones reales.

## Ampliación
`devices/cameras/sony/ilce-7rm4/1.20/menu.js`: datos separados de la interfaz. Cada fila usa `etiqueta|valor|alternativas`; el tercer campo admite valores separados por punto y coma, ON, @submenú o !aviso, además de acciones internas. Añadir nuevos dispositivos requiere registrar su ficha y adaptar el renderizador cuando su interfaz sea distinta; no se deben mezclar datos de modelos ni firmwares.

`index.html`: catálogo, renderizador, navegación, búsqueda y persistencia.

## Verificación inicial
Prueba de ejecución de JavaScript con DOM simulado: carga de datos, navegación a ISO, edición de formato de archivo, aviso de versión, favoritos y referencias a submenús. Pendiente comprobar visualmente en navegadores reales y validar cada lista/estado contra el equipo.

## Versión 0.2 — motor de estados

- Pantalla de toma como entrada al simulador; MENU vuelve a los ajustes, DISP alterna siete modos de visualización (según las opciones habilitadas), Fn muestra el acceso rápido. Botones ISO, DRIVE, SHUTTER, MOVIE y PLAY operativos en simulación.
- Panel externo: dial P/A/S/M/Auto/Película/S&Q, objetivo montado/desmontado, dos ranuras SD independientes, capacidad y batería. Estado vídeo restituye el contexto observado (M, sin tarjeta ni objetivo, 63% batería, RAW, ISO 800, 1/1250). También borra los cambios de ajustes previos.
- Selector de modo manejo de pantalla completa, inspirado en los fotogramas 00:39–00:45 del primer vídeo, con ocho grupos y 50 variantes modeladas; arriba/abajo cambia grupo y izquierda/derecha variante. Otros selectores de iconos usan el mismo patrón visual cuando procede.
- Reglas de RAW/JPEG, tamaño de imagen, objetivo, modos foto/vídeo, sonido, proxy y medios. Tabla de grabación PAL/NTSC para XAVC S 4K, XAVC S HD y AVCHD. Disparo y grabación simulados, contadores de medios, formateo y reproducción básicos. No se crean archivos multimedia reales.
- Se han ejecutado 14 comprobaciones de lógica con DOM simulado: entrada en live view, bloqueo de formato sin SD y habilitación con SD, AF con/sin objetivo, disparo en una y dos tarjetas, dependencias JPEG/RAW, formatos HD PAL y NTSC, HUD de manejo, variantes, bloqueo en vídeo y DISP. No equivalen a pruebas visuales en un navegador o validación en cámara real.

### Referencias oficiales (ILCE-7RM4; no ILCE-7M4 ni ILCE-7RM4A)

- [Iconos del monitor](https://helpguide.sony.net/ilc/1930/v1/es/contents/TP0002728743.html)
- [Ajustes de grabación](https://helpguide.sony.net/ilc/1930/v1/es/contents/TP0002722027.html)
- [Botón DISP](https://helpguide.sony.net/ilc/1930/v1/es/contents/TP0002721907.html)
- [Modo de grabación en soportes](https://helpguide.sony.net/ilc/1930/v1/es/contents/TP0002726861.html)
- [Drive Mode](https://helpguide.sony.net/ilc/1930/v1/en/contents/TP0002711838.html)

### Pendientes de fidelidad

La versión 0.2 no es una emulación exacta del firmware. El monitor reproduce el fondo negro observado y los elementos HUD con SVG/CSS; no simula un sensor óptico. Algunos iconos, textos, dependencias y valores se han aproximado; el menú Fn, los indicadores de histograma/nivel/audio y el almacenamiento/tiempo restante son representaciones simplificadas. La guía oficial describe funciones, pero no documenta cada fotograma ni todas las combinaciones del firmware 1.20. Las restantes pantallas de configuración avanzada requieren contraste adicional. La validación final exige comparar todas las pantallas y condiciones con una cámara física o nuevas grabaciones.

## Versión 0.3.0 — guía y búsqueda de ajustes

La cabecera muestra **WEB v0.3.0**, distinta de la versión 1.20 del firmware emulado. Los scripts llevan un parámetro de versión para evitar reutilizar recursos de la versión anterior.

Cada una de las 286 entradas navegables tiene una descripción individual y términos de búsqueda; las condiciones conocidas se muestran junto con el estado calculado y enlaces a los ajustes relacionados. Las condiciones no verificadas se identifican explícitamente. La búsqueda admite tildes, términos en español e inglés, descripciones, rutas, opciones y compatibilidades. Ejemplo: «obturador mecánico» prioriza Toma silenciosa. Los bloqueos de Toma silenciosa (flash, efecto de foto, RR Exp.Larga y primera cortina electrónica) se apoyan en la [guía del modelo](https://helpguide.sony.net/ilc/1930/v1/es/contents/TP0002724547.html).

Estructura de dispositivos:

```
devices/
  cameras/sony/ilce-7rm4/1.20/
    menu.js        # datos de menú
    state.js       # lógica y HUD del dispositivo
    help-data.js   # descripciones, palabras clave, condiciones
    help-ui.js     # buscador y guía contextual
  transmitters/hollyland/
  lights/aputure/
```

La ficha se dibuja fuera del LCD para conservar la réplica visual. Los accesos a submenús respetan los bloqueos del elemento padre. Pruebas iniciales con DOM simulado: cobertura de las 286 descripciones, búsquedas en ambos idiomas, consulta en lenguaje natural, navegación anidada y restricciones de toma silenciosa. Pendiente la revisión de cada condición con el equipo físico; los resúmenes no son una transcripción íntegra del manual y el simulador no reproduce todas las dependencias del firmware.

## Versión 0.4.0 — botones físicos

Apartado Botones físicos debajo del simulador: esquemas interactivos trasero, superior y frontal, 21 controles identificados, descripción, acciones y enlaces a los ajustes correspondientes. Referencias de Sony: [trasera](https://helpguide.sony.net/ilc/1930/v1/es/contents/TP0002728750.html), [superior](https://helpguide.sony.net/ilc/1930/v1/es/contents/TP0002728746.html), [frontal](https://helpguide.sony.net/ilc/1930/v1/es/contents/TP0002728751.html) y [asignaciones iniciales](https://helpguide.sony.net/ilc/1930/v1/en/contents/TP0002728096.html).

El archivo `devices/cameras/sony/ilce-7rm4/1.20/physical-ui.js` contiene el mapa y las fichas; `state.js` conecta las acciones al LCD y almacenamiento. ON/OFF, C1–C4, MENU, Fn, DISP, MOVIE, reproducción, disparador, diales de exposición, objetivo y memorias 1–3 operan con el estado del simulador. Se permite reasignar C1–C4, AF-ON y AEL a una selección de funciones. Las asignaciones son compartidas entre foto/vídeo; no reproducen aún la totalidad del menú de personalización de Sony. Los esquemas no son fotografías a escala. El enfoque, AEL, reproducción y control táctil son simplificaciones; dioptrías y desplazamiento gráfico de punto AF no están implementados. 14 comprobaciones automatizadas de lógica superadas con DOM simulado; pendiente validación visual y despliegue público.

## Versión 0.5.0 — Sony FX5 (ILME-FX5), firmware objetivo 1.00

Segundo dispositivo independiente, en `devices/cameras/sony/ilme-fx5/1.00/`. La Sony A7R IV permanece disponible en el catálogo. La FX5 tiene página, datos y motor propios (`index.html`, `menu.js`, `simulator.js`), evitando mezclar el menú Cinema Line con el Alpha.

- 10 categorías oficiales, 95 grupos de menú, 174 ajustes documentados, 128 con selector modelado (incluidos controles HOME y asignaciones); no equivale a cubrir cada subajuste de la cámara física.
- Pantallas Shooting, HOME, menú corto (MENU), Full Menu (pulsación larga o botón dedicado), USER, CLIPS y reproducción virtual. Estado de objetivo, VF, batería, ranuras A/B y accesorio de audio MI Shoe. Grabación y clips simulados, formato XAVC y tasa de bits calculada a partir de la tabla oficial, búsqueda por etiquetas inglesas y descripciones/términos españoles, relaciones entre ajustes, botones físicos esquemáticos y asignables.
- 21 pruebas automatizadas de lógica superadas con DOM simulado: carga, búsqueda, categorías, restricciones Custom/Log/EI, DCI, 100p, RAW HDMI, audio flotante, tarjeta ausente, grabación, cambio de pantalla y alimentación.
- La referencia de firmware es el objetivo de reconstrucción, no una captura comprobada del firmware 1.00. Se consultó la guía v1 de ILME-FX5/ILME-FX5B (la guía puede recibir revisiones). No se recibieron grabaciones de la cámara. No se ha comprobado fidelidad visual ni el despliegue público. Las pantallas, posición de mandos, rangos de práctica y ciertas reglas están aproximados; la matriz completa X-OCN, los formatos exactos de grabación por lectura de sensor/tipo/velocidad de tarjeta, los rangos de FPS variable, look y numerosas opciones avanzadas requieren validación. Los selectores sin datos se indican pendientes; el contador temporal, audio, enfoque y medios son simulaciones. No se graban archivos reales. No se incluyen las ampliaciones de FPS anunciadas para firmware futuro como funciones verificadas.

### Fuentes oficiales de la FX5
- [Jerarquía del menú](https://helpguide.sony.net/ilc/2630/v1/en/contents/menu_list.html)
- [Shooting](https://helpguide.sony.net/ilc/2630/v1/en/contents/shooting.html)
- [Project](https://helpguide.sony.net/ilc/2630/v1/en/contents/project.html)
- [Tabla de formatos y bitrate XAVC](https://helpguide.sony.net/ilc/2630/v1/en/contents/video_quality_setting.html)
- [HOME](https://helpguide.sony.net/ilc/2630/v1/en/contents/home_screen.html), [MENU](https://helpguide.sony.net/ilc/2630/v1/en/contents/quick_menu.html), [HUD](https://helpguide.sony.net/ilc/2630/v1/en/contents/screen_icon.html)
- [Audio](https://helpguide.sony.net/ilc/2630/v1/en/contents/audio.html), [TC/Media](https://helpguide.sony.net/ilc/2630/v1/en/contents/tc_media.html)
- [Botones asignables](https://helpguide.sony.net/ilc/2630/v1/en/contents/assign_button.html), [trasera](https://helpguide.sony.net/ilc/2630/v1/en/contents/unit_rear_slot.html), [superior](https://helpguide.sony.net/ilc/2630/v1/en/contents/unit_top.html), [frontal/lateral](https://helpguide.sony.net/ilc/2630/v1/en/contents/unit_left_front.html)

## Versión 0.6.0 — catálogo ampliado

Registro central `devices/catalog.js` con 26 dispositivos: 16 cámaras (2 simuladores beta y 14 pendientes), 5 dispositivos Hollyland y 5 luces Aputure. Catálogo agrupado por marca, búsqueda de modelos y filtros Todos / Disponibles / Próximamente. Los modelos pendientes no enlazan a simuladores ficticios ni tienen firmware asignado. Se conservaron los nombres de los modelos solicitados con normalización tipográfica. Para implementar un modelo, añadir sus archivos en la ruta de categoría/marca/modelo/firmware, registrar su enlace y cambiar su estado a beta. El catálogo no implica que se hayan desarrollado aún los 24 nuevos simuladores.

## Versión 0.7.0 — identidad de fabricantes y Nikon

28 dispositivos (18 cámaras, 5 transmisores, 5 luces); Nikon D850 y Nikon Z8 están planificados, sin firmware ni simulador. Los siete fabricantes tienen logotipos en las cabeceras, con fondos de contraste y nombre visible incluso si falla la imagen. Las URL y referencias de procedencia están centralizadas en `devices/catalog.js`. Se usan recursos externos de Wikimedia Commons, Brandfetch y Euro Cine Expo; requieren conexión, y su disponibilidad puede variar. Las marcas pertenecen a sus titulares; MENUS es independiente. Ocho comprobaciones de catálogo con DOM simulado superadas. Pendiente comprobar la carga real de imágenes y el despliegue público.

## Versión 0.8.0 — selección de equipos de La Cápsula

30 nuevas entradas seleccionadas por el usuario, conservando las 28 existentes: 58 referencias, 22 marcas, 8 categorías, 2 simuladores beta y 56 pendientes. Categorías: Cámaras (27), Respaldos digitales (3), Luces (14), Flashes y generadores (2), Transmisores (5), Monitores y grabadores (4), Sonido (1) y Otros equipos (2). Los modelos IQ250 mantienen sus dos monturas como entradas distintas. No se asigna firmware a los nuevos modelos. El registro `devices/catalog.js` añade el campo `subcategory`; el catálogo permite filtrar por tipo, buscar por modelo/marca/tipo y filtrar por estado. Cada fabricante dispone de una referencia de identidad visual: logos existentes y de Wikimedia Commons, o icono de sitio web provisional (Phase One, Amaran, LiteGear, Nanlite, Nanlux, Profoto, Atomos y Zoom). Los recursos externos pueden fallar, en cuyo caso se conserva el nombre. 18 pruebas de lógica del catálogo con DOM simulado superadas. Carga real de imágenes, presentación visual y despliegue público pendientes de comprobar.

## Versión 0.9.0 — primera ronda de cámaras y niveles de verificación

El estado de disponibilidad (`status`) se separa de la procedencia/verificación (`verification`) en `devices/catalog.js`:
- `complete`: verde, Disponible · beta; vídeo de interfaz y botones físicos aportado por el usuario. Ningún modelo cumple todavía este criterio.
- `interface`: ámbar, Disponible · beta; vídeo de interfaz aportado por el usuario, botones físicos pendientes de vídeo. Sony A7R IV.
- `online`: rojo, Disponible · beta; reconstrucción con fuentes online sin verificar por el usuario. Sony FX5 y 25 nuevos perfiles.
- `planned`: gris, Próximamente; sin simulador operativo.

Los 58 modelos se conservan. 27 cámaras con simulador de alcance variable (1 ámbar, 26 rojas), 31 otros equipos pendientes. Los 25 perfiles nuevos son subconjuntos funcionales de 14–28 ajustes cada uno (528 entradas por modelo en total, 517 con opciones modeladas), no transcripciones completas del menú. Cada perfil incluye referencia del manual específico, descripción y palabras de búsqueda, ajustes editables, HUD, menú rápido, controles de referencia, medios virtuales y persistencia aislada por modelo. Las restricciones principales se simulan; las matrices completas de formato, nombres, opciones, diales, orden de navegación y representación física exacta quedan pendientes. Los botones se muestran como fichas operativas, no como una réplica fotográfica de cada cuerpo. Algunas asignaciones y rangos son de práctica, no valores de fábrica. No se asigna versión de firmware sin referencia explícita del usuario; las guías online pueden corresponder a revisiones posteriores o variantes regionales. El cuerpo Hasselblad/Phase One no simula el respaldo digital. La captura y reproducción no crean multimedia real.

Arquitectura de investigación: `devices/cameras/research.html`, `research-profiles.js` (25 perfiles independientes y sus fuentes), `research-menus.js` (grupos de ajustes por familia con variaciones por modelo) y `research-engine.js` (motor compartido). Cada modelo usa una URL con clave marca/modelo y su propio almacenamiento. Cuando se reciba vídeo, sustituir el subconjunto por archivos específicos de modelo/firmware, manteniendo el nivel de verificación correcto y sin modificar los demás dispositivos. Las dos simulaciones previas conservan sus propios motores.

Fuentes enlazadas dentro de cada simulador: Sony Help Guide (A7 III, A7S III, FX3), Nikon Online Manual (D850/Z8), Fujifilm GFX Menu List (100S/100 II/50S II), Canon manuales y soporte (R5/R5 II/5D IV/5DS/5DS R/C80/C50), manual Blackmagic Pocket 6K Pro, documentación GoPro MAX e Insta360 X3, manuales Hasselblad H2/H4X, Phase One XF, Leica D-LUX 3 y Sony Handycam DCR-SR45/SR52/SR82. Se han consultado también copias de manuales en sitios de terceros. Los perfiles de investigación no certifican todos los valores/funciones de esas guías.

Validación: carga, navegación, descripciones, edición, ausencia/presencia de medio, captura, reproducción y apagado en los 25 perfiles mediante DOM simulado; 13 comprobaciones específicas de reglas y aislamiento de estado, más 12 del catálogo y las etiquetas. No se ha comparado visualmente contra cada cámara ni comprobado el despliegue público en un navegador.

## Versión 0.9.1 — reconstrucción visual por familia

Los 25 perfiles de investigación usan ahora 12 diseños de pantalla diferenciados (`research-visual.js` y `research-visual.css`), con 621 entradas de ajustes, 603 con opciones y 184 grupos modelados. Cambios: Sony A7 III con iconos y páginas; A7S III/FX3 con navegación de tres columnas y Main; Nikon con columna de iconos, selección clara y navegación izquierda/derecha; Fuji con barra lateral y Q 4×4 (foto); Canon con fichas, indicadores de subpágina y selección roja; Blackmagic con dashboard y opciones directas de códec/calidad/resolución; GoPro/Insta360 con acceso a modos y dashboard; Hasselblad con softkeys de empuñadura; Phase One XF con pantalla superior Classic; Handycam con cuadrícula HOME y pestañas inferiores; Leica con menú REC/SETUP paginado. Se mantienen los motores independientes de A7R IV y FX5. Cada perfil enlaza sus referencias visuales y distingue los casos con adaptación de familia de los que tienen referencias específicas consultadas. Las fuentes incluyen Sony Help Guide, Nikon Online Manual, Canon Advanced User Guide, Fujifilm GFX manuals, manuales de Blackmagic, GoPro, Insta360, Hasselblad, Phase One y Leica. No se incluyen capturas de terceros en el repositorio.

La investigación ha usado diagramas y capturas disponibles en guías online, además de descripciones de pantallas. No se ha inspeccionado una captura de cada pantalla y modelo; los modelos de una familia comparten componentes visuales, ciertas opciones continúan aproximadas, y los HUD no reproducen todos los iconos, posiciones ni variantes por firmware. Algunos PDF no permitieron recuperar sus páginas como imágenes. No se ha realizado una comparación de píxeles ni una prueba en navegador real. Todas las etiquetas de verificación permanecen sin cambios. Pruebas con DOM simulado: carga de los 25 perfiles, navegación por sus 184 grupos y apertura de un selector por grupo, Q/Fn, apagado y referencias, más 10 comprobaciones dirigidas de layouts y reglas. Versiones de cabecera sincronizadas a 0.9.1.

## Versión 0.9.2 — catálogo compacto

Eliminados los textos promocionales de portada y la etiqueta «Laboratorio virtual». Las ocho categorías muestran únicamente icono y nombre, en una cuadrícula compacta de cuatro columnas en ordenador y dos en pantallas pequeñas. Se conservan el contador de la categoría seleccionada, la búsqueda, los filtros y la leyenda de verificación. La versión de cabecera se sincroniza en las páginas de los simuladores. Se mantiene la información de independencia y procedencia de las marcas en la documentación del proyecto.

## Versión 0.9.3 — cuerpo Sony ILCE-7RM4

Se sustituye el esquema anterior por una reconstrucción vectorial de seis vistas (trasera, superior, frontal, conexiones, tarjetas e inferior), basada en las seis fotografías aportadas por el usuario y el manual oficial ILCE-7RM4. `body-map.js` contiene la geometría y coordenadas; `physical-ui.js` describe 56 componentes y permite seleccionarlos. Las dos ranuras SD, batería, accesos ISO y modo de manejo, controles previamente implementados y estado del objetivo están conectados al simulador. Los puertos y elementos ópticos son referencias, no conexiones o sensores eléctricos simulados. Las fotografías originales y el número de serie no se publican en el repositorio. La geometría no es una medición a escala ni una réplica fotográfica. La etiqueta de la A7R IV permanece ámbar: existe vídeo de interfaz y fotografías del cuerpo, pero no vídeo de accionamiento físico. No se ha modificado la versión 1.20 del firmware objetivo.

Referencias: [frontal](https://helpguide.sony.net/ilc/1930/v1/en/contents/TP0002728068.html), [trasera](https://helpguide.sony.net/ilc/1930/v1/en/contents/TP0002728069.html), [superior](https://helpguide.sony.net/ilc/1930/v1/es/contents/TP0002728746.html), [lateral](https://helpguide.sony.net/ilc/1930/v1/en/contents/TP0002728071.html), [inferior](https://helpguide.sony.net/ilc/1930/v1/en/contents/TP0002728072.html), [rueda de control](https://helpguide.sony.net/ilc/1930/v1/en/contents/TP0002711794.html), [ranuras SD](https://helpguide.sony.net/ilc/1930/v1/en/contents/TP0002711790.html). 14 pruebas de lógica con DOM simulado superadas; comprobación visual en navegador y despliegue pendientes.

## Versión 0.9.4 — FX5 con referencias aportadas

Reconstrucción española basada en muestras visuales de los cuatro vídeos aportados (duración conjunta 21 min 36 s) y seis fotos del cuerpo ILME-FX5. Firmware V1,00 confirmado en `fx5_2.mov`, aproximadamente 874–878 s. Menú completo en tres estados (categoría, grupo con vista previa, ajuste), menú rápido con Proyecto/TC/Soporte/Supervisión arriba y Audio/Información/detalles abajo, selectores de lista y valores, rótulos españoles. Estado inicial de una sesión nueva basado en lo visible: Cine EI, 25p, FFc 3,8K 16:9, X-OCN LT, S-Gamut3/SLog3; se conservan configuraciones previamente guardadas. 324 entradas con descripción (incluidas las anteriores, no todas verificadas por vídeo), 96 grupos y 41 componentes físicos en seis vistas 2D. Archivos `video-reference.js`, `video-ui.js`, `body-reference.js`. No se publican fotos, vídeos, número de serie ni identificadores de red de la unidad. La etiqueta cambia de rojo a ámbar; no hay vídeo de accionamiento físico ni cobertura de todas las pantallas HOME/HUD, Audio e Información rápidos, submenús de red, matrices X-OCN o todos los rangos. Algunos valores y selectores aún proceden del manual o son aproximaciones; la grabación X-OCN sigue pendiente. No se desarrolla 3D. Validación con DOM simulado: 20 comprobaciones, incluida apertura de los 324 ajustes y las 41 fichas físicas. Sin prueba visual de navegador real ni confirmación de publicación GitHub Pages.

## Versión 0.9.5 — FX5: LCD integrado en el cuerpo

La vista trasera de la FX5 contiene el mismo LCD interactivo de toma, menú rápido, Full Menu, HOME, USER y CLIPS. Ya no hay un simulador separado sobre el mapa físico. Los hotspots accionan directamente los controles; MENU responde a pulsación corta y larga (550 ms), DIAL/MULTI a pulsación y rueda del ratón, y se conservan flechas auxiliares, teclado y fichas de asignación. Los nombres superpuestos son opcionales. En las otras cinco vistas el mismo LCD queda debajo del cuerpo para mostrar el resultado de accionar controles que no se ven desde atrás, sin duplicar ni reiniciar su estado. Las seis vistas siguen siendo 2D; el LCD se representa orientado hacia el usuario, aunque en la foto trasera estaba cerrado. Se conserva la etiqueta ámbar y los 324 ajustes/41 componentes existentes. 19 comprobaciones lógicas con DOM simulado superadas, incluido el manejo directo, pulsación larga, cambio de cara, tarjetas, batería y selectores. No se ha comprobado el resultado en navegador real ni la publicación de Pages.

## Versión 0.9.6 — FX5: vistas fotográficas interactivas

El modo Foto carga por defecto `devices/cameras/sony/ilme-fx5/1.00/fx5-photo-pack.json`, un paquete de seis vistas recortadas de las fotografías aportadas, con fondo separado, identificadores e inventario retirados y geometría de zonas medida sobre cada fotografía. Las imágenes derivadas WebP se empaquetan como datos (aprox. 644 KB JSON); no se publican los originales. Se conserva el esquema vectorial 2D como respaldo y opción seleccionable. Los hotspots no tapan las etiquetas reales, y se resaltan al pasar el cursor o al seleccionar; el modo Mostrar nombres es opcional. Las zonas de controles pequeños se priorizan sobre referencias grandes. El LCD interactivo es el mismo de v0.9.5, ajustado al marco trasero medido y manteniendo su aspecto. Las otras caras conservan la pantalla debajo, sin reiniciar el menú. El estado virtual de batería, soportes y objetivo se muestra separado de las fotos estáticas. También se admite la importación local validada del paquete; el modo y el paquete importado se guardan en localStorage. La foto de la parte trasera representa un LCD cerrado, por lo que su superficie se sustituyó por el LCD virtual orientado hacia el usuario. Las fotos no cambian de forma cuando se insertan tarjetas, batería u objetivo; el estado del simulador sí cambia. Se conserva el firmware 1.00, 324 ajustes y la verificación ámbar. Pruebas: 15 comprobaciones de importación y respaldo con DOM simulado; 18 adicionales con el paquete real recuperado de GitHub (carga automática, seis caras, coordenadas, pantalla y botones). Se inspeccionó la hoja de vistas y zonas generadas; falta verificar composición y despliegue en un navegador real.

## Versión 0.9.7 — FX5: cuerpo vectorial detallado

Las seis vistas usan un SVG único trazado manualmente en las coordenadas de las fotografías de referencia. Los contornos, mandos, relieves, conectores, tornillería, texturas vectoriales y serigrafías comparten geometría con las 41 zonas interactivas. El LCD trasero conserva la proporción 16:9 y queda alineado con el marco. Se eliminan los controles Foto, Esquema e Importar fotos, y se deja únicamente Mostrar nombres como opción de visualización; las seis vistas y los controles funcionales se conservan. No se cargan fotografías ni se depende de photo-mode.js. Los activos anteriores permanecen en el historial/repositorio pero no se utilizan. 19 comprobaciones de lógica con DOM simulado superadas; representación aproximada, no CAD a escala, ni validación visual en navegador real. La etiqueta ámbar y los 324 ajustes permanecen.

## Versión 0.9.8 — FX5: REC y cobertura de menús

- REC permite practicar grabación interna X-OCN LT en el preset de referencia (Cine EI, 25p fijo, FFc 3.8K 16:9, una ranura, sin proxy ni intervalos) con CFexpress Type A VPG400 virtual. Al parar guarda un clip simulado; no crea un archivo de vídeo. El resto de combinaciones X-OCN queda fuera de esta prueba. [Tarjetas compatibles](https://helpguide.sony.net/ilc/2630/v1/es/contents/card_recommend.html).
- Técnico → Control de ventilador → Ajuste: Auto, Mínimo y Des. en gr. Se puede asignar a un botón. También se amplían los selectores de USB, zoom, energía, señales de prueba y ayudas de exposición, y los de monitor, visor, resalte y cebra. Se recrean opciones de menú; no se simula hardware, temperatura ni procesamiento real de imagen. [Técnico](https://helpguide.sony.net/ilc/2630/v1/es/contents/technical.html) · [Supervisión](https://helpguide.sony.net/ilc/2630/v1/es/contents/monitoring.html).
- Revisión de la estructura de las diez categorías del [menú completo](https://helpguide.sony.net/ilc/2630/v1/es/contents/menu_list.html) frente al modelo 5K: no faltan categorías principales, pero quedan ajustes y operaciones por reproducir. Entre ellos: ventana de detección de exposición; archivo completo de ajustes; edición de archivos de escena y pintura (negro, inflexión, detalle y matrices); nombre y contador de clips; filtros y detalles de entrada de audio; operaciones masivas de clips; edición de perfiles Wi-Fi, FTP y streaming; lector y ampliación de pantalla. Algunas entradas ya visibles son informativas o provisionales, no funciones operativas. Se conserva la verificación ámbar y el cuerpo SVG 2D.

## Versión 0.9.9 — FX5: ampliación del menú completo

Se revisaron las cuatro grabaciones aportadas. La navegación de los filtros CH1–CH4, los ajustes de LAN y FTP, perfiles SRT/RTMP y el lector de pantalla se contrastó con el vídeo largo del menú completo en español. También se conserva el comportamiento observado de Pintura/Look en Cine EI, donde los ajustes de pintura aparecen desactivados; las opciones no desplegadas en el vídeo se contrastaron con la [guía del modelo 5K ILME-FX5/ILME-FX5B](https://helpguide.sony.net/ilc/2630/v1/es/contents/menu_list.html).

- **Toma y Pintura/Look:** ventana de detección de exposición, ajustes de estabilización y reducción de ruido por modo, archivos de escena y ajustes de negro, gamma, inflexión, detalle y matrices; ajuste de matiz y saturación por eje.
- **Proyecto, TC/Soporte y clips:** respaldo y recuperación virtual con soporte B, numeración y nombre de clip, visualización del clip activo, banderas, filtros, bloqueos y borrado en el simulador.
- **Audio, Red y Mantenimiento:** filtros por canal, submenús de red y perfiles configurables de práctica, lector de pantalla, aumento y opciones de restablecimiento. Las conexiones, credenciales, certificados, transferencia, síntesis de voz, ampliación del LCD y procesamiento de imagen no se ejecutan. Los perfiles no guardan contraseñas ni claves. La tasa de streaming conserva el valor de referencia observado cuando no se dispuso de la lista completa.
- No se incluyen los vídeos ni sus fotogramas, direcciones de red de la cámara ni otros datos de la unidad. Se conservan el cuerpo SVG, el preset inicial y la verificación ámbar. Los controles que no se han probado en la cámara física siguen siendo simulaciones.

Prueba reproducible: `node devices/cameras/sony/ilme-fx5/1.00/menu-regression.cjs`. Incluye REC y tarjetas A/B, ventilador, navegación por submenús, persistencia, estado de escenas, matriz y clips virtuales.

## Versión 0.10.0 — Canon EOS R5 Mark II y FX5 verde

Sony FX5: la verificación cambia a verde por aprobación explícita del usuario. No se revierten las ampliaciones de la versión 0.9.9.

Canon EOS R5 Mark II: simulador independiente en `devices/cameras/canon/r5-mark-ii/`, con 231 entradas y 47 componentes físicos. Tres vídeos aportados (17 min 31 s, muestreo visual) sustentan la reconstrucción en español de las páginas de vídeo, audio, exposición, imagen personalizada, enfoque, reproducción, red, configuración y personalización. Las fichas de fotografía y las variantes no mostradas se apoyan en el manual C017. El firmware no está confirmado. Se trazaron cinco vistas 2D según las fotografías aportadas; la vista inferior es esquemática, basada en la documentación. No se publican las fotografías ni los vídeos originales. El único selector de visualización es Mostrar nombres; se conservan las vistas y controles funcionales.

LCD trasero y panel superior comparten estado. El panel superior tiene cuatro presentaciones (exposición, espera foto 2, espera vídeo 2, REC), alternancia por el botón LCD INFO, iluminación temporal de seis segundos, datos de batería, exposición, formato, AF, WB, tarjetas y temporizador de grabación. Se incluyen estados sin objetivo y sin tarjeta, separación de exposición foto/vídeo, simulación de captura y reproducción, búsqueda y compatibilidades parciales. El tiempo disponible es estimado a partir de capacidades virtuales y tasas aproximadas, no una medición. La matriz de códecs, resoluciones, velocidades, perfiles, editor de imagen personalizada, pantallas auxiliares y funciones de red continúa siendo parcial. Fuentes: [LCD e información de toma](https://cam.start.canon/es/C017/manual/html/UG-10_Reference_0100.html), [operaciones básicas](https://cam.start.canon/es/C017/manual/html/UG-01_Preparations_0120.html), [nombres de las partes](https://cam.start.canon/es/C017/manual/html/UG-00_Before_0120.html), [menú vídeo](https://cam.start.canon/es/C017/manual/html/UG-03_Shooting-2_0020.html), [menú foto](https://cam.start.canon/es/C017/manual/html/UG-03_Shooting-1_0020.html), [tamaño de vídeo](https://cam.start.canon/es/C017/manual/html/UG-03_Shooting-2_0040.html) y [especificaciones](https://cam.start.canon/es/C017/manual/html/UG-10_Reference_0110.html).

28 comprobaciones lógicas superadas mediante DOM simulado, incluida la apertura de las 231 entradas. No se ha comprobado visualmente el resultado en navegador ni el despliegue. La Canon queda en ámbar por el material de referencia de interfaz y fotografías, sin aprobación del accionamiento físico.

## Versión 0.10.1 — Canon EOS C80 con cage Tilta

Simulador independiente en `devices/cameras/canon/c80/`. Se utilizaron siete fotos aportadas (IMG_2491–2497, incluido el lateral de conexiones abierto y cerrado) y muestras visuales del vídeo `c80.mov` (11 min 27 s). Cuerpo SVG 2D con las seis vistas, LCD integrado, roscas y placas Tilta, montura RF, conectores, tarjetas SD y batería. Las posiciones se reconstruyen de las referencias con aproximaciones de perspectiva; la jaula no actúa como un control electrónico. No se incluyen las fotos originales, el vídeo, números de serie ni datos de red de la unidad.

317 entradas de menú y ajustes directos, 58 páginas y 58 referencias físicas (incluidos controles, puertos y elementos de jaula). Las categorías principales, etiquetas españolas, selección naranja y asignaciones de botones siguen lo observado. Preset de práctica: Full Frame, 50.00 Hz, 25.00P, XF-AVC YCC422 10 bit, 3840x2160, CP C3 Canon Log 3, ISO base 800 y ISO 200. Botón 5 reasignado a color falso LCD, botones 10/11 sin asignar, 12 Bloq. AF y 13 Estado de audio, como en la grabación. El botón 13 se ofrece también como acceso auxiliar porque su ubicación bajo la zona de audio no se ve en las fotos. Controles de ND 0/2/4/6 y 8/10 con rango ampliado, dependencias de ventilador, protección CP, formatos y frecuencia de sistema, medios A/B, REC, clips virtuales, búsqueda y Mi Menú.

Fuentes complementarias: [manual oficial](https://asia.canon/en/support/0305055301) y [manual español, opciones de menú](https://www.manualslib.es/manual/1004076/Canon-Eos-C80.html?page=205), [especificaciones de Canon](https://asia.canon/en/pro-imaging/eos-c80/main/product). El firmware no está confirmado. Se conservan limitaciones: matrices completas de formatos, opciones de submenús no desplegados, asignaciones posibles, perfiles CP, red, modos especiales de grabación, análisis de señal y HUD no están reproducidos exhaustivamente; estimación de batería y espacio, no medición. La vista vectorial no es CAD ni ha sido comparada en navegador real. 33 comprobaciones lógicas superadas con DOM simulado. C80 ámbar hasta aprobación del usuario. La FX5 conserva su estado verde y los demás dispositivos permanecen en catálogo.

## Versión 0.10.2 — Fujifilm GFX100 II y Canon verdes

Canon EOS C80 y EOS R5 Mark II: verificación verde autorizada expresamente por el usuario, tanto en el catálogo como en sus páginas dedicadas.

Fujifilm GFX100 II: simulador dedicado en `devices/cameras/fujifilm/gfx-100-ii/`, ámbar mientras se esperan fotografías del cuerpo. Referencias: `100ii_1.mov` y `100ii_2.mov` (637,32 s), muestreo visual de ambos vídeos. 295 entradas incluyendo subajustes y variantes parciales de manual. Menú vertical español, selectores de película, RAW, curva tonal, grano y retícula AF, Q y HUD aproximados, estados de objetivo/tarjetas, captura virtual y favoritos. La parte de vídeo se basa principalmente en el manual y no está verificada por las grabaciones. Firmware sin confirmar. No se simula aún la carcasa, controles físicos ni pantalla superior; tampoco sensor, red real ni todas las combinaciones de vídeo. Fuentes: [calidad de imagen](https://fujifilm-dsc.com/en/manual/gfx100ii/menu_shooting/image_quality_setting/), [vídeo](https://fujifilm-dsc.com/en/manual/gfx100ii/menu_shooting/movie_setting/), [lista de menús](https://app.fujifilm-dsc.com/en/manual/gfx100ii/introduction/menu_list/index.html). 23 comprobaciones lógicas en DOM simulado superadas; no se ha verificado visualmente el navegador ni el despliegue público. No se publican los vídeos originales.

## Versión 0.10.3 — Sony FX3

Simulador dedicado en `devices/cameras/sony/fx3/`, verde según aprobación del usuario. Referencias: `fx3_1.mov` y `fx3_2.mov` (1154,75 s) mediante muestreo visual; seis fotografías IMG_2498–2503 para las seis vistas SVG. No se publican las fotografías, vídeos, números de serie, datos de acceso ni datos de conexión de la unidad. 55 páginas numeradas, 279 entradas incluyendo subajustes y 45 elementos físicos. Preset de referencia: Cine EI, ISO base 800, EI 250, XAVC S-I DCI 4K, 24.00p, 240M 4:2:2 10bit, 1/48, 5600K y s709. Firmware exacto sin confirmar; DCI 24.00p implica versión 3.00 o posterior. Menús Principal1/2, Fn, asignaciones 1–6, control de ventilador, doble ranura, restricciones Log y grabación virtual. Las matrices no-Intra, menús de foto, S&Q, funciones de red, LUT externas, algunos submenús, HUD y posiciones físicas son parciales; no simula señal real ni disparo fotográfico. 26 pruebas lógicas superadas antes del ajuste menor de favoritos, no comprobación visual en navegador ni despliegue. Fuentes complementarias: [ajustes de vídeo Sony](https://helpguide.sony.net/ilc/2210/v1/es/contents/TP1000878421.html), [S&Q](https://helpguide.sony.net/ilc/2210/v1/es/contents/TP1000878249.html). Los demás dispositivos se conservan.

## Versión 0.10.4 — Nikon Z8, firmware C 1.01

Sony FX3: verificación verde confirmada por el usuario el 18/12/2026; ya figuraba como complete en v0.10.3 y se conserva.

Nikon Z8: simulador dedicado en `devices/cameras/nikon/z8/1.01/`, estado ámbar por vídeo de interfaz y sin fotografías del cuerpo. Referencia: vídeo aportado `z8.mov` (18 min 26 s), muestreado visualmente cada diez segundos y más densamente en configuraciones personalizadas, formatos de vídeo y versión del firmware. C 1.01 se lee a 16:05. El menú contiene 445 entradas y subajustes en siete categorías; parte de las listas y operaciones son reconstrucciones de práctica, no una certificación exhaustiva de cada valor. La numeración a1–a14, d1–d19 y f1–f13 se contrasta con la grabación. La categoría g se amplía parcialmente sin asignar a los elementos complementarios numeración de firmwares recientes.

Interfaz educativa independiente y diferenciada del menú propietario, con navegación por categorías y subajustes, búsqueda en español/inglés, bancos A–D independientes, menú i de foto/vídeo personalizable de doce accesos, favoritos (20) y recientes, asignaciones de referencia y estados virtuales de objetivo, batería y ranuras CFexpress/XQD y SD. Simula cambios de códec y una matriz parcial de dimensiones/frecuencias, RAW, disparo, grabación, reproducción, formato y borrado virtuales. No genera archivos multimedia, no simula óptica, señal, calibración, secuencias temporizadas, controles físicos ni conexiones reales. No se introducen ni se publican credenciales o identificadores de la unidad. Las opciones de RAW y formatos adicionales no se comprobaron exhaustivamente en C 1.01; se complementaron con la [guía Nikon](https://onlinemanual.nikonimglib.com/z8/es/) (puede describir firmware posterior). Nada de la grabación original se publica en el repositorio.

Prueba reproducible: `node devices/cameras/nikon/z8/1.01/menu-regression.cjs` (16 comprobaciones de lógica con DOM simulado). La prueba visual local no pudo realizarse por falta del ejecutable Chromium; no se ha verificado el despliegue público. Los demás dispositivos permanecen sin cambios funcionales; versión de cabecera sincronizada.
