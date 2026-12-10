/* ILME-FX5 V1,00 Spanish UI, observed in fx5_1–4.mov.
   Internally retain English enum values for the existing compatibility engine.
   Unobserved existing choices remain provisional. No user media or network identifiers stored. */
(()=>{
const D=window.FX5_DATA;
const cats={"Shooting":"Toma","Project":"Proyecto","Paint/Look":"Pintura/Look","TC/Media":"TC/Soporte","Monitoring":"Supervisión","Audio":"Audio","Clip Operations":"Operaciones clips","Technical":"Técnico","Network":"Red","Maintenance":"Mantenimiento","Info":"Información"};
const groupNames={
"ISO/Gain":"ISO/ganancia","Exposure Index":"Índice exposic.","Shutter":"Obturador","Auto Exposure":"Exposición automática","White Balance":"Balance de blancos","White Balance Setting":"Ajust. balance blancos","Focus":"Enfoque","FPS":"FPS","LUT On/Off":"LUT act./desactivado","Noise Suppression":"Supresión de ruido","Flicker Reduce":"Reducción parpadeo","Image Stabilization":"Estabilización imagen",
"Base Setting":"Ajuste de base","Rec Format":"Formato grabac.","Anamo. De-Squeeze":"Desreduc. anamorphic","HDR Setting":"Ajuste HDR","Simul Rec":"Grabación simultánea","Proxy Rec":"Grabación Proxy","Interval Rec":"Grabac. a intervalos","HDMI Rec Trigger":"Activación grab. HDMI","Assignable Button":"Botón asignable","Assignable Dial":"Dial asignable","Multi Function Dial":"Dial multifunción","All File":"Archivo todo",
"Scene File":"Archivo de escena","Base Look":"Look de base","Reset Paint Settings":"Restabl. ajust. pintura","Black":"Negro","Black Gamma":"Gamma del negro","Knee":"Inflexión","Detail":"Detalle","Matrix":"Matriz","Multi Matrix":"Multimatriz",
"Timecode":"C. tiempo","TC Display":"Visualización de TC","Users Bit":"Bits usuar.","HDMI TC Out":"Salida TC HDMI","Clip Name Format":"Formato nombre clip","Update Media":"Actualizar soporte","Format Media":"Formatear soporte",
"Output On/Off":"Salida act./desactiv.","Output Format":"Formato de salida","Output Display":"Visualiz. salida","Display On/Off":"Visualiz. act./desactiv.","Frame Line":"Línea de fotograma","LCD Monitor Setting":"Ajuste monitor LCD","VF Setting":"Ajuste visor","Gamma Display Assist":"Ayuda visualizac. gamma","Focus Map":"Mapa de enfoque","Peaking":"Resalte","Zebra":"Cebra","Focus Magnifier":"Ampliación enfoque","Dimming":"Atenuac.",
"Audio Rec Format":"Formato grab. audio","32bit float WAV Rec":"Grab. WAV 32bit float","Audio Input":"Entrada de audio","Audio Output":"Salida de audio","Exposure Assist":"Ayuda de exposición","Test Signals":"Señales de prueba","Alerts & Tally":"Alertas & testigo","Key Lock":"Bloqueo de tecla","Touch Operation":"Operación táctil","Rec Review":"Com. grab","Zoom Lever Speed":"Veloc. palanca zoom","Bluetooth Zoom":"Zoom de Bluetooth","Menu Settings":"Ajustes de menú","Fan Control":"Control de ventilador","Lens":"Objetivo","Auto Pixel Restore":"Restabl. píxeles auto.","Sensor Cleaning":"Limpieza del sensor","Power Settings":"Ajustes alimentación",
"Network Setup":"Configuración de red","Wireless LAN":"LAN inalámbrica","Wired LAN":"LAN cableada","USB Tethering":"Compartir conex. USB","File Transfer":"Transferencia archivos","Stream":"Transmis. por secuenc","Network Reset":"Restablecer red","Accessibility":"Accesibilidad","Clock Set":"Ajuste del reloj","All Reset":"Restablecer todo","Hours Meter":"Contador de horas"};
const labels={
gainmode:"Modo",iso:"Selección ISO/ganancia",shockless:"Ganancia progresiva",sensitivity:"Sensibilidad base",baseiso:"Base ISO",ei:"Selección EI",shutmode:"Modo",shutstep:"Selección paso/continuo",angle:"Ángulo (paso)",anglecont:"Ángulo (continuo)",shuton:"Vel. obtur. activada/desact.",speed:"Velocidad (paso)",speedcont:"Velocidad (continua)",aelevel:"Nivel",aemode:"Modo",aespeed:"Velocidad",agclimit:"Límite de AGC",autoshut:"Obturador automático",wbmem:"Selección balance blancos",awb:"Balance de blancos auto.",wbtemp:"Selecc. temperatura color",focus:"Operación de enfoque",afspeed:"Velocidad de transición AF",afshift:"Sensibil. cambio motivo AF",focusarea:"Área de enfoque",fpsmode:"Selección fijo/variable",fps:"Imgs por segundo",lutlcd:"3 LCD Monitor/VF",luthdmi:"1 HDMI",nscustom:"Ajuste (Custom)",nslog:"Ajuste (Log)",flicker:"Modo",hz:"Frecuencia",stab:"Ajuste",
shootmode:"Modo de toma",target:"Pantalla de destino",colorspace:"Espacio cromático entrada",embed:"Incrustar archivo LUT",projectfps:"Imgs por segundo Project",imager:"Modo sensor de imágenes",rawout:"Grab. interna / salida RAW",codec:"Códec",video:"Formato vídeo",quality:"Calidad",bitrate:"Velocidad de bits",desqueeze:"Desreduc. anamorphic",hdrpreview:"Vista prev. SDR LCD/VF",sdrgain:"Ganancia SDR",simul:"Ajuste",proxy:"Ajuste",proxyfmt:"Formato Proxy",proxyaudio:"Canal de audio",interval:"Ajuste",intervaltime:"Tiempo intervalo",intervalframes:"Núm. fotogramas",trigger:"Ajuste",dial:"Dial asignable",dialdir:"Dirección dial asignable",multidial:"Función predeterminada",
scene:"Recuperar memoria interna",look:"Seleccionar",paintreset:"Restabl. ajust. pintura",black:"Negro maestro",blackgamma:"Ajuste",knee:"Ajuste",detail:"Ajuste",matrix:"Ajuste",multimatrix:"Ajuste",tcmode:"Modo",tcrun:"Ejecutar",tcmanual:"Ajuste manual",tcreset:"Restablecer",tcformat:"Formato TC",usbtc:"Código de tiempo USB",tcdisplay:"Visualización datos tiempo",ubmode:"Modo",ubmanual:"Ajuste manual",hdmitc:"Ajuste",cameraid:"ID de cámara",reel:"Núm. carret. cinta",position:"Posición de cámara",naming:"Def. auto. nombr.",updateA:"Soporte(A)",updateB:"Soporte(B)",formatA:"Soporte(A)",formatB:"Soporte(B)",recstatus:"Estado grab/repr",camidshow:"ID de cámara",frameline:"Ajuste",lcdbright:"Brillo",vfbright:"Brillo",gammaassist:"Ajuste",focusmap:"Ajuste",peaking:"Ajuste",zebra:"Ajuste",focusmag:"Ampliación enfoque",audiofmt:"Formato grabación audio",floatwav:"Ajuste",volume:"Volumen",colorscale:"Escala de color",bars:"Barras de color",tally:"Indic. testigo fr.",keylock:"con grab.",touch:"Ajuste",review:"Com. grab",zoom:"Tipo de zoom",gps:"Localización por apli. móvil",menumode:"Oper. modo visualiz. info.",fan:"Ajuste",breathing:"Compensación de variación",pixelrestore:"Restabl. píxeles auto.",clean:"Limpieza del sensor",network:"Selección del tipo de LAN",wifi:"Ajuste",lan:"Ajuste",tether:"Ajuste",bt:"Ajuste",ftp:"Carga automática",stream:"Ajuste",netreset:"Restablecer red",language:"Seleccionar",access:"Lector de pantalla",clock:"Zona horaria",reset:"Restablecer todo",hours:"Horas(sistema)",firmware:"Número de versión",iris:"Iris",autoiris:"Iris automático"};
for(let n=1;n<=4;n++){labels["ch"+n]="Selección de entrada CH"+n;labels["levelmode"+n]="Control de nivel CH"+n;labels["level"+n]="Nivel de entrada CH"+n;labels["wind"+n]="Filtro de viento CH"+n;}
const valueMap={"On":"Act.","Off":"Des.","Auto":"Auto","AF":"Enfoque automático","MF":"Enfoque manual","Angle":"Ángulo","Speed":"Velocidad","Step":"Paso","Continuous":"Continuo","Standard":"Estándar","Backlight":"Contraluz","Spotlight":"Foco","Wide":"Ancho","Zone":"Zona","Flexible Spot":"Punto flexible","Execute":"Ejecutar","Cancel":"Cancel.","Preset":"Predet.","Regen":"Regener.","Clock":"Reloj","Rec Run":"Ejec.grab.","Free Run":"Ejec. libre","Timecode":"C. tiempo","Users Bit":"Bits usuar.","Duration":"Duración","Fix":"Fijo","Internal MIC":"Micrófono interno","Manual":"Manual","Enable":"Habilitar","Disable":"Inhabilitar","Low":"Bajo","Mid":"Medio","High":"Alto","Off(1.0x)":"Desactivado (1,0x)"};
const parse=()=>Object.fromEntries(Object.entries(D.categories).map(([c,s])=>{let g={},k;for(let l of s.trim().split("\n")){if(l[0]==="@"){k=l.slice(1);g[k]=[]}else if(l.trim())g[k].push(l.split("|"))}return [c,g]})),m=parse();
function row(id,label,initial,options,desc,kw="",compat=""){labels[id]=label;return [id,label,initial,options,desc,kw,compat]}
function add(c,g,...r){m[c][g]??=[];m[c][g].push(r)}
function update(id,initial,options){for(let gs of Object.values(m))for(let rs of Object.values(gs)){let r=rs.find(x=>x[0]===id);if(r){if(initial!==null)r[2]=initial;if(options!==null)r[3]=options;return}}}
function move(id,c,g){for(let gs of Object.values(m))for(let rs of Object.values(gs)){let i=rs.findIndex(x=>x[0]===id);if(i>=0){m[c][g].push(rs.splice(i,1)[0]);return}}}
function order(c,g,ids){let rs=m[c][g];m[c][g]=[...ids.map(id=>rs.find(r=>r[0]===id)).filter(Boolean),...rs.filter(r=>!ids.includes(r[0]))]}
update("shootmode","Cine EI",null);update("projectfps","25",null);update("imager","FFc 3.8K 16:9",null);update("codec","X-OCN LT",null);update("colorspace","S-Gamut3/SLog3",null);update("ei","3200EI",null);update("wbtemp","3200K","RANGE:2000:15000:10:K");update("afshift","5",null);update("speed","1/25",null);update("speedcont","1/25,02",null);update("tcformat","NDF",null);update("position","C","C;L;R");update("cameraid","A","A;B;C;D;E;F;G;H;I;J;K;L;M;N;O;P;Q;R;S;T;U;V;W;X;Y;Z");update("look","s709","s709;709(800%);S-Log3;ACESproxy;ACEScct");update("hdmiformat","1920×1080P","1920×1080P;3840×2160P");update("hdmidisplay","On",null);update("frameline","On","On;Off");update("firmware","V1,00",null);update("language","Español","English;Español;Français;Deutsch;Italiano;Português;日本語");update("hours","3h",null);update("fan","Auto","Auto;Minimum;Off in Rec");m.Technical["Fan Control"].find(r=>r[0]==="fan")[4]="Selecciona el modo de ventilación. En la cámara real, la protección térmica puede activar el ventilador incluso en Des. en gr. No se simula temperatura.";update("gps","Off","On;Off");update("tally","On","On;Off");update("focusmap","Off","On;Off");update("keylock","Disable","Enable;Disable");update("network","Off","P. acc. LAN inal. 2,4G;P. acceso LAN inal. 5G;Estación LAN inalámbr.;LAN cableada;Off");update("lan","Off","On;Off");update("bt","Off","On;Off");update("ftp","Off","On;Off");update("zoomlever","3",null);update("breathing","Off","On;Off");
move("wbtemp","Shooting","White Balance");
const A=(c,g,id,l,initial,o,desc,kw,compat)=>add(c,g,...row(id,l,initial,o,desc,kw,compat));
const S=(g,...r)=>A("Shooting",g,...r), M=(g,...r)=>A("Monitoring",g,...r), T=(g,...r)=>A("Technical",g,...r), N=(g,...r)=>A("Network",g,...r), U=(g,...r)=>A("Maintenance",g,...r), Au=(g,...r)=>A("Audio",g,...r);
S("Auto Exposure","agcpoint","Punto de AGC","F2,8","","Punto de entrada de la ganancia automática.","agc iris");
S("Auto Exposure","ashutlimit","Límite de A.SHT","1/2000","","Límite de obturación automática.","shutter");
S("Auto Exposure","ashutpoint","Punto de A.SHT","F11","","Punto de intervención del obturador automático.","shutter");
S("Auto Exposure","highlightcut","Recort. dem. brill.","Off","On;Off","Reduce la respuesta de exposición ante zonas muy brillantes.","highlight");
order("Shooting","Auto Exposure",["aelevel","aemode","aespeed","agc","agclimit","agcpoint","autoshut","ashutlimit","ashutpoint","highlightcut"]);
S("White Balance","wbtint","Tono","0","RANGE:-99:99:1:","Desplazamiento de tono.","tint verde magenta");
S("White Balance","wbr","Ganancia R","0","RANGE:-99:99:0.1:","Ajusta componente roja.","red rojo");
S("White Balance","wbb","Ganancia B","0","RANGE:-99:99:0.1:","Ajusta componente azul.","blue azul");
S("White Balance","wbpreset","Est. en valor predetermin.","","3200K ±00;4300K ±00;5500K ±00;Cancel","Recupera un balance de referencia.","preset kelvin");
S("White Balance Setting","wbsmooth","Blanco progresivo","2","1;2;3","Suaviza transición del balance de blancos.","white balance");
S("White Balance Setting","atwspeed","Velocidad ATW","3","1;2;3;4;5","Velocidad del seguimiento automático.","atw");
S("Focus","subject","AF reconocimiento motivo","Off","AF solo humano;AF prioridad humano;AF priorid. animal/ave;AF prioridad de animal;AF de prioridad de ave;Off","Selecciona tipo de sujeto reconocido.","face eye animal ave","Requiere objetivo AF compatible.");
S("Focus","subjectsel","Selecc. destino reconocim.","","","Selección de sujeto para reconocimiento.","tracking");
S("Focus","touchmf","Función táctil en MF","AF de seguimiento","AF de seguimiento","Función de enfoque táctil en modo manual.","touch tracking");
S("Focus","multiselect","Función del multiselector","Cursor-selector motivo","Cursor-selector motivo;Puntero","Determina si el multiselector elige sujeto o mueve puntero.","joystick");
S("Focus","pointercolor","Color del puntero","Rojo","Naranja;Blanco;Amarillo;Cian;Verde;Magenta;Rojo;Azul","Color del puntero AF.","cursor");
S("Focus","pointeredge","Borde del puntero","On","On;Off","Activa el contorno del puntero.","cursor");
S("Focus","afassist","Ayuda de AF","On","On;Off","Ayuda al enfoque automático.","af");
S("Focus","afsearch","Acción objetivo si no se puede AF","Deten. búsqueda enfoq","Seguir búsqueda enfoq;Deten. búsqueda enfoq","Comportamiento ante fallo de enfoque.","af");
S("LUT On/Off","lutproxy","2 Proxy/Remote Live View","Off","On;Off","Aplica LUT a proxy y monitor remoto.","lut proxy");
order("Shooting","LUT On/Off",["luthdmi","lutproxy","lutlcd"]);
S("Noise Suppression","nslevel","Nivel de supresión de ruido","Mid","Low;Mid;High","Intensidad de reducción de ruido.","denoise");
S("Image Stabilization","focal","Distancia focal","11mm","8mm;9mm;10mm;11mm;12mm;13mm;14mm;15mm;16mm;17mm;135mm;150mm;180mm;200mm;210mm;250mm;300mm;350mm","Distancia focal de referencia para estabilización; lista observada parcial.","ibis focal");
A("Paint/Look","Base Look","lookdelete","Borrar","","Execute;Cancel","Borra un look de usuario; acción no destructiva en la simulación.","lut");
A("Paint/Look","Base Look","lookdeleteall","Borrar todo","","Execute;Cancel","Borra looks de usuario; operación real no simulada.","lut");
A("Paint/Look","Base Look","lookimport","Importar desde soporte(B)","","","Importa LUT desde ranura B; selector pendiente.","lut");
A("Paint/Look","Base Look","lookcloud","Importar desde nube(priv.)","","","Importación desde nube privada; no se conecta a servicios reales.","lut");
A("Paint/Look","Base Look","lookcloudshared","Imp. desde nube(compart.)","","","Importación desde nube compartida.","lut");
A("Paint/Look","Base Look","lookinput","Entrada","SG3C/SL3","READ","Gama de entrada del look.","lut");
A("Paint/Look","Base Look","lookoutput","Salida","BT.709","READ","Gama de salida del look.","lut");
A("Paint/Look","Base Look","lookev","Desviac. nivel EA","0EV","","Desviación de nivel de exposición del look.","ev");
order("TC/Media","Clip Name Format",["naming","cameraid","reel","position"]);
const hud=[["fps","Imgs por segund."],["shutter","Obturador"],["iris","Iris"],["iso","ISO/gananc./índ. exp."],["ae","Modo exposición automát."],["aelevel","Nivel EA"],["wb","Balance de blancos"],["battery","Batería restante"],["gps","GPS"],["sensor","Modo sensor de imágenes"],["desqueeze","Desreducir anamorphic"],["base","Base ISO/sensibilidad"],["format","Formato grabac."],["look","Look de grabación"],["level","Indicador de nivel"],["focus","Modo de enfoque"],["area","Indicador área de enfoque"],["recognition","Cuadro reconocim. motivo"],["tracking","Puntero AF de seguimiento"],["focusmark","Indicador de enfoque"],["lens","Información de objetivo"],["warning","Advert. niv. vídeo"],["gamma","Ayuda visualizac. gamma"],["signal","Señal víd."],["tcstatus","Estado TC"],["outlook","Look de salida"],["trigger","Control de grabación HDMI"],["network","Estado de red"],["transfer","Estado de transfer. archivos"],["stream","Estado de transmisión"],["stab","Estabilización imagen"],["uwp","Nivel de RF del UWP"],["audio","Medidor del nivel de audio"],["tc","C. tiempo"],["lookname","Nombre Look"],["recframe","Cuadro estado grabación"],["tally","Testigo"],["clip","Nombre del clip"],["media","Estado de soporte"]];
for(const [id,l] of hud)M("Display On/Off","show_"+id,l,["lens","signal","uwp"].includes(id)?"Off":"On","On;Off","Muestra u oculta este indicador en la salida de información.","hud display "+l);
M("Display On/Off","show_zoom","Posición del zoom","Distancia focal","Distancia focal;Número;Barra;Off","Forma de mostrar posición de zoom.","hud zoom");
order("Monitoring","Display On/Off",["camidshow",...hud.map(([id])=>"show_"+id), "show_zoom","recstatus"]);
M("Frame Line","linecolor","Color","Blanco","Blanco;Amarillo;Cian;Verde;Magenta;Rojo;Azul","Color de líneas de fotograma.","frame guide");
M("Frame Line","center","Marcador de centro","Off","On;Off","Muestra marca central.","crosshair");
M("Frame Line","safe","Zona de seguridad","Off","On;Off","Activa zona segura.","safe area");
M("Frame Line","safearea","Área de seguridad","90%","80%;90%;92,5%;95%","Tamaño de zona de seguridad.","safe");
M("Frame Line","aspectmarker","Marcador de aspecto","Off","On;Off","Muestra límites de relación de aspecto.","aspect");
M("Frame Line","aspectmask","Máscara aspecto","12","RANGE:0:15:1:","Intensidad de máscara.","mask");
M("Frame Line","aspectselect","Selección de aspecto","16:9","13:9;14:9;15:9;16:9;17:9;1,66:1;1,85:1;2,35:1","Relación de aspecto de guía; lista parcial observada.","aspect");
M("Frame Line","aspectsafe","Z. seguridad asp.","Off","On;Off","Zona segura de aspecto.","aspect safe");
M("Frame Line","aspectarea","Á. seguridad asp.","90%","80%;90%;95%","Tamaño de zona segura de aspecto.","aspect safe");
M("Frame Line","customaspect","Relac. aspecto personaliz.","01,00:01,00","TEXT","Relación de aspecto personalizada.","aspect");
M("Frame Line","frameguide","Guía de fotograma","Off","On;Off","Activa guía adicional.","frame");
M("Frame Line","marker100","Marcador 100%","Off","On;Off","Muestra límite completo de imagen.","frame");
M("Frame Line","userbox","Caja de usuario","Off","On;Off","Activa rectángulo de usuario.","box");
M("Frame Line","boxwidth","Ampl. caja usuar.","240","RANGE:1:1920:1:","Anchura de caja; rango provisional.","box");
M("Frame Line","boxheight","Altura caja usuar.","135","RANGE:1:1080:1:","Altura de caja; rango provisional.","box");
M("Frame Line","boxx","Pos. H caja usuar.","0","RANGE:-960:960:1:","Posición horizontal; rango provisional.","box");
M("Frame Line","boxy","Pos. V caja usuar.","0","RANGE:-540:540:1:","Posición vertical; rango provisional.","box");
M("LCD Monitor Setting","lcdflip","Monitor LCD voltear h/v","Auto","Auto;Voltear horizontalment.;Voltear horizon. & vert.;Sin voltear","Giro del monitor.","flip");
M("Dimming","dimming","Ajuste","Off","On;Off","Atenúa imagen de monitoreo.","dim");
M("Dimming","dimlevel","Nivel de atenuación","Mid","Low;Mid;High","Intensidad de atenuación.","dim");
M("Dimming","dimcolor","Color","B&W","B&W;Color","Color de imagen atenuada.","dim");
M("Zebra","zebrawidth","Abertura cebra1","10%","RANGE:1:20:1:%","Anchura de banda de cebra 1.","zebra ire");
Au("Audio Input","audioref","Nivel de referencia","-20dB","-20dB","Nivel de referencia de entrada.","audio db");
Au("Audio Input","audiolevel","Nivel de entrada de audio","99","RANGE:0:99:1:","Nivel global de entrada.","gain");
Au("Audio Input","limiter","Modo limitador","Off","On;Off","Control de limitador de audio.","limiter");
for(let n of [12,34])Au("Audio Input","agcmode"+n,"Modo AGC CH"+String(n).split("").join("&"),"Estéreo","Mono;Estéreo","Acopla o separa canales de control automático.","audio agc");
Au("Audio Input","agcspec","Especificac. AGC","-6dB","-6dB","Especificación del AGC.","audio");
Au("Audio Input","tone1k","Tono 1kHz en barras color","Off","On;Off","Activa tono de referencia.","audio test");
Au("Audio Output","monitorch","CH de monitor","CH1/CH2","CH1/CH2;CH3/CH4;MEZCLA DE TODO;CH1;CH2;CH3;CH4","Canales de escucha.","monitor audio");
Au("Audio Output","liveaudio","Auricular. vivo/procesado","Vivo","Vivo;Procesado","Escucha directa o procesada.","headphones");
Au("Audio Output","audiomono","Auriculares mono/estéreo","Estéreo","Mono;Estéreo","Modo de escucha.","headphones");
Au("Audio Output","alarm","Nivel de alarma","3","0;1;2;3;4;5;6;7","Nivel de señales acústicas.","alarm");
Au("Audio Output","hdmiaudio","CH de salida HDMI","CH1/CH2","CH1/CH2;CH3/CH4","Canales de audio HDMI.","hdmi");
order("Audio","Audio Output",["monitorch","volume","liveaudio","audiomono","alarm","hdmiaudio"]);
T("Alerts & Tally","tallyrear","Indic. testigo tras.","On","On;Off","Activa testigo trasero.","tally");
T("Alerts & Tally","tallyctrl","Control testigo","Interno","Interno","Fuente de control del testigo.","tally");
T("Alerts & Tally","recbeep","Bip ini./det.grab.","0","0;1;2;3;4;5;6;7","Nivel de pitido inicio/fin.","beep");
T("Key Lock","lockmode","Ajuste","Disable","Enable;Disable","Bloquea controles.","lock");order("Technical","Key Lock",["lockmode","keylock"]);
for(const [id,l,initial] of [["zoom1","1.er zoom (espera)","3"],["zoom2","2.o zoom (espera)","8"],["zoom3","1.er zoom (grabación)","3"],["zoom4","2.o zoom (grabación)","8"]])T("Zoom Lever Speed",id,l,initial,"1;2;3;4;5;6;7;8","Velocidad de palanca zoom.","zoom");
m.Technical["Zoom Lever Speed"]=m.Technical["Zoom Lever Speed"].filter(r=>r[0]!=="zoomlever");
T("Lens","zoomdirection","Dirección anillo de zoom","Izqui.(W)/Derecha(T)","","Dirección de giro del anillo.","zoom");
for(const [id,l] of [["shadecomp","Compensación de sombras"],["chromacomp","Compens. aberración crom."],["distortion","Compensac. de distorsión"]])T("Lens",id,l,"Auto","Auto;Off","Corrección óptica compatible con el objetivo.","lens");
T("Lens","focusdist","Formato distancia enfoque","Metro","Metro;Pie","Unidad de distancia de enfoque.","focus");
order("Technical","Lens",["zoomdirection","shadecomp","chromacomp","distortion","breathing","focusdist"]);
N("Network Setup","mobileapp","Conf. para aplicación móvil","","","Configuración de conexión a aplicación.","app");
N("Network Setup","authshow","Mostrar aj. autentic. acceso","","","Muestra autenticación; datos reales no almacenados.","login");
N("Network Setup","authedit","Editar la autenticación","","","Edita autenticación de acceso; operación pendiente.","login");order("Network","Network Setup",["mobileapp","network","authshow","authedit"]);
N("Wired LAN","lancam","Ctrl a distancia de cámara","Disable","Enable;Disable","Permite control remoto por red.","ethernet");
N("Wired LAN","landetails","Ajustes de detalles","","","Ajustes de red cableada.","ip");
N("Wired LAN","lanip","Dirección IP","---","READ","Dirección virtual no asignada.","ip");
N("Wired LAN","lanmask","Máscara de subred","---","READ","Máscara virtual no asignada.","ip");
N("Wired LAN","lanmac","Dirección MAC","---","READ","Identificador no publicado.","mac");
N("Bluetooth","pair","Emparejamiento","","","Emparejamiento Bluetooth; no conexión real.","bluetooth");
N("Bluetooth","paired","Gest. dispos. emparejado","0/15","READ","Dispositivos emparejados.","bluetooth");
N("Bluetooth","btaddr","Dirección del dispositivo","---","READ","Identificador no publicado.","bluetooth");
N("File Transfer","ftpproxy","Carga automática (proxy)","Off","On;Off","Carga automática de proxy.","ftp");
N("File Transfer","ftpserver","Servidor carga predetermin.","Server Settings1","Server Settings1;Server Settings2;Server Settings3","Servidor predeterminado.","ftp");
N("File Transfer","ftpclear","Borrar trabajos finalizados","","Execute;Cancel","Limpia historial virtual.","ftp");
N("File Transfer","ftpclearall","Borrar todos los trabajos","","Execute;Cancel","Limpia cola virtual.","ftp");
for(let i=1;i<=3;i++)N("File Transfer","ftpserver"+i,"Ajustes de servidor"+i,"Server Settings"+i,"","Configuración del servidor; edición pendiente.","ftp");
N("Stream","streamdest","Selección de destino","RTMP/RTMPS 1","RTMP/RTMPS 1;RTMP/RTMPS 2;RTMP/RTMPS 3;SRT-Caller 1;SRT-Caller 2;SRT-Caller 3","Selecciona perfil de transmisión.","stream srt rtmp");
for(let i=1;i<=3;i++){N("Stream","rtmp"+i,"RTMP/RTMPS "+i,"RTMP/RTMPS "+i,"","Perfil RTMP; editor pendiente.","stream");N("Stream","srt"+i,"SRT-Caller "+i,"SRT-Caller "+i,"","Perfil SRT; editor pendiente.","stream");}
U("Clock Set","dateformat","Modo fecha","DDMMAA","AAMMDD;MMDDAA;DDMMAA","Orden de fecha.","date");
U("Clock Set","clockformat","12h/24h","24h","12h;24h","Formato de hora.","clock");
U("Clock Set","date","Fecha","09/12/2026","TEXT","Fecha de práctica; no cambia el reloj del sistema.","date");
U("Clock Set","clocktime","Hora","16:31:47","TEXT","Hora de práctica.","clock");
U("Clock Set","autotime","Correcc. auto. fecha/hora","On","On;Off","Corrección automática de fecha y hora.","clock");
U("Clock Set","autozone","Correcc. auto. zona horaria","On","On;Off","Corrección automática de zona horaria.","clock");
update("clock","UTC +01:00 Europa C.","TEXT");
U("Hours Meter","hourreset","Horas(restablecibles)","3h","READ","Horas de referencia de la unidad filmada.","hours");
U("Hours Meter","resethours","Restablecer","","Execute;Cancel","Restablecimiento virtual del contador.","hours");
U("Firmware","fwupdate","Actualización del firmware","","","No se instala firmware real.","firmware");
U("Firmware","lensversion","Versión de objetivo","V--","READ","Versión de objetivo no conectado.","firmware lens");
// Dimming appears at 4-9; keep unobserved groups separate.
let mg=m.Monitoring, ordered={};for(const k of ["Output On/Off","Output Format","Output Display","Display On/Off","Frame Line","LCD Monitor Setting","VF Setting","Gamma Display Assist","Dimming","Focus Map","Peaking","Zebra","Focus Magnifier"])if(mg[k])ordered[k]=mg[k];m.Monitoring=ordered;
// Additional menu choices cross-checked against the ILME-FX5/FX5B Help Guide.
Object.assign(valueMap,{"Minimum":"Mínimo","Off in Rec":"Des. en gr","Left(W)/Right(T)":"Izqui.(W)/Derecha(T)","Right(W)/Left(T)":"Derecha(W)/Izqui.(T)","B&W":"B/N"});
Object.assign(labels,{"review":"Ajuste","btzoom":"Tipo veloc. zoom","usb":"Modo conex. USB (PORT1)","power":"Ahorro de energía","lcdbright":"Brillo del monitor LCD","vfbright":"Brillo del visor","zebra":"Ajuste","focusmag":"Destino botón ampl. enfoque"});
update("review","Clip","3s;10s;Clip");
update("zoom","Optical Zoom Only","Optical Zoom Only;On(Clear Image Zoom)");
update("btzoom","Variable","Variable;Fixed");
update("usb","Off","Off;USB Remote;USB Tethering");
update("power","5min","Off;30min;5min;2min;1min");
update("zoomdirection","Left(W)/Right(T)","Left(W)/Right(T);Right(W)/Left(T)");
update("lcdbright","8","RANGE:1:15:1:");
update("vfbright","3","RANGE:1:7:1:");
update("zebra","Off","Off;Zebra1;Zebra2");
update("focusmag","LCD Monitor/VF","LCD Monitor/VF;HDMI");
T("Exposure Assist","falsecolor","Falso color","Off","On;Off","Selecciona falso color. La superposición no se renderiza.","exposición");
T("Exposure Assist","falsecolorhdmi","Destino: HDMI","On","On;Off","Selecciona HDMI para la ayuda de exposición virtual.","exposición");
T("Exposure Assist","falsecolorlcd","Destino: Monitor LCD/VF","On","On;Off","Selecciona el monitor o visor para la ayuda de exposición virtual.","exposición");
T("Test Signals","bartype","Tipo de barras de color","ARIB","ARIB;100%;75%;SMPTE","Selecciona el patrón de referencia. El LCD muestra una sola representación de práctica.","barras");
T("Zoom","clearzoomtype","Tipo de zoom imagen clara","Smooth Priority","Optical Zoom Priority;Smooth Priority","Selecciona la prioridad del zoom de imagen clara.","zoom");
T("Bluetooth Zoom","btstandby","Velocidad fija (espera)","3","1;2;3;4;5;6;7;8","Velocidad del mando Bluetooth en espera; no usa hardware real.","zoom mando");
T("Bluetooth Zoom","btrec","Velocidad fija (grabación)","3","1;2;3;4;5;6;7;8","Velocidad del mando Bluetooth en grabación; no usa hardware real.","zoom mando");
T("USB","usb2","Modo conex. USB (PORT2)","Off","Off;USB Timecode;USB Remote","Selecciona la función virtual del segundo puerto USB.","conectividad");
T("Power Settings","powertemp","Temp. APAGA auto","Standard","Standard;High","Ajuste de menú; no se simula temperatura.","energía temperatura");
T("Power Settings","powerusb","Alimentación USB","Auto","Auto;PORT1;PORT2;Off","Ajuste de menú; no activa un puerto real.","alimentación");
M("LCD Monitor Setting","lcdcolor","Modo color del monitor LCD","Color","Color;B&W","Ajuste de menú del color del LCD.","monitor");
M("VF Setting","vfselect","Selección monitor LCD/VF","LCD Priority Auto","LCD Priority Auto;VF Priority Auto;LCD Monitor;VF","Preferencia del monitor o visor en el menú.","visor");
M("VF Setting","vfcolor","Modo color del visor","Color","Color;B&W","Ajuste de menú del color del visor.","visor");
M("VF Setting","vfmagnification","Aumento del visor","Standard","Standard;Zoom Out","Ajuste de menú de la ampliación del visor.","visor");
M("VF Setting","vfhdr","Imagen HDR en el visor","HDR","HDR;SDR(LCD Like)","Ajuste de menú de visualización HDR del visor.","visor hdr");
M("Peaking","peakinglevel","Nivel de resalte","Mid","High;Mid;Low","Ajusta el nivel del resalte; no procesa imagen real.","enfoque");
M("Peaking","peakingcolor","Color","B&W","B&W;Red;Yellow;Blue","Ajusta el color del resalte.","enfoque");
M("Zebra","zebra1","Nivel cebra1","70%","RANGE:0:109:1:%","Ajusta el nivel de cebra1.","exposición");
M("Zebra","zebra2","Nivel cebra2","100%","RANGE:0:109:1:%","Ajusta el nivel de cebra2.","exposición");
order("Technical","Exposure Assist",["falsecolor","falsecolorhdmi","falsecolorlcd","colorscale"]);
order("Monitoring","LCD Monitor Setting",["lcdbright","lcdcolor","lcdflip"]);
order("Monitoring","VF Setting",["vfselect","vfbright","vfcolor","vfmagnification","vfhdr"]);
order("Monitoring","Zebra",["zebra","zebra1","zebrawidth","zebra2"]);
D.categories=Object.fromEntries(Object.entries(m).map(([c,gs])=>[c,Object.entries(gs).map(([g,rs])=>"@"+g+"\n"+rs.map(r=>r.join("|")).join("\n")).join("\n")]));
D.quick.Project=["colorspace","projectfps","imager","codec","desqueeze","video","quality"];
D.quick["TC/Media"]=["tcmode","tcrun","tcdisplay","tcmanual","cameraid","reel","position","formatA","formatB"];
window.FX5_REFERENCE={cats,groupNames,labels,valueMap,cat:c=>cats[c]||c,group:g=>groupNames[g]||g,label:r=>labels[r.id]||r.label,value:(id,x)=>{if(x==null)return "—";if(["lutlcd","luthdmi","lutproxy"].includes(id))return x==="On"?"LUT activado":"LUT desactivado";if(id==="projectfps"||id==="imager"||id==="angle"||id==="anglecont"||id==="desqueeze")return (valueMap[x]||String(x)).replace(/(\d)\.(\d)/g,"$1,$2");return valueMap[x]||x}};
})();