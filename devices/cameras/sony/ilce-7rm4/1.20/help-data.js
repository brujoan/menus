/* Descriptions are original summaries; menu labels follow the model's Spanish UI.
   Key = tab/page/row or sub:submenu:row. Unknown restrictions are explicitly unverified. */
window.SONY_HELP = (() => {
const out={};
function page(t,p,items){items.split("\n").forEach((line,i)=>{const [description,keywords="",compat=""]=line.split("|");out[t+"/"+p+"/"+i]={description,keywords,compat}})}
function sub(name,items){items.split("\n").forEach((line,i)=>{const [description,keywords="",compat=""]=line.split("|");out["sub:"+name+":"+i]={description,keywords,compat}})}
page(0,0,`Elige si guardar el negativo digital RAW, la imagen procesada JPEG o ambos.|foto archivo extensión cr3 arw raw jpg jpeg calidad|RAW solo deshabilita calidad y tamaño JPEG; JPEG solo deshabilita tipo RAW.
Determina si el archivo RAW conserva los datos sin compresión o utiliza compresión para reducir el peso.|arw comprimido sin pérdida peso tamaño archivo|Necesita RAW o RAW & JPEG; no se aplica a JPEG.
Controla el grado de compresión JPEG: extrafina conserva más detalle y ocupa más espacio.|jpg calidad compresión fina artefactos|Requiere que el formato incluya JPEG.
Selecciona los megapíxeles de los JPEG.|resolución megapixeles 60 mp tamaño foto|Depende de formato JPEG, relación de aspecto y recorte APS-C.
Cambia las proporciones de la imagen registrada.|aspect ratio cuadrado panorámico 16:9 3:2 formato horizontal vertical|Modifica el tamaño JPEG disponible; el RAW conserva datos de captura según el modo.
Utiliza una zona central del sensor para simular APS-C o Super 35 y reducir el ángulo de visión.|crop recorte sensor full frame s35 factor 1.5 objetivo|Cambia resolución de foto y encuadre; el formato de vídeo puede imponer restricciones.`);
page(0,1,`Resta ruido térmico de exposiciones prolongadas mediante una captura de referencia.|long exposure dark frame ruido nocturna estrellas|No disponible con Toma silenciosa activada.
Ajusta la reducción de ruido en imágenes JPEG de alta sensibilidad.|noise reduction grano iso alto|No se aplica al archivo RAW sin procesar.
Selecciona el espacio de color de las fotografías procesadas.|gamut adobe rgb srgb impresión fotografía color|Afecta principalmente a JPEG y flujo de trabajo de color.
Agrupa las correcciones ópticas de viñeteo, aberración cromática y distorsión.|lens correction lente objetivo viñeta barril`);
page(0,2,`Selecciona disparo único, ráfaga, temporizador o series de variación automática.|drive burst bracketing timer ráfaga autodisparador horquillado secuencia|El simulador lo bloquea en película y S&Q.
Configura el orden y temporización de las series de variación de exposición.|bracket hdr horquillado secuencia ev|Sus efectos se usan al elegir un modo de variación en Modo manejo.
Programa una secuencia automática de fotografías a intervalos.|timelapse time lapse intervalómetro fotogramas|Requiere configurar intervalo y número de capturas; el espacio de tarjeta limita la serie.
Captura varias imágenes RAW desplazando el sensor para combinarlas posteriormente en un ordenador.|pixel shift super resolución 16 4 fotos trípode|Para sujetos quietos; exige un flujo RAW y procesado externo. Restricciones adicionales pendientes.
Recupera una configuración de toma registrada.|preset memoria recall mr|La recuperación desde tarjeta requiere el soporte correspondiente.
Guarda la configuración de toma para recuperarla posteriormente.|preset guardar personalizar mr memoria`);
page(0,3,`Selecciona el soporte donde se guardan o recuperan memorias de ajustes.|sd tarjeta memoria ranura slot|El soporte elegido debe estar disponible para memorias almacenadas en tarjeta.
Registra una combinación de ajustes que puede recuperarse temporalmente mediante una tecla personalizada.|recall custom hold botón ajustes rápidos`);
page(0,4,`Determina si el enfoque se fija una vez, sigue al sujeto o se realiza manualmente.|autofocus af-s af-c af-a dmf mf enfoque manual|Sin objetivo compatible no se puede usar AF.
Establece si la prioridad al disparar en AF-S es confirmar el enfoque, liberar el disparador o equilibrarlos.|prioridad enfoque disparo af single|Se aplica al modo AF-S.
Establece la prioridad de enfoque o disparo durante AF continuo.|prioridad enfoque seguimiento af continuous|Se aplica al modo AF-C.
Define qué parte de la imagen utiliza el sistema de enfoque.|focus area punto zona tracking seguimiento ancho centro|La disponibilidad de áreas depende del modo de enfoque y del objetivo.
Permite seleccionar o mover el punto de enfoque.|focus point joystick punto flexible|Depende del área elegida y del objetivo compatible.
Restringe las áreas de enfoque que aparecen al recorrer las opciones.|focus area limit punto zona`);
page(0,5,`Permite conservar áreas o puntos de enfoque distintos al girar la cámara de horizontal a vertical.|orientación retrato landscape focus point|Relacionado con Área de enfoque.
Enciende una luz de ayuda para enfocar en condiciones oscuras.|luz naranja asistencia autofocus af lamp|Su funcionamiento depende del modo AF y del objetivo.
Configura la detección de caras y ojos para el enfoque automático.|eye af face animal humano retrato|Requiere un modo AF y objetivo compatibles.
Ajusta la sensibilidad del seguimiento ante obstáculos o cambios de sujeto.|tracking sensitivity sujeto fútbol deportes|Se utiliza con enfoque continuo.
Controla el comportamiento del diafragma durante el enfoque automático.|aperture drive ruido prioridad enfoque diafragma|Depende del objetivo compatible.
Permite activar el enfoque automático al pulsar el disparador hasta la mitad.|back button focus af-on medio disparador|Desactivar permite separar enfoque y disparo.`);
page(0,6,`Hace que el AF prepare el enfoque antes de pulsar el disparador.|pre autofocus anticipación consumo|Necesita objetivo compatible.
Inicia el enfoque al acercar el ojo al visor con un accesorio compatible.|eye start viewfinder adaptador|Requiere combinación de objetivo y adaptador compatible.
Habilita el registro de un área de enfoque para recuperarla con un botón.|focus area recall memoria|Relacionado con personalización de teclas.
Elimina la posición de enfoque registrada.|reset focus point borrar memoria|Debe haber un área registrada para que tenga efecto.
Cambia el color del marco que identifica el área de enfoque.|focus box rojo blanco visibilidad
Oculta automáticamente el marco AF después de confirmar el enfoque.|focus box ocultar marco pantalla`);
page(0,7,`Muestra los puntos de enfoque activos durante el seguimiento continuo.|af-c tracking cuadro verde|Tiene efecto en AF continuo.
Visualiza la zona cubierta por los sensores de detección de fase.|phase detection pdaf cobertura|Depende de un objetivo compatible.
Determina si el punto AF salta al lado opuesto al llegar a un borde.|wrap joystick punto flexible
Agrupa la calibración fina del enfoque para combinaciones compatibles con adaptador.|microadjust front back focus calibración|No es un ajuste general para todos los objetivos E.`);
page(0,8,`Aclara u oscurece la exposición respecto a la medida automática.|ev exposición compensation brillo|En M con ISO fijo la compensación no cambia la exposición; la posición del dial físico puede prevalecer.
Define si conservar la compensación de exposición al apagar la cámara.|ev reset memoria
Agrupa sensibilidad ISO, límites y velocidad mínima de obturación automática.|gain sensibilidad asa ruido
Determina cómo se mide la luz en el encuadre.|metering fotómetro puntual matricial spot multi
Da prioridad a caras detectadas al calcular la medición múltiple.|face priority retrato exposición|Se usa con medición Multi.
Vincula la medición puntual al centro o al punto AF compatible.|spot meter focus point|Relevante cuando Modo medición es Puntual.`);
page(0,9,`Selecciona el incremento de ajuste de exposición.|paso tercio medio stop ev
Determina cuándo la media pulsación bloquea la exposición.|ae lock exposición automática ael
Ajusta una corrección de referencia para la medición de exposición.|calibración fotómetro ev offset`);
page(0,10,`Selecciona el comportamiento de sincronización del flash.|flash estrobo cortina rear slow sync|La toma silenciosa impide fotografiar con flash.
Ajusta la potencia relativa de la exposición con flash.|flash compensation ev potencia|No tiene efecto sin flash; incompatible con toma silenciosa.
Decide si la compensación de exposición afecta también al flash.|ambient ambiente exposición flash
Activa el control inalámbrico de flashes compatibles.|wireless flash radio trigger disparador|Requiere equipo compatible; no se usa en toma silenciosa.
Reduce el efecto de ojos rojos con destellos previos.|red eye retrato flash|Requiere flash compatible.
Configura un flash externo compatible desde el cuerpo.|speedlight sony flash externo radio|Requiere accesorio compatible y conexión admitida.`);
page(0,11,`Compensa el color de la iluminación para obtener blancos neutros o un tono intencional.|wb white balance kelvin temperatura color carta gris
Ajusta la preferencia del balance automático entre neutralidad y ambiente cálido.|awb warm tungsteno blanco|Se aplica cuando el balance blanco es automático.
Ajusta el procesamiento de luces y sombras para recuperar detalle tonal.|dynamic range optimizer rango dinámico sombras contraste
Selecciona el aspecto de imagen y parámetros como contraste, saturación y nitidez.|creative style look color perfil
Aplica un tratamiento artístico a la imagen procesada.|filtro efecto creativo blanco negro color pop|RAW y toma silenciosa restringen esta función.
Configura la curva tonal y reproducción de color de los perfiles PP.|picture profile slog s-log2 s-log3 hlg gamma lut cine log grading`);
page(0,12,`Mantiene el balance automático durante una serie o media pulsación para evitar cambios de color.|awb lock ráfaga continuidad color|Requiere balance automático.`);
page(0,13,`Amplía la vista de una zona para comprobar el enfoque con precisión.|focus magnifier zoom enfoque lupa
Define cuánto tiempo permanece activa la ampliación de enfoque.|lupa temporizador magnification
Selecciona la ampliación inicial para la ayuda de enfoque en foto.|zoom lupa inicial
Permite utilizar AF durante la ampliación de enfoque cuando es compatible.|focus magnifier autofocus|Depende del modo AF y objetivo.
Amplía automáticamente la vista cuando se acciona el enfoque manual.|mf assist lupa anillo|Necesita un objetivo que comunique el movimiento de enfoque.
Configura el resaltado de contornos que parecen enfocados.|focus peaking contornos color enfoque manual`);
page(0,14,`Sincroniza la toma con el ciclo de determinadas luces artificiales para reducir variaciones de brillo.|anti flicker parpadeo bandas fluorescente 50hz 60hz
Registra caras para que la cámara pueda reconocer sujetos prioritarios.|face registration retrato reconocimiento
Da preferencia a rostros previamente registrados al detectar caras.|face priority registro|Requiere rostros registrados.`);
page(1,0,`Elige el control automático o manual de exposición al grabar películas.|video modo p a s m manual shutter aperture|Solo al seleccionar Película.
Elige el modo de exposición para cámara lenta y rápida.|slow quick exposición s&q|Solo al seleccionar S&Q.
Selecciona el sistema de archivo y resolución de vídeo.|codec xavc s 4k hd avchd resolución 2160 1080 formato video|Determina las opciones de Grabar ajuste y proxy.
Selecciona cadencia y bitrate de la grabación de vídeo.|fps frame rate 25p 50p 100p 24p 30p 60p 120p bitrate mbps|Depende de Formato archivo de película y Selector NTSC/PAL.
Configura la frecuencia de captura y reproducción de cámara lenta o rápida.|slow motion fast motion cámara lenta s&q fps
Graba una copia de menor tamaño para facilitar edición y transferencia.|proxy offline montaje archivos ligeros|Limitado por formato, cadencia y S&Q; las combinaciones admitidas dependen del modo.`);
page(1,1,`Ajusta la velocidad de transición del enfoque automático en vídeo.|rack focus transición enfoque rapidez cine
Ajusta la reacción del AF de vídeo ante cambios de sujeto.|tracking response seguimiento vídeo
Permite reducir automáticamente la velocidad de obturación con poca luz durante vídeo.|slow shutter baja luz exposición|Su efecto depende del modo de exposición.
Ajusta la magnificación inicial de la ayuda de enfoque de vídeo.|lupa focus magnifier
Determina si se registra sonido junto con la película.|audio micrófono mute grabación|S&Q no registra sonido.
Regula el nivel de entrada de audio de la grabación.|gain mic volumen db ganancia clipping|Requiere grabación de sonido y un modo de película compatible.`);
page(1,2,`Muestra u oculta los medidores de audio en pantalla.|vu meter barras db audio
Selecciona la sincronización de escucha del audio monitorizado.|auriculares headphones latency delay
Reduce ruido de viento captado por el micrófono integrado.|wind filter low cut audio viento
Muestra guías de encuadre durante vídeo.|frame guides safe area marcadores
Configura centro, aspecto y áreas de seguridad de las guías.|marcadores 2.35 16:9 safe area
Determina cómo se controla una luz de vídeo compatible.|video light zapata accesorio alimentación`);
page(1,3,`Permite iniciar o detener vídeo mediante el disparador cuando corresponde.|shutter rec botón grabar película`);
page(1,4,`Selecciona captura electrónica silenciosa. Desactivar recupera el obturador con cortina mecánica; para ambas cortinas mecánicas desactiva también e-Prim. cortin. obtur.|obturador mecánico electrónico mechanical shutter silent shooting rolling shutter sin ruido|En P/A/S/M. Activar impide flash, efecto de foto, RR Exp.Larga y primera cortina electrónica; no admite BULB.
Usa una primera cortina electrónica con cierre mecánico para reducir retardo y vibración. Desactivar utiliza las dos cortinas mecánicas si Toma silenciosa está desactivada.|efcs electronic front curtain obturador mecánico primera cortina bokeh|Bloqueado con Toma silenciosa activada.
Permite accionar el disparador cuando no se reconoce un objetivo.|release without lens adaptador lente manual
Permite tomar fotos sin tarjeta; no se guardan las imágenes.|release without card sd demo disparo
Activa la estabilización para compensar movimiento de cámara.|ibis estabilizador sensor estabilización shake oss
Configura el control automático o manual de la estabilización y la focal.|focal ibis lente manual steady shot`);
page(1,5,`Amplía digitalmente la imagen según el ajuste de zoom permitido.|digital zoom clear image zoom teleobjetivo|RAW restringe el zoom no óptico de foto.
Selecciona zoom óptico, ampliación de imagen clara o digital.|clear image zoom optical digital|RAW restringe las alternativas no ópticas en foto.
Invierte el sentido de giro del anillo de zoom compatible.|power zoom lens giro focal|Requiere objetivo compatible.`);
page(1,6,`Selecciona los modos de información que recorre el botón DISP.|display hud histograma nivel monitor visor
Cambia la salida de imagen entre visor electrónico y pantalla trasera.|evf lcd sensor ocular
Ajusta la frecuencia de actualización del visor.|evf refresh rate 60 120 fps
Agrupa la activación y umbral del patrón de cebra para evaluar brillo.|zebra exposición altas luces ire
Superpone líneas para ayudar a componer y alinear la imagen.|grid thirds tercios cuadrícula
Muestra indicaciones gráficas de los cambios de exposición.|exposure guide apertura velocidad`);
page(1,7,`Previsualiza o ignora el efecto de los ajustes de exposición y color en la imagen en directo.|live view simulation exposición flash estudio
Controla cuándo aparece la indicación de duración de captura continua.|burst buffer ráfaga indicador
Muestra la foto recién tomada durante el tiempo elegido.|auto review preview revisión`);
page(1,8,`Asigna funciones a botones personalizados para fotografía.|custom key c1 c2 c3 af-on
Asigna funciones a botones personalizados para vídeo.|custom key c1 c2 c3 movie
Asigna funciones a botones personalizados en reproducción.|custom key playback
Personaliza las funciones disponibles al pulsar Fn.|function quick menu menú rápido
Configura funciones temporales de los diales.|my dial rueda personalizado
Intercambia qué dial controla abertura y velocidad.|av tv aperture shutter dial`);
page(1,9,`Invierte el sentido de cambio de abertura y velocidad en los diales.|dial rotation dirección
Permite compensar exposición desde un dial compatible con la configuración física.|ev compensation wheel
Selecciona la función del anillo multifunción de un objetivo compatible.|lens ring focus crop apsc
Elige la función que realiza una pulsación táctil.|touch focus tracking pantalla|Requiere operación táctil habilitada para funcionar.
Decide cuándo puede utilizarse el botón MOVIE.|rec botón grabación
Bloquea ruedas o mandos para evitar cambios accidentales.|lock controles joystick`);
page(1,10,`Activa o silencia los pitidos de funcionamiento, enfoque y temporizador.|beep sonido señal silencio mute`);
page(2,0,`Envía imágenes a un teléfono compatible mediante conexión inalámbrica.|smartphone transfer wifi móvil
Envía imágenes a un ordenador por conexión configurada.|wifi pc transfer|Necesita archivos en tarjeta y conexión.
Configura el envío de archivos a un servidor FTP.|ftp ethernet wifi servidor transferencia
Visualiza imágenes en un televisor compatible mediante red.|tv wireless playback
Configura el control remoto desde el teléfono.|remote smartphone imaging edge móvil|PC remoto activado puede impedir esta función.
Configura captura conectada y destino de archivos desde ordenador.|tethering imaging edge pc usb wifi remote`);
page(2,1,`Deshabilita comunicaciones inalámbricas para uso en vuelo o entornos restringidos.|airplane wifi bluetooth radio
Configura conexión Wi-Fi y puntos de acceso.|ssid wlan wps red
Agrupa controles de conexión Bluetooth.|bluetooth pairing emparejar
Vincula información de ubicación del móvil a fotografías.|gps geotag ubicación|Requiere conexión y permisos del móvil.
Habilita el mando Bluetooth compatible.|remote control bluetooth disparador
Modifica el nombre con el que aparece la cámara en conexiones.|device name red bluetooth`);
page(2,2,`Importa un certificado raíz para conexiones seguras admitidas.|ssl tls certificado ftp
Configura protección IPsec para comunicaciones compatibles.|network security cifrado vpn
Restaura la configuración de red.|reset wifi bluetooth conexiones`);
page(3,0,`Marca imágenes para impedir el borrado normal.|protect lock proteger|Requiere tarjeta e imágenes.
Cambia la orientación de presentación de una imagen.|rotate girar vertical|Requiere tarjeta e imágenes.
Elimina imágenes seleccionadas del soporte.|delete borrar eliminar|Requiere tarjeta e imágenes; protección puede impedir borrar.
Asigna una puntuación a imágenes compatibles.|rating estrellas seleccionar|Requiere tarjeta e imágenes.
Configura la valoración que puede asignarse desde una tecla.|rating custom key estrellas
Marca imágenes compatibles para impresión DPOF.|print imprimir dpof|Requiere tarjeta e imágenes.`);
page(3,1,`Copia imágenes del soporte seleccionado al otro.|copy backup duplicar|Necesita soportes adecuados y archivos.
Extrae una imagen fija de una película compatible.|frame grab still captura fotograma|Necesita película compatible.
Amplía una imagen reproducida para examinar detalle.|playback zoom lupa|Requiere tarjeta e imágenes.
Define el nivel inicial de ampliación al revisar una foto.|zoom initial lupa
Define si la ampliación comienza en centro o posición enfocada.|zoom focus punto
Reproduce secuencias de fotos tomadas a intervalos.|timelapse preview|Requiere secuencia registrada.`);
page(3,2,`Ajusta la velocidad de reproducción de una secuencia de intervalos.|timelapse playback fps
Reproduce automáticamente imágenes como presentación.|slideshow diapositivas|Requiere tarjeta e imágenes.
Selecciona la tarjeta desde la que se muestran imágenes.|playback slot sd ranura
Selecciona la vista de archivos para reproducción.|carpetas fecha vídeo foto|Requiere tarjeta e imágenes.
Muestra varias miniaturas de imágenes a la vez.|thumbnails grid índice|Requiere tarjeta e imágenes.
Agrupa series compatibles en la vista de reproducción.|burst group ráfaga`);
page(3,3,`Determina cómo se orientan las imágenes durante la revisión.|auto rotate portrait
Configura el dial y criterio de salto entre imágenes.|image jump navegar fecha dial`);
page(4,0,`Regula el brillo de la pantalla LCD.|lcd brightness luminosidad
Regula el brillo del visor electrónico.|evf brightness luminosidad
Modifica la tonalidad del visor electrónico.|evf white balance color
Convierte la representación de ciertas curvas gamma para facilitar el monitoreo.|gamma display assist slog hlg lut monitor|No cambia por sí mismo el archivo grabado.
Ajusta el volumen de reproducción de sonido.|speaker volumen audio
Define la opción inicialmente seleccionada al confirmar borrado.|delete confirmation seguridad`);
page(4,1,`Selecciona calidad de visualización frente a consumo de energía.|display quality batería
Determina cuánto tarda en entrar en ahorro de energía.|sleep standby apagado
Ajusta el criterio de apagado por temperatura.|overheat calentamiento thermal
Cambia el sistema de frecuencias de vídeo PAL/NTSC.|25 50 100 24 30 60 120 hz fps región|Cambia las opciones de Grabar ajuste y S&Q.
Prepara o ejecuta la limpieza del sensor según el procedimiento de la cámara.|sensor dust polvo limpieza
Habilita la interacción con la pantalla táctil.|touch screen táctil`);
page(4,2,`Selecciona si utilizar pantalla táctil, almohadilla de enfoque con visor o ambas.|touchpad touch screen evf|Requiere Operación táctil para funcionar.
Configura el área y comportamiento del panel táctil usado con visor.|touchpad focus joystick|Relacionado con pantalla/almohadilla táctil.
Activa la reproducción demostrativa de películas compatibles.|demo
Configura timecode y user bits para identificar y sincronizar material.|tc ub timecode time code sincronización
Habilita el control mediante mando infrarrojo compatible.|infrared ir remote disparador
Agrupa salida de vídeo, información y control HDMI.|hdmi salida monitor externo grabador clean feed`);
page(4,3,`Configura la salida de películas 4K hacia un dispositivo externo compatible.|4k hdmi recorder atomos|Depende de formato y conexión HDMI.
Selecciona el modo de conexión USB al ordenador o accesorio.|usb mass storage mtp pc remote tethering
Ajusta la compatibilidad de unidades lógicas en conexión USB.|usb lun almacenamiento
Permite alimentar la cámara mediante USB en condiciones compatibles.|power bank alimentación carga
Selecciona el idioma de la interfaz.|language español english
Ajusta fecha, hora y formato de calendario.|clock reloj timestamp`);
page(4,4,`Selecciona zona geográfica y horaria.|timezone región
Gestiona metadatos IPTC compatibles para fotografía profesional.|metadata prensa autor caption
Agrupa los datos de autor y derechos inscritos en fotografías.|copyright fotógrafo autor metadata
Incorpora el número de serie de la cámara a metadatos compatibles.|serial number exif
Borra y prepara una tarjeta para uso en cámara.|format sd inicializar borrar|Requiere tarjeta disponible; elimina sus archivos.
Configura prioridad de ranura, distribución de archivos y cambio automático.|dual slot relay backup raw jpeg tarjeta memoria`);
page(4,5,`Gestiona numeración, nombres y carpetas de fotografías.|filename folder dsc
Configura nombres y numeración de archivos de película.|clip name reel número
Intenta reparar la base de datos de imágenes de una tarjeta.|recover database reparar sd|Requiere tarjeta.
Muestra información del espacio y capacidad de grabación del soporte.|sd remaining capacidad tiempo fotos|Requiere tarjeta.
Muestra la versión de firmware del cuerpo y accesorios compatibles.|firmware software actualización modelo
`.trimEnd());
page(4,6,`Guarda o recupera configuraciones de cámara mediante tarjeta.|backup settings export import|Requiere soporte compatible.
Agrupa los procedimientos de restablecimiento de ajustes.|factory reset inicializar restaurar`);
page(5,0,`Agrega un ajuste a la lista de acceso personal.|favorito bookmark
Cambia la posición de elementos de Mi Menú.|orden favoritos
Quita una función de Mi Menú sin cambiar su valor.|remove favorite
Elimina una página de favoritos.|delete page
Vacía el contenido de Mi Menú.|clear favorites
Hace que Mi Menú se muestre al abrir el menú cuando está configurado.|default menu favoritos`);
sub("Compensac. objetivo",`Corrige el oscurecimiento en las esquinas de objetivos compatibles.|viñeteo shading
Corrige franjas de color producidas por aberración cromática.|chromatic aberration purple fringing
Corrige curvatura geométrica de líneas rectas.|distorsión barrel pincushion`);
sub("Func. capt. interv.",`Habilita la secuencia de fotografías a intervalos.|timelapse
Define la espera antes de la primera fotografía.|delay inicio
Define el tiempo entre fotografías.|intervalómetro segundos
Define cuántas fotografías componen la serie.|frame count
Regula la adaptación de la exposición automática entre capturas.|ae flicker transición`);
sub("Micro ajuste AF",`Habilita la calibración de enfoque para adaptadores compatibles.|af microadjust
Aplica la corrección fina de enfoque.|front focus back focus|Requiere calibración habilitada.
Borra las correcciones guardadas.|reset calibración`);
sub("Ajuste ISO",`Ajusta sensibilidad de imagen o selección automática.|asa ganancia ruido exposición
Limita los valores seleccionables de sensibilidad.|iso min max
Determina la velocidad mínima preferida al utilizar ISO AUTO.|minimum shutter auto iso velocidad|Se utiliza con ISO AUTO en modos compatibles.`);
sub("Ajuste de resalte",`Muestra contornos resaltados para ayudar a enfocar.|focus peaking manual
Ajusta la intensidad del resaltado.|peaking low mid high|Tiene efecto si Visualización resalte está activada.
Selecciona el color del resaltado.|peaking rojo amarillo blanco azul|Tiene efecto si Visualización resalte está activada.`);
sub("Registro de rostros",`Registra una cara nueva.|face detection
Ordena los rostros registrados por prioridad.|face priority
Elimina un rostro registrado.|delete face
Elimina todos los registros faciales.|reset face`);
sub("Aj. cám. len+ráp",`Selecciona los fotogramas por segundo del archivo final S&Q.|fps playback slow motion|Depende de PAL/NTSC.
Selecciona los fotogramas capturados por segundo para crear cámara lenta o rápida.|capture fps slow motion timelapse|Depende de PAL/NTSC y Grabar ajuste de S&Q.`);
sub("Ajustes marcador",`Muestra una referencia en el centro.|center crosshair
Muestra guías de proporción de imagen.|aspect ratio cinema
Muestra los márgenes de seguridad.|safe area title action
Muestra guías para composición.|frame guide`);
sub("Ajustes SteadyShot",`Selecciona cómo se obtiene la distancia focal para estabilización.|ibis focal auto manual
Indica manualmente la distancia focal del objetivo.|mm lente adaptada|Se usa con adaptación manual.`);
sub("Botón DISP",`Configura los modos DISP del monitor trasero.|lcd hud
Configura los modos DISP del visor.|evf hud`);
sub("Ajuste de cebra",`Activa las bandas que indican regiones con luminancia determinada.|zebra clipping
Selecciona el umbral de luminancia o ajuste personalizado.|ire exposición piel blancos|Su efecto visual requiere cebra activada.`);
sub("Func. transfer. FTP",`Habilita el envío mediante FTP.|file transfer
Configura dirección, credenciales y opciones de servidor FTP.|host server login
Selecciona qué tipo de archivo enviar cuando se capturan RAW y JPEG.|arw jpg`);
sub("Función PC remoto",`Habilita el control de cámara desde ordenador.|tether remote imaging edge
Selecciona la conexión por USB o Wi-Fi.|connection usb wireless
Determina dónde se guardan las fotografías en captura conectada.|save destination pc camera`);
sub("Ajustes Bluetooth",`Habilita comunicación Bluetooth.|wireless bt
Inicia emparejamiento con otro dispositivo.|pairing|Requiere Bluetooth.
Muestra dirección identificadora del dispositivo.|mac address`);
sub("Ajuste salto imagen",`Elige el dial usado para saltar imágenes.|wheel
Selecciona cuántas imágenes o qué grupos se saltan.|jump playback`);
sub("Ajustes HDMI",`Selecciona resolución de salida HDMI.|1080p 2160p monitor externo
Incluye u oculta los indicadores de cámara en la señal HDMI.|clean hdmi señal limpia overlays hud
Incluye código de tiempo en la señal HDMI compatible.|tc timecode
Permite enviar órdenes de inicio y parada al grabador compatible.|rec trigger atomos
Permite control mediante HDMI con dispositivos compatibles.|cec tv remote`);
sub("Inform. de copyright",`Activa la inscripción de datos de derechos en archivos.|metadata exif
Introduce el nombre del fotógrafo.|author creator
Introduce el titular de derechos.|rights copyright
Muestra los datos de derechos configurados.|metadata`);
sub("Aj. archiv./carpet.",`Selecciona si continúa o reinicia la numeración de fotos.|dsc counter
Define el prefijo del nombre de fotografía.|filename
Elige carpeta de grabación.|folder sd
Crea una carpeta nueva en la tarjeta.|directory
Determina si el nombre de carpeta usa el formato estándar o fecha.|date folder`);
sub("Ajustes archivo",`Determina la numeración de clips de vídeo.|clip counter
Reinicia el contador de número de serie de clips.|reset
Selecciona la estructura de nombres de vídeo.|filename format
Configura el texto de título usado para nombres de clips.|clip title`);
sub("Restablecer ajuste",`Restaura ajustes de toma a sus valores iniciales.|reset camera settings
Restaura una gama más amplia de ajustes de cámara.|factory reset`);
sub("Ajustes soport. grab.",`Selecciona la ranura preferida de grabación.|sd slot priority
Define si grabar en una tarjeta, simultáneamente o separar formatos.|backup dual slot raw jpeg foto vídeo|Los modos simultáneos requieren dos tarjetas; separación RAW/JPEG requiere ese formato para su efecto completo.
Permite pasar automáticamente al otro soporte cuando corresponde.|relay auto switch sd`);
sub("Ajustes de Variación",`Configura la demora previa de una serie de variación.|bracketing self timer
Define el orden de exposiciones de una serie.|bracket ev order`);
sub("Ajust. AF cara/ojos",`Da prioridad a rostros y ojos al enfocar.|eye af face
Elige si detectar humanos o animales.|animal eye af humano
Selecciona el ojo preferido para detección.|left right eye
Muestra los marcos de detección facial.|face box`);
sub("Ctrl con smartphone",`Permite control remoto desde teléfono.|remote mobile|Puede estar restringido por PC remoto.
Configura la conexión con el teléfono.|wifi pairing`);
const displays=["Superpone escalas gráficas de exposición.","Muestra los principales indicadores de toma.","Oculta la mayoría de los indicadores.","Muestra un gráfico de distribución de luminancia.","Muestra inclinación y nivel de cámara.","Presenta información de toma para uso con visor.","Apaga la presentación del monitor."];
for(const n of ["DISP Monitor","DISP Visor"])displays.slice(0,n==="DISP Monitor"?7:5).forEach((description,i)=>out["sub:"+n+":"+i]={description,keywords:"display hud pantalla visor "+["gráfico","info","limpio","histograma","nivel horizonte","visor","apagado"][i],compat:"Habilita esta vista en el ciclo de DISP."});
return out;
})();