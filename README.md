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
`devices/sony-ilce-7rm4.js`: datos separados de la interfaz. Cada fila usa `etiqueta|valor|alternativas`; el tercer campo admite valores separados por punto y coma, ON, @submenú o !aviso, además de acciones internas. Añadir nuevos dispositivos requiere registrar su ficha y adaptar el renderizador cuando su interfaz sea distinta; no se deben mezclar datos de modelos ni firmwares.

`index.html`: catálogo, renderizador, navegación, búsqueda y persistencia.

## Verificación inicial
Prueba de ejecución de JavaScript con DOM simulado: carga de datos, navegación a ISO, edición de formato de archivo, aviso de versión, favoritos y referencias a submenús. Pendiente comprobar visualmente en navegadores reales y validar cada lista/estado contra el equipo.
