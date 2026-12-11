/* Spanish video menu observed in r5mk2_1/2/3.mov; photo tab structure from Canon C017 manual. Unobserved choices deliberately partial. */
window.R5Data=(()=>{
const rows={},pages={movie:[],photo:[],common:[]};
function page(mode,tab,title,lines){let ids=[];for(const line of lines.trim().split("\n")){let [id,label,initial="",choices="",description="",rule=""]=line.split("|");if(!id)continue;if(!rows[id])rows[id]={id,label,initial,options:choices?choices.split(";"):[],description:description||"Consulta el manual de Canon para la función y sus condiciones.",rule};ids.push(id)}pages[mode].push({tab,title,ids})}
const m=(t,s)=>page("movie",0,t,s),p=(t,s)=>page("photo",0,t,s),g=(tab,t,s)=>page("common",tab,t,s);
m("Cal./tamaño img",`sizevideo|Tamaño de vídeo|4K U 25.00P LGOP|4K D 25.00P LGOP;4K U 25.00P LGOP;FHD 25.00P LGOP;4K U 50.00P LGOP;4K D 50.00P LGOP|Resolución, frecuencia y compresión. Combinaciones observadas y selección parcial.|idle
hfr|Alta velocidad fps|Desac.|Desac.;Activ.|Grabación de alta velocidad, dependiente del formato.|idle
codec|Form. grab. prin.|XF-AVC S YCC422 10bit|RAW;XF-HEVC S YCC422 10bit;XF-HEVC S YCC420 10bit;XF-AVC S YCC422 10bit;XF-AVC S YCC420 8bit|Formato principal de grabación; RAW requiere soporte apropiado.|idle
crop|Recorte de vídeo|Desac.|Desac.;Activ.|Reduce el área de lectura del sensor.|idle
dual|Toma dual (fotos y vídeo)|OFF|OFF;ON|Permite toma dual en combinaciones compatibles.|idle`);
m("Aj. grab. sonido",`sound|Grabación sonido|On|On;Off|Activa la captura de audio.
audiofmt|Formato de audio|AAC/16bit/2CH|LPCM/24bit/4CH;AAC/16bit/2CH|Formato y canales de audio.|sound
audio|Ajustes de audio||@micmode;@miclevel;@wind;@extmic;@shoeaudio|Configura las entradas y los niveles de sonido.|sound
audiostatus|Estado de audio|||Muestra el estado de canales; no hay entrada de audio real.`);
m("Exposición",`ev|Comp. exposición|0|-3;-2;-1;0;+1;+2;+3|Compensación de exposición.
isosettings|Ajustes de sensibilidad ISO||@iso;@isomin;@isomax;@autoiso;@autoisoh|Sensibilidad ISO y límites automáticos.
hfanti|Toma HF antiparpadeo|Desac.|Desac.;Activ.|Ajuste para fuentes de luz de alta frecuencia.
avstep|Av Incr. 1/8 punto|Desac.|Desac.;Activ.|Incrementos finos de abertura en vídeo.
slowshutter|Obturador lento auto|Desac.|Desac.;Activ.|Permite una obturación más lenta en modos automáticos.
aeaf|Detectar prioridad AE en AF|OFF|OFF;ON|Prioriza exposición de sujetos detectados.`);
m("Color/tono/Rango dinámico",`cp|Imagen personal.|C2|@cpon;@cpfile;@cpedit;@cpsave;@cpstatus|Configura imagen personalizada, Canon Log y espacio cromático.
picture|Estilo imagen|Estándar|Auto;Estándar;Retrato;Paisaje;Detalle fino;Neutro;Fiel;Monocromo|Procesamiento de color y contraste.|cp
clarity|Claridad|0|-3;-2;-1;0;+1;+2;+3|Ajusta el contraste local.|cp
hdr|Disparo HDR (PQ)|OFF|OFF;ON|Activa HDR PQ.|cp
hdrmovie|Modo de vídeo HDR|OFF|OFF;ON|Vídeo de alto rango dinámico.|cp
alo|Luminosidad Automática|OFF|OFF;Bajo;Estándar;Alto|Optimización tonal.|cp
htp|Prioridad tonos altas luces|OFF|OFF;D+;D+2|Prioridad de altas luces.|cp`);
m("Balance blancos/Correc. calidad",`wb|Bal. Blancos|K 5000|AWB;Luz día;Sombra;Nublado;Tungsteno;Fluorescente;Flash;Personal;K 3200;K 4300;K 5000;K 5600;K 6500|Balance de blancos.
customwb|Aj. WB personal||@wbslot;@wbimage;@wbname|Registro de referencia de blancos.
wbshift|Corrección WB|0,0|-3,0;-2,0;-1,0;0,0;1,0;2,0;3,0|Desplazamiento cromático parcial.
lenscorr|Corrección aberración obj.||@peripheral;@distort;@breathing;@chromatic;@diffraction|Correcciones ópticas.|lens
highnr|Reducc. ruido alta sens. ISO|Estándar|Desac.;Bajo;Estándar;Alto|Reducción de ruido de alta sensibilidad.|cp`);
m("Tomas varias",`prerec|Ajuste pregrabación|OFF|OFF;ON|Conserva vídeo anterior al inicio de REC.
timelapse|Vídeo time-lapse|Desac.|Desac.;Activ.|Graba secuencias a intervalos.`);
m("Control obturador/Toma asistida",`movtimer|Autodispar. vídeo|Off|Off;2 s;10 s|Retarda el inicio de vídeo.
tally|Luz Tally|Off|Off;On|Indicador frontal de grabación.
is|Modo IS (Estabiliz. imagen)||@isbody;@isdigital;@focal|Estabilización de imagen y distancia focal.
level|Nivel auto|Desac.|Desac.;Activ.|Compensación de inclinación.
qcustom|Person. controles rápidos|||Personalización de pantalla Q; editor pendiente.
meteringtime|Temp. medición|8 seg.|4 seg.;8 seg.;16 seg.;30 seg.|Tiempo de medición.`);
m("Toma asistida",`metadata|Metadatos||@metamovie;@reel;@clipname|Identificación de clips; datos de práctica.
tc|Código de tiempo||@tcrun;@tcstart;@tcset;@tcdisplay;@tchdmi|Contador temporal del vídeo.
hdrassist|Ayuda visual. HDR/C.Log||@viewassist;@hdmiassist|Transformación de monitorización.
falsecolor|Ajustes color falso|Off|Off;On|Colores de referencia de exposición.
zebra|Ajustes cebra||@zebraon;@zebralevel|Aviso de nivel de luminancia.`);
m("Toma asistida",`display|Vista inf. disparo||@screeninfo;@grid;@histogram;@histosize;@aspectmarker;@lensinfo|Indicadores de la pantalla.
quicklayout|Pantalla Ctrl ráp.|Visual. 1|Visual. 1;Visual. 2|Distribución del control rápido.
vf|Formato visual. VF|1|1;2|Formato del visor.
flip|Pant. girada|On|On;Off|Orientación de pantalla.`);
m("Toma asistida/HDMI",`overheat|Descon. auto temp.|Estándar|Estándar;Alta|Política de protección térmica.
standby|Standby: Baja res|On|On;Off|Reduce resolución en espera.
warning|Guía de aviso de apagado|ON|OFF;ON|Muestra aviso térmico.
hdmi|Visualización HDMI|LCD + HDMI|LCD + HDMI;HDMI|Destino de salida.
hdmiraw|Salida HDMI RAW|Off|Off;On|Salida RAW externa.|idle
hdmigamut|Gama salida HDMI de C. Log|Full|Full;Limited|Rango de la señal HDMI.`);
p("Cal./tamaño img",`quality|Calidad|JPEG L|JPEG L;JPEG M;JPEG S;RAW;C-RAW;RAW + JPEG L|Calidad de fotografía.
imagetype|Tipo/tam. img|JPEG|JPEG;HEIF|Tipo de imagen procesada.
dualraw|Dual Pixel RAW|Desac.|Desac.;Activ.|Datos adicionales Dual Pixel.
aspect|Recorte/formato|3:2|3:2;1,6x;1:1;4:3;16:9|Área de imagen.`);
p("Exposición",`ev|Comp. Exp./AEB|
isosettings|Ajustes de sensibilidad ISO|
anti|Antiparpadeo|Desac.|Desac.;Activ.|Reduce variación de luz.
hfanti|Toma HF antiparpadeo|
flash|Control del flash externo|||Ajustes del Speedlite conectado.
meter|Modo de medición|Evaluativa|Evaluativa;Parcial;Puntual;Promediada pond. centro|Medición de exposición.
aeaf|Detectar prioridad AE en AF|`);
p("Color/tono/Rango dinámico",`picture|Estilo imagen|
color|Espacio color|sRGB|sRGB;Adobe RGB|Espacio de color de foto.
clarity|Claridad|
hdr|Disparo HDR (PQ)|
alo|Luminosidad Automática|
htp|Prioridad tonos altas luces|`);
p("Balance blancos/Correc. calidad",`wb|Bal. Blancos|
customwb|Aj. WB personal|
wbshift|Despl./Sec. WB|
lenscorr|Corrección aberración obj.|
longnr|Red. ruido en largas expo.|Off|Off;Auto;On|Reducción de ruido térmico.
highnr|Reducc. ruido alta sens. ISO|
dust|Datos eliminación del polvo|||Datos para corrección de polvo.`);
p("Tomas varias",`multi|Exp. múltiple|Desac.|Desac.;Activ.|Combina exposiciones.
bracket|Ahorq. de enfoque|Desac.|Desac.;Activ.|Secuencia de distancias de enfoque.`);
p("Control obturador",`drive|Modo de avance|Único|Único;Continuo alta +;Continuo alta;Continuo baja;Autodispar. 10 s;Autodispar. 2 s|Cadencia de foto.
prephoto|Disparo precont.|Off|Off;On|Captura anterior al disparo.
interval|Intervalómetro|Desac.|Desac.;Activ.|Fotografía por intervalos.
bulb|Temporizador bulb|Desac.|Desac.;Activ.|Temporización de exposición larga.
silent|Función obtur. silencioso|Off|Off;On|Activa disparo silencioso.
shuttype|Modo de obturador|Mecánico|Mecánico;Elec. 1.ª cortina;Electrónico|Selecciona obturación.
nocard|Disparar sin tarjeta|Desac.|Desac.;Activ.|Permite disparar sin almacenar foto.`);
p("Toma asistida",`is|Modo IS (Estabiliz. imagen)|
qcustom|Person. controles rápidos|
meteringtime|Temp. medición|`);
p("Toma asistida",`review|Revisión imag.|2 seg.|Off;2 seg.;4 seg.;8 seg.;Retención|Duración de revisión.
highdisplay|Visualización alta velocidad|Off|Off;On|Visualización de ráfaga.
blackout|Visualización sin Blackout|Off|Off;On|Visualización sin oscurecimiento en condiciones compatibles.
simdisplay|Simulación visualización|Exposición|Exposición;Exposición+PDC;Desac.|Previsualiza exposición.
ovf|Asist. vis. sim. VO|Off|Off;On|Asistencia de visor.
hdrassist|Ayuda visual. HDR/C.Log|`);
p("Toma asistida",`display|Vista inf. disparo|
refresh|Veloc. fotog. vis. aju.|Suave|Suave;Ahorro energía|Frecuencia de pantalla.
vf|Formato visual. VF|
flip|Pant. girada|
overheat|Descon. auto temp.|`);
page("movie",1,"Operación/área AF",`servo|AF servo vídeo|Activ.|Desac.;Activ.|Enfoque continuo en vídeo.|lens
area|Área AF|AF 1 punto|AF puntual;AF 1 punto;Ampliar área AF;Zona AF flexible 1;Zona AF flexible 2;Zona AF flexible 3;Área AF completa|Selección del área AF.|lens`);
page("photo",1,"Operación/área AF",`af|Operación AF|One-Shot|One-Shot;Servo AF|Enfoque simple o continuo.|lens
area|Área AF|`);
g(1,"Detección/seguimiento",`subject|Sujeto a detectar|Personas|Auto;Personas;Animales;Vehículos;Ninguno|Tipo de sujeto.
eyes|Detección ojos|Auto|Desac.;Auto;Ojo derecho;Ojo izquierdo|Prioridad ocular.
tracking|Seguimiento del sujeto|On|On;Off|Seguimiento de sujeto.
switchsubject|Cambio sujeto seguido|0|0;1;2|Persistencia de seguimiento.`);
g(1,"Características AF servo",`afspeed|Velocidad AF servo vídeo|0|-7;-6;-5;-4;-3;-2;-1;0;1;2|Transición de enfoque.|lens
afshift|Sensib. seg. AF servo vídeo|-2|-3;-2;-1;0;+1;+2;+3|Sensibilidad de cambio de enfoque.|lens`);
g(1,"Ajustes AF",`limitarea|Limitar áreas AF|||Selección múltiple de áreas.
limitsubject|Limitar sujeto a detectar|||Selección múltiple de sujetos.`);
g(1,"Enfoque manual",`peaking|Ajuste valor máximo MF||@peakon;@peaklevel;@peakcolor|Resalte de enfoque manual.
guide|Guía de enfoque|Off|Off;On|Guía de enfoque.
mf|MF con objetivo electrónico|Desac.|Desac.;Activ.|Enfoque manual electrónico.|lens`);
g(2,"Operaciones con imágenes",`protect|Proteger imágenes|||Protección de imágenes.|card
erase|Borrar img.| |Ejecutar;Cancelar|Elimina captura virtual.|card
rotate|Girar fotos|||Giro de fotografía.|card
movorientation|Cambiar info. giro vídeo|||Orientación de vídeo.|card
rating|Clasificación|0|0;1;2;3;4;5|Clasificación de imagen.|card
protecttransfer|Proteger al ajustar clasif.|OFF|OFF;ON|Protección de clasificadas.`);
g(2,"Procesado de imagen",`rawprocess|Procesado de imagen RAW|||Procesado RAW; sin imagen real.|card
cloudraw|Procesado RAW en cámara/nube|||Procesado de RAW.|card
resize|Cambiar tamaño|||Cambia tamaño.|card
trim|Recortar|||Recorte.|card
convert|Conversión HEIF→JPEG|||Conversión de formato.|card`);
g(2,"Visualización",`magnification|Ampliación (aprox.)|2x|1x;2x;4x;8x;10x;Tamaño real;Como última|Ampliación de reproducción.
slide|Presentación de diapositivas|||Presentación de imágenes.|card
jump|Salto imág. con dial|10|1;10;100|Salto de imágenes.
playinfo|Visualiz. info. reproducción|||Configura pantallas de reproducción.
highlight|Aviso altas luces|Desac.|Desac.;Activ.|Aviso de altas luces.
afpoint|Repr. punto AF|Desac.|Desac.;Activ.|Punto AF.
playgrid|Retícula repr.|Off|Off;3x3;6x4|Retícula.
histplay|Histograma|Luminosidad|Luminosidad;RGB|Tipo de histograma.
playtimer|Dur. reprod.|8 seg.|4 seg.;8 seg.;16 seg.|Duración de reproducción.`);
g(3,"Ajustes de red",`network|Ajustes de red|Desac.|Desac.;Activ.|Activa comunicación.
airplane|Modo avión|On|On;Off|Desactiva conexiones inalámbricas.
bluetooth|Ajustes Bluetooth|Desac.|Desac.;Activ.|Conexión Bluetooth.
name|Nombre de cámara|EOS R5 Mark II||Identificación virtual.
error|Detalles error|||Información de error.
mac|Dirección MAC|---||Identificador no publicado.`);
g(3,"Transferencia FTP",`ftp|Ajustes de transferencia FTP||@ftpauto;@ftpsave|Transferencia a servidor; sin conexión real.
transfer|Transf. imágenes a serv. FTP|||Acción de transferencia.|card`);
g(3,"Conexiones",`smartphone|Conectar con smartphone|||Configuración de enlace.
eosutility|Conectar con EOS Utility|||Control remoto.
cloud|Cargar en image.canon|||Conexión a servicio.
usb|Elegir app de conexión USB|Importación de fotos|Importación de fotos;Videollamadas/transmisión;Apps Canon|Uso de USB.
gps|Ajustes de dispositivo GPS|||Configuración GPS.
resetnet|Restablecer ajustes comunicac.||Ejecutar;Cancelar|Restablece configuración virtual.`);
g(4,"Ajustes de grabación",`recordcard|Func. grabar+sel. tarj./carp.|1|1;2|Selecciona tarjeta activa.
filename|Nombre archivo|||Configuración de nombre.
number|Numeración archivos|Continuo|Continuo;Reinic. auto;Reinic. manual|Numeración de archivos.
format|Formatear tarjeta||Ejecutar;Cancelar|Formateo de soporte virtual.|card
autorotate|Autorrotación|On|On;Off|Rotación automática.
movieorientation|Añ. info. giro vídeo|Desac.|Desac.;Activ.|Metadatos de orientación.`);
g(4,"Configuración básica",`clock|Fecha/Hora/Zona|||Configuración de reloj; no altera el sistema.
language|Idioma|Español|Español;English;Français;Deutsch;Italiano|Idioma (menús modelados en español).
pal|Sist. de vídeo|Para PAL|Para PAL;Para NTSC|Frecuencias de grabación.|idle
helpsize|Tamaño texto ayuda|Estándar|Pequeño;Estándar|Tamaño de ayuda.
beep|Aviso sonoro|Activ.|Desac.;Activ.|Sonidos de operación.
volume|Volumen|3|0;1;2;3;4;5|Volumen de audio.
soundmonitor|Monitor de audio|Off|Off;On|Monitorización de sonido.`);
g(4,"Pantalla",`brightness|Luminosidad de pantalla|4|1;2;3;4;5;6;7|Brillo de LCD trasero.
vfbrightness|Luminosidad visor|AUTO|AUTO;1;2;3;4;5;6;7|Brillo de visor.
tone|Tono color pantalla/visor|2|1;2;3;4|Tono de pantalla.
screenview|Visual. pantalla/visor|AUTO|AUTO;Pantalla;Visor|Salida de imagen.
hdmires|Resolución HDMI|Auto|Auto;1080p|Resolución de salida.
powersave|Ahorro energía||@screenoff;@autooff|Ahorro de energía.`);
g(4,"Mantenimiento",`shutteroff|Obturador al apagar|Cerrado|Cerrado;Abierto|Posición del obturador al apagar.
clean|Limpieza del sensor|||Limpieza de sensor.
batteryinfo|Info. batería|||Estado de batería virtual.
copyright|Información copyright|||Metadatos de autor.
password|Gestionar contraseña|||Configuración de contraseña.
reset|Restabl. cámara||Ejecutar;Cancelar|Restablece ajustes.
firmware|Firmware|No confirmado||Versión no identificada en las muestras examinadas.`);
g(5,"Personalización de controles",`buttons|Personalizar botones|||Asignaciones; editor completo pendiente.
dials|Pers. diales/anillo control|||Configuración de diales.
multilock|Bloqueo función múltiple|ON|OFF;ON|Restringe ajustes con LOCK.
touch|Control táctil|Estándar|Estándar;Sensible;Desac.|Sensibilidad táctil.
clearcustom|Borrar todos controles person.||Ejecutar;Cancelar|Restaura controles.`);
g(6,"Exposición",`safety|Desplazamiento de seguridad|OFF|OFF;Tv/Av;ISO|Ajuste de seguridad.
sameexp|Misma exp. para nueva abert.|Desac.|Desac.;Sensibilidad ISO;Velocidad obturación|Compensa cambio de abertura.
aeborder|Secuencia de ahorquillado|0,−,+|0,−,+;−,0,+;+,0,−|Orden de exposiciones.
limitshoot|Limitar modos de disparo|OFF|OFF;ON|Limita modos.
shutterrange|Ajustar gama veloc. obtur.|||Límites de obturación.
aperturerange|Ajustar gama de abertura|||Límites de abertura.
eflens|Accionam. objetivo sin AF|ON|ON;OFF|Acción AF.
aecorrection|Microajuste de AE|OFF|OFF;ON|Ajuste fino AE.
fecut|Microajuste de FE|OFF|OFF;ON|Ajuste fino flash.`);
g(6,"Otras funciones",`cropinfo|Añadir información recorte|OFF|OFF;Formato 6:6;Formato 3:4;Formato 4:5;Formato 6:7|Metadatos de recorte.
release|Disparar sin objetivo|OFF|OFF;ON|Permite disparo sin objetivo.
retract|Retraer objetivo al apagar|ON|OFF;ON|Retrae objetivos compatibles.
clearfn|Borrar func. personaliz.||Ejecutar;Cancelar|Restablece funciones personalizadas.`);
g(7,"Mi menú",`my|Añadir ficha Mi menú|||Favoritos; editor pendiente.`);
page("common",-1,"Subajustes",`iso|Sensibilidad ISO|1000|Auto;100;200;400;800;1000;1600;3200;6400;12800;25600;51200|Sensibilidad.
isomin|Gama sensib. ISO mín.|L(100)|L(100);100;200;400;800|Mínimo ISO.
isomax|Gama sensib. ISO máx.|25600|6400;12800;25600;51200|Máximo ISO.
autoiso|Máx. para Auto|25600|400;800;1600;3200;6400;12800;25600;H(51200)|Máximo ISO Auto.
autoisoh|Máx. para Auto (HDR)|12800|400;800;1600;3200;6400;12800;25600|Máximo Auto HDR.
micmode|Modo de grab.|Auto|Auto;Manual|Modo de nivel de sonido.
miclevel|Nivel grabac.|50|0;10;20;30;40;50;60;70;80;90;100|Ganancia virtual.
wind|Filtro viento|Off|On;Off|Filtro de viento.
extmic|Micrófono externo|||Configuración entrada externa.
shoeaudio|Entrada de zapata|||Configuración accesorio.
cpon|Función|On|Off;On|Activa imagen personalizada.
cpfile|Selecc. Archivo|C2 : Canon Log 2|C1 : Canon 709;C2 : Canon Log 2;C3 : Canon Log 3;C4 : PQ;C5 : HLG;C6 : BT.709 Standard;C7 : User07;C8 : User08;C9 : User09;C10 : User10;C11 : User11;C12 : User12;C13 : User13;C14 : User14;C15 : User15|Perfil de imagen personalizada.
cpedit|Editar Archivo||@cpprotect;@matrix;@black;@gamma;@knee;@sharp;@noise;@skin|Ajustes de imagen personalizada.
cpsave|Guardar Archivo|||Guardar archivo.|card
cpstatus|Estado|||Estado de imagen personalizada.
cpprotect|Proteger|Proteger|Proteger;Desproteger|Protección de perfil.
matrix|Color Matrix|Neutral|Neutral;Video;Cinema|Matriz de color.
black|Black|0|-10;-5;0;5;10|Nivel negro.
gamma|Black Gamma|0|-5;0;5|Gamma de negros.
knee|Knee|On|On;Off|Compresión altas luces.
sharp|Sharpness|0|-5;0;5|Nitidez.
noise|Noise Reduction|Off|Off;Low;High|Reducción de ruido.
skin|Skin Detail|Off|Off;On|Detalle piel.
wbslot|WB personal|1|1;2;3;4;5|Ranura WB.
wbimage|Seleccionar imagen en tarjeta|||Imagen de referencia.|card
wbname|Editar nombre de WB|||Nombre de WB.
peripheral|Corr. ilum. perif.|ON|OFF;ON|Viñeteo.
distort|Corrección distorsión|OFF|OFF;ON|Distorsión.
breathing|Correc. de focus breathing|OFF|OFF;ON|Respiración de enfoque.
chromatic|Corr. aberr. crom.|ON|OFF;ON|Aberración cromática.
diffraction|Corrección de difracción|ON|OFF;ON|Difracción.
isbody|Modo IS|On|Off;On|Estabilización.
isdigital|IS Digital|On|Off;On;Mejorado|Estabilización digital.
focal|Distancia focal|50mm|24mm;35mm;50mm;85mm;100mm|Distancia de estabilización.
metamovie|Añadir metad. mov.|Off|Off;On|Metadatos.
reel|Número de carrete|001|001;002;003|Carrete virtual.
clipname|Nombre clip|||Nombre virtual.
tcrun|Contador rec.|Tiempo grab.|Tiempo grab.;Cont. tiempo|Modo contador.
tcstart|Ajuste de tiempo inicial||@tcset;@tcreset|Inicio del contador.
tcset|Ajuste de entrada manual|00:00:00:00||Entrada de TC pendiente.
tcreset|Reiniciar||Ejecutar;Cancelar|Reinicio virtual.
tcdisplay|Contador rec.|Tiempo grab.|Tiempo grab.;Cód. tiempo|Visualización.
tchdmi|Código tiempo HDMI|Off|Off;On|Salida TC.
viewassist|Ayuda visual. HDR/C.Log|Activ. (BT.709)|Desac.;Activ. (BT.709)|Transformación LCD.
hdmiassist|HDMI|Off|Off;On|Transformación HDMI.
zebraon|Cebra|Off|Off;On|Indicador cebra.
zebralevel|Nivel cebra 1|70%|55%;60%;65%;70%;75%;80%;85%;90%;95%;100%|Nivel de luminancia.
screeninfo|Aj. inf. pantalla|||Pantallas INFO.
grid|Mostrar retícula|Off|Off;3x3;6x4;3x3+diag|Retícula.
histogram|Histograma|Luminosidad|Luminosidad;RGB;Off|Histograma.
histosize|Tamaño visualiz.|Grande|Pequeño;Grande|Tamaño de histograma.
aspectmarker|Marcador formato|Off|Off;1:1;4:3;1.66:1;1.85:1;2.35:1;2.39:1|Guía de formato.
lensinfo|Vis. info. objetivo|Off|Off;On|Datos de objetivo.
peakon|Resalte|Off|Off;On|Resalte MF.
peaklevel|Nivel|Alto|Alto;Bajo|Intensidad del resalte.
peakcolor|Color|Rojo|Rojo;Amarillo;Azul|Color de resalte.
ftpauto|Transferencia auto|Desac.|Desac.;Activ.|Transferencia automática.
ftpsave|Ahorro de energía|Activ.|Desac.;Activ.|Ahorro FTP.
screenoff|Pantalla apagada|1 min.|15 seg.;30 seg.;1 min.;3 min.;5 min.;10 min.;30 min.|Tiempo de pantalla.
autooff|Descon. auto|1 min.|30 seg.;1 min.;3 min.;5 min.;10 min.;Desac.|Apagado.
mode|Modo de disparo|M|P;Tv;Av;M;Fv;B;C1;C2;C3;A+|Modo exposición.
shutter|Velocidad obturación|1/160|1/25;1/50;1/60;1/100;1/125;1/160;1/250;1/500;1/1000;1/2000;1/4000|Velocidad de exposición.
aperture|Abertura|F4|F1.4;F2;F2.8;F4;F5.6;F8;F11;F16;F22|Diafragma.|lens`);
return {rows,pages};
})();