/* FX5 v1.00 research edition. Original Spanish explanations; English camera labels.
   Sources: Sony ILME-FX5/FX5B v1 guide. A blank options field means not yet reconstructed.
   Group: @name; row: id|label|default|options (; separated)|description|keywords|conditions */
window.FX5_DATA = {
source:"https://helpguide.sony.net/ilc/2630/v1/en/contents/",
categories:{
"Shooting":`
@ISO/Gain
gainmode|Mode|ISO|ISO;dB|Unidad de sensibilidad.|iso ganancia db|En Log queda fijado a ISO.
iso|ISO/Gain Select|800|200;250;320;400;500;640;800;1000;1250;1600;2000;2500;3200;4000;5000;6400;8000;10000;12800;16000;25600;51200|Ajusta sensibilidad; lista de práctica parcial.|asa exposición gain
shockless|Shockless Gain|Off|On;Off|Suaviza transiciones de ganancia.|gain transición
sensitivity|Base Sensitivity|Low|High;Mid;Low;Low(Dual Gain)|Selecciona sensibilidad base en Custom.|dual gain base iso|Solo Custom.
baseiso|Base ISO|ISO 800|ISO 12800;ISO 4000;ISO 800;ISO 800(Dual Gain)|Selecciona la sensibilidad nativa para Log.|dual gain triple base iso|No editable en Cine EI Quick; no se usa en Custom.
@Exposure Index
ei|EI Select|800EI|DYNAMIC|Índice de exposición para trabajar con margen de altas luces y monitoreo Log.|cine ei exposición latitude|Solo Cine EI y Cine EI Quick.
@Shutter
shutmode|Mode|Angle|Speed;Angle|Control electrónico por tiempo o ángulo.|obturador shutter 180 grados
shutstep|Step/Continuous Select|Step|Step;Continuous|Alterna pasos predefinidos y ajuste continuo.|shutter synchro scan
angle|Angle (Step)|180.0°|64F;32F;16F;8F;7F;6F;5F;4F;3F;2F;360.0°;300.0°;270.0°;240.0°;216.0°;210.0°;180.0°;172.8°;150.0°;144.0°;120.0°;90.0°;86.4°;72.0°;45.0°;30.0°;22.5°;11.25°;5.6°|Ángulo predefinido de exposición por fotograma.|shutter angle|A 100 y 119.88 no admite 2F–64F.
anglecont|Angle (Continuous)|180.0°|RANGE:4.2:360:0.1:°|Ajuste fino del ángulo.|flicker synchro
shuton|Shutter Speed On/Off|Off|On;Off|Activa la velocidad elegida en modo Speed.|shutter off|Solo Speed.
speed|Speed (Step)|1/50|1/25;1/30;1/48;1/50;1/60;1/100;1/120;1/125;1/250;1/500;1/1000;1/2000;1/4000;1/8000|Tiempo de exposición. Lista parcial según cadencia.|velocidad obturación|Solo Speed.
speedcont|Speed (Continuous)|||Ajuste continuo de tiempo de exposición.|synchro scan
@Auto Exposure
aelevel|Level|±0|RANGE:-3:3:0.25:|Sesgo de exposición automática.|ev compensación
aemode|Mode|Standard|Backlight;Standard;Spotlight|Adapta la medición automática a contraluces y focos.|fotómetro
aespeed|Speed|0|RANGE:-99:99:1:|Rapidez de adaptación de exposición.|ae
agc|AGC|Off|On;Off|Ganancia automática.|auto iso|No disponible en Cine EI.
agclimit|AGC Limit|||Límite superior de ganancia automática.|auto iso máximo
autoshut|Auto Shutter|Off|On;Off|Permite control automático del obturador.|auto shutter
@White Balance
wbmem|White Select|A|A;B;C;D;E;F;G;H|Banco de balance blanco.|white balance memoria
awb|Auto White Balance||Execute;Cancel|Mide el blanco de referencia.|carta blanca
atw|ATW|Off|On;Off|Adapta el blanco continuamente.|auto tracking white
@White Balance Setting
wbtemp|Color Temp.|5500K|RANGE:2000:15000:100:K|Temperatura de color de práctica en HOME; el rango exacto depende de la cámara.|kelvin luz blanca
@Focus
focus|Focus Operation|AF|AF;MF|Selecciona enfoque automático o manual.|autofocus enfoque|AF requiere objetivo compatible.
afspeed|AF Transition Speed|5|1;2;3;4;5;6;7|Ajusta rapidez de transición de AF.|rack focus
afshift|AF Subj. Shift Sens.|3|1;2;3;4;5|Reacción ante cambio de sujeto.|tracking
focusarea|Focus Area|Wide|Wide;Zone;Flexible Spot|Área de enfoque de práctica.|punto enfoque
@FPS
fpsmode|Fixed/Variable Select|Fixed|Fixed;Variable|Selecciona captura a frecuencia de proyecto o variable.|s&q slow motion cámara lenta
fps|FPS|25|DYNAMIC|Cadencia de captura. Rangos parciales; no se incluyen ampliaciones futuras.|high frame rate fps cámara lenta rápida|Depende del proyecto, códec y formato.
@LUT On/Off
lutlcd|LCD/VF|On|On;Off|Aplica look de monitoreo en LCD o visor.|lut monitor slog
luthdmi|HDMI|Off|On;Off|Aplica look al monitor externo.|lut clean hdmi
@Noise Suppression
nscustom|Setting(Custom)|On|On;Off|Reducción de ruido en modo Custom.|denoise grano
nslog|Setting(Log)|On|On;Off|Reducción de ruido en Log.|noise textura
@Flicker Reduce
flicker|Mode|Off|Auto;On;Off|Compensa parpadeos de luz.|banding flicker led
hz|Frequency|50Hz|50Hz;60Hz|Frecuencia de red eléctrica.|parpadeo 50 60
@Image Stabilization
stab|SteadyShot|||Estabilización de imagen; selector pendiente de contrastar.|ibis estabilizador|X-OCN restringe algunos modos de estabilización.
`,
"Project":`
@Base Setting
shootmode|Shooting Mode|Custom|Custom;Flexible ISO;Cine EI Quick;Cine EI|Define flujo de exposición y color.|log cine ei flexible iso custom
target|Target Display|SDR(BT.709)|SDR(BT.709);HDR(HLG)|Estándar de salida Custom.|hdr hlg rec709|Solo Custom.
colorspace|Input Color Space|S-Gamut3.Cine/SLog3|S-Gamut3/SLog3;S-Gamut3.Cine/SLog3|Gama de entrada Log.|slog3 gamut cine|Solo Log.
embed|Embed LUT File|On|On;Off|Incluye metadatos de LUT.|cube postproducción
@Rec Format
projectfps|Project Frame Rate|23.98|119.88;100;59.94;50;29.97;25;24;23.98|Cadencia base de proyecto.|pal ntsc fps frecuencia|No se cambia durante grabación o reproducción.
imager|Imager Mode|FF 5K 16:9|FF 5K 3:2;FF 5K 17:9;FF 5K 16:9;FFc 4.5K 17:9;FFc 4.5K 16:9;FFc 3.8K 16:9;S35 3.2K 16:9|Tamaño de lectura del sensor.|open gate 3:2 full frame super35 crop 5k|100/119.88 restringen lecturas; 24 excluye S35.
rawout|Internal Rec / RAW Out|Internal Rec Only|Internal Rec Only;Int. Rec & RAW (HDMI);RAW (HDMI) Only|Selecciona grabación interna y RAW externo.|raw hdmi atomos|RAW externo solo FFc 4.5K 17:9/16:9.
codec|Codec|XAVC S-L 422|X-OCN LT;X-OCN C1;X-OCN C2;XAVC HS-L 422;XAVC HS-L 420;XAVC S-I;XAVC S-L 422;XAVC S-L 420|Compresión principal de vídeo.|raw xocn xavc h264 hevc h265 all intra long gop
video|Video Format|3840×2160P|DYNAMIC|Resolución de archivo. Tabla XAVC verificada; X-OCN pendiente.|4k uhd dci hd 5k
quality|Quality|High|High;Mid;Low|Nivel de calidad y tasa de datos.|bitrate mbps
bitrate|Bit Rate||READ|Tasa de datos calculada para combinaciones XAVC documentadas.|mbps megabits
@Anamo. De-Squeeze
desqueeze|Ratio|Off(1.0x)|Off(1.0x);1.3x;1.5x;1.6x;1.8x;2.0x|Corrige visualización de óptica anamórfica.|anamorphic de squeeze
@HDR Setting
hdrpreview|LCD/VF SDR Preview|Off|On;Off|Previsualización SDR para monitoreo HDR.|hlg hdr sdr|Solo Custom y HDR(HLG).
sdrgain|SDR Gain|-6dB|RANGE:-15:0:1:dB|Compensación de la vista SDR.|hdr gain|Requiere vista SDR activada.
@Simul Rec
simul|Setting|Off|On;Off|Graba en ambas tarjetas.|dual slot backup copia|Requiere dos medios válidos al grabar.
@Proxy Rec
proxy|Setting|Off|On;Off|Genera archivo ligero para edición.|proxy montaje
proxyfmt|Proxy Format|AVC 1280P (6M)|DYNAMIC|Formato de la copia proxy.|hevc avc 1080p|Depende del códec principal.
proxyaudio|Audio Channel|CH1/CH2|CH1/CH2;CH3/CH4|Selecciona pareja de audio del proxy.|audio proxy
@Interval Rec
interval|Setting|Off|On;Off|Grabación intermitente.|timelapse intervalómetro
intervaltime|Interval Time|1 sec|1 sec;2 sec;3 sec;4 sec;5 sec;6 sec;7 sec;8 sec;9 sec;10 sec;15 sec;20 sec;30 sec;40 sec;50 sec;1 min;2 min;3 min;5 min;10 min;20 min;30 min;1 hour;2 hour;6 hour;12 hour;24 hour|Tiempo entre tomas.|interval
intervalframes|Number of Frames|1frame|DYNAMIC|Fotogramas por toma.|frames|Depende de frecuencia de proyecto.
@HDMI Rec Trigger
trigger|Setting|Off|On;Off|Ordena inicio/parada de grabador por HDMI.|rec trigger atomos|Requiere HDMI TC Out activado.
@Assignable Button
@Assignable Dial
dial|Assignable Dial|IRIS|Off;ISO/Gain/EI;IRIS;Auto Exposure Level;Audio Input Level;Multi Function Dial|Función del dial IRIS.|botón dial
dialdir|Assignable Dial Direction|Normal|Normal;Opposite|Sentido de giro del dial.|rueda
@Multi Function Dial
multidial|Default Function|ISO/Gain/EI|Off;ISO/Gain/EI;IRIS;Auto Exposure Level;Audio Input Level|Función habitual del dial trasero.|rueda dial
@All File
allfile||| |Guarda o recupera configuraciones; operaciones pendientes.|backup preset
`,
"Paint/Look":`
@Scene File
scene|Recall Internal Memory| | |Recupera ajustes de imagen Custom.|scene file look scinetone|Solo Custom.
@Base Look
look|Select|||Selecciona look de monitoreo Log.|lut cube slog
@Reset Paint Settings
paintreset|Reset Paint Settings||Execute;Cancel|Restaura ajustes de imagen.|reset paint
@Black
black|Master Black|||Ajusta el nivel de negro.|pedestal negros
@Black Gamma
blackgamma|Setting|||Control tonal de sombras.|gamma black
@Knee
knee|Setting|||Compresión de altas luces.|highlights knee
@Detail
detail|Setting|||Control de realce de detalle.|nitidez sharpening
@Matrix
matrix|Setting|||Ajuste de reproducción cromática.|color matrix
@Multi Matrix
multimatrix|Setting|||Ajuste selectivo de color.|hue saturación
`,
"TC/Media":`
@Timecode
tcmode|Mode|Preset|Preset;Regen;Clock|Origen del código de tiempo.|timecode tc
tcrun|Run|Rec Run|Rec Run;Free Run|Hace avanzar el TC al grabar o continuamente.|free run sync
tcmanual|Manual Setting|00:00:00:00|TEXT|Introduce un código de tiempo.|jam sync
tcreset|Reset||Execute;Cancel|Pone el contador en cero.|tc reset
tcformat|TC Format|DF|DF;NDF|Selecciona conteo drop frame o non-drop.|drop frame
usbtc|USB Timecode|Off|On(PORT2);Off|Permite adaptador de entrada TC por USB.|timecode usb sync
@TC Display
tcdisplay|Time Data Display|Timecode|Timecode;Users Bit;Duration|Elige información temporal en HUD.|duration tc
@Users Bit
ubmode|Mode|Fix|Fix;Time|Datos auxiliares fijos o reloj.|user bits
ubmanual|Manual Setting||TEXT|Valor de bits de usuario.|ub
@HDMI TC Out
hdmitc|Setting|Off|On;Off|Envía TC por HDMI.|timecode externo|Necesario para HDMI Rec Trigger.
@Clip Name Format
cameraid|Camera ID|A|TEXT|Identificador de cámara en nombres.|cam id multicam
reel|Reel Number|001|TEXT|Número de rollo.|reel clip
position|Camera Position|A|TEXT|Prefijo de toma.|shot
naming|Auto Naming|Cam ID + Reel#|Cam ID + Reel#;Title|Método de nombrado de clip.|filename
@Update Media
updateA|Media(A)||Execute;Cancel|Actualiza gestión del medio A.|reparar tarjeta
updateB|Media(B)||Execute;Cancel|Actualiza gestión del medio B.|reparar tarjeta
@Format Media
formatA|Media(A)||Execute;Cancel|Formatea tarjeta A y elimina sus clips.|format sd cfexpress|Requiere tarjeta A.
formatB|Media(B)||Execute;Cancel|Formatea tarjeta B y elimina sus clips.|format sd cfexpress|Requiere tarjeta B.
`,
"Monitoring":`
@Output On/Off
output|HDMI|On|On;Off|Activa salida HDMI.|monitor externo
@Output Format
hdmiformat|HDMI|||Resolución de salida externa.|4k 1080p hdmi
@Output Display
hdmidisplay|HDMI|Off|On;Off|Superpone indicadores a la señal HDMI.|clean feed señal limpia hud
@Display On/Off
recstatus|Rec/Play Status|On|Always On;On;Off|Visibilidad del estado de grabación.|stby rec hud
camidshow|Camera ID|On|On;Off|Muestra identificador de cámara.|hud
@Frame Line
frameline|Frame Line|||Guías de encuadre para monitoreo.|aspect ratio safe area
@LCD Monitor Setting
lcdbright|Brightness|||Brillo de LCD.|monitor brillo
@VF Setting
vfbright|Brightness|||Brillo de visor opcional.|evf|Requiere visor conectado.
@Gamma Display Assist
gammaassist|Setting|||Ayuda de visualización gamma.|hlg gamma
@Focus Map
focusmap|Setting|||Mapa de zonas de enfoque.|focus map
@Peaking
peaking|Setting|Off|On;Off|Resaltado de bordes enfocados.|focus peaking
@Zebra
zebra|Setting|Off|On;Off|Patrón para evaluar exposición.|cebra ire clipping
@Focus Magnifier
focusmag|Focus Magnifier|||Amplía la vista para comprobar enfoque.|lupa zoom
`,
"Audio":`
@Audio Rec Format
audiofmt|Audio Rec Format|||Formato del sonido grabado.|pcm audio canales
@32bit float WAV Rec
floatwav|Setting|Off|On;Off|Grabación WAV flotante separada.|32 bit float wav
@Audio Input
@Audio Output
volume|Volume|15|RANGE:0:30:1:|Nivel de escucha de práctica.|auriculares headphones
`,
"Clip Operations":`
@Display Clip Properties
clipinfo|Display Clip Properties||ACTION|Consulta metadatos del clip.|metadata playback
@Set Clip Flag
clipflag|Set Clip Flag||OK;NG;Keep|Etiqueta el clip seleccionado.|rating
@Lock/Unlock Clip
cliplock|Lock/Unlock Clip||Lock;Unlock|Protege clip frente a borrado.|lock
@Delete Clip
deleteclip|Delete Clip||Execute;Cancel|Elimina el clip seleccionado.|delete
@Transfer Clip
transfer|Transfer Clip|||Transfiere clip principal.|ftp
@Transfer Clip (Proxy)
transferproxy|Transfer Clip (Proxy)|||Transfiere archivo proxy.|ftp
@Filter Clips
clipfilter|Filter Clips|||Filtra la lista de clips.|filter
@Customize View
clipview|Customize View|||Configura vista de miniaturas.|thumbnails
`,
"Technical":`
@Exposure Assist
colorscale|Color Scale|Disable|Enable;Disable|Escala cromática de ayuda de exposición.|false color
@Test Signals
bars|Color Bars|Off|On;Off|Genera barras de referencia.|test signal
@Alerts & Tally
tally|Tally [Front]|||Control de lámpara de grabación.|tally rec
@Key Lock
keylock|with Rec Button|On|On;Off|Incluye botón REC en bloqueo de teclas.|lock
@Touch Operation
touch|Touch Operation|On|On;Off|Activa interacción táctil.|touch screen
@Rec Review
review|Rec Review|||Revisa el último clip.|playback
@Zoom
zoom|Zoom Type|||Tipo de zoom disponible.|clear image zoom
@Zoom Lever Speed
zoomlever|Zoom Lever Speed|||Velocidad del mando de zoom.|servo
@Bluetooth Zoom
btzoom|Bluetooth Zoom|||Control de zoom Bluetooth.|remote
@GPS
gps|GPS|||Información de ubicación.|geotag
@Menu Settings
menumode|Info. Disp. Mode Operation|Home Screen Priority|Home Screen Priority;Direct Menu Priority|Prioridad de control desde pantalla informativa.|direct menu home
@USB
usb|USB|||Configuración de conectividad USB.|tether
@Fan Control
fan|Fan Control|||Gestiona ventilación.|cooling ruido
@Lens
breathing|Breathing Compensation|||Compensa variación de encuadre al enfocar.|focus breathing|No disponible en X-OCN.
@Auto Pixel Restore
pixelrestore|Auto Pixel Restore||Execute;Cancel|Corrección automática de píxeles.|hot pixel
@Sensor Cleaning
clean|Sensor Cleaning||Execute;Cancel|Procedimiento de limpieza del sensor.|dust
@Power Settings
power|Power Settings|||Preferencias de alimentación.|batería usb
`,
"Network":`
@Network Setup
network|Network Setup|||Configuración de conectividad.|ip red
@Wireless LAN
wifi|Wireless LAN|||Conexión Wi-Fi.|ssid
@Wired LAN
lan|Wired LAN|||Conexión cableada.|ethernet
@USB Tethering
tether|USB Tethering|||Conexión de red vía USB.|móvil
@Bluetooth
bt|Bluetooth|||Conexión Bluetooth.|pairing
@File Transfer
ftp|File Transfer|||Transferencia de archivos.|ftp upload
@Stream
stream|Setting|Off|On;Off|Emisión por red; simulación sin conexión real.|rtmp srt live streaming|No disponible en X-OCN, 100/119.88 o DCI 4K.
@Network Reset
netreset|Network Reset||Execute;Cancel|Restaura configuración de red.|reset wifi
`,
"Maintenance":`
@Language
language|Language|||Idioma de interfaz.|español english
@Accessibility
access|Accessibility|||Opciones de accesibilidad.|lectura
@Clock Set
clock|Clock Set|||Fecha y hora.|timestamp
@All Reset
reset|All Reset||Execute;Cancel|Restaura ajustes del simulador.|factory reset
@Hours Meter
hours|Hours Meter|0 h|READ|Consulta horas de funcionamiento.|horómetro
@Firmware
firmware|Firmware|1.00|READ|Identifica la versión objetivo de esta reconstrucción.|firmware version
`},
// Official factory assignments. Some target functions are reference-only.
buttons:{"1":"Iris","2":"White Balance","3":"ISO/Gain","4":"False Color","5":"LCD/VF Focus Mag","6":"Rec","User 1":"Peaking","User 2":"Display","User 3":"SteadyShot","User 4":"Focus Operation","User 5":"Slot Select","User 6":"Video Signal Monitor"},
quick:{Project:["target","colorspace","projectfps","imager","codec","video","desqueeze"],"TC/Media":["tcmode","tcrun","tcdisplay","tcmanual","cameraid","reel","position","formatA","formatB"],Monitoring:["frameline","hdmiformat","hdmidisplay"],Audio:["audiofmt","floatwav"],Network:["wifi","stream"]},
// Values transcribed from the official XAVC bitrate table; numeric data, not a sensor simulation.
formats:{
"119.88":{"XAVC HS-L 422":[["3840×2160P",280,280,280]],"XAVC HS-L 420":[["3840×2160P",200,200,200]],"XAVC S-L 422":[["3840×2160P",280,280,280]],"XAVC S-L 420":[["3840×2160P",200,200,200],["1920×1080P",100,60,60]]},
"100":"119.88","59.94":{"XAVC HS-L 422":[["3840×2160P",200,100,100]],"XAVC HS-L 420":[["3840×2160P",150,75,45]],"XAVC S-I":[["4096×2160P",600,600,600],["3840×2160P",600,600,600],["1920×1080P",222,222,222]],"XAVC S-L 422":[["3840×2160P",200,200,200],["1920×1080P",50,50,50]],"XAVC S-L 420":[["3840×2160P",150,150,150],["1920×1080P",50,25,25]]},
"50":{"XAVC HS-L 422":[["3840×2160P",200,100,100]],"XAVC HS-L 420":[["3840×2160P",150,75,45]],"XAVC S-I":[["4096×2160P",500,500,500],["3840×2160P",500,500,500],["1920×1080P",185,185,185]],"XAVC S-L 422":[["3840×2160P",200,200,200],["1920×1080P",50,50,50]],"XAVC S-L 420":[["3840×2160P",150,150,150],["1920×1080P",50,25,25]]},
"29.97":{"XAVC S-I":[["4096×2160P",300,300,300],["3840×2160P",300,300,300],["1920×1080P",111,111,111]],"XAVC S-L 422":[["3840×2160P",140,140,140],["1920×1080P",50,50,50]],"XAVC S-L 420":[["3840×2160P",100,60,60],["1920×1080P",50,16,16]]},
"25":{"XAVC S-I":[["4096×2160P",250,250,250],["3840×2160P",250,250,250],["1920×1080P",93,93,93]],"XAVC S-L 422":[["3840×2160P",140,140,140],["1920×1080P",50,50,50]],"XAVC S-L 420":[["3840×2160P",100,60,60],["1920×1080P",50,16,16]]},
"24":{"XAVC S-I":[["4096×2160P",240,240,240]]},
"23.98":{"XAVC HS-L 422":[["3840×2160P",100,50,50]],"XAVC HS-L 420":[["3840×2160P",100,50,30]],"XAVC S-I":[["4096×2160P",240,240,240],["3840×2160P",240,240,240],["1920×1080P",89,89,89]],"XAVC S-L 422":[["3840×2160P",100,100,100],["1920×1080P",50,50,50]],"XAVC S-L 420":[["3840×2160P",100,60,60],["1920×1080P",50,50,50]]}
}
};