/* Research edition: model-specific subsets, not exhaustive firmware menus.
   Rows: id|label|options|Spanish explanation|search terms|restriction.
   Values in lists are practice choices, not a certified combination matrix. */
window.buildCameraMenu=(p)=>{
const R={},g=[];
function group(name,lines){let ids=[];for(let line of lines.trim().split("\n")){if(!line.trim())continue;let [id,label,options="",description="",keywords="",rule=""]=line.split("|");R[id]={id,label,options:options?options.split(";"):[],description,keywords,rule,group:name};ids.push(id)}g.push({name,ids})}
const is=(...a)=>a.includes(p.variant), sony=p.family.startsWith("sony"), modern=p.family==="sony-new", nikon=p.family==="nikon", canon=p.family==="canon", fuji=p.family==="fuji", cine=p.family==="canon-cine", action=p.family==="action", handy=p.family==="handy", grip=p.family==="grip", bmd=p.family==="bmd", leica=p.family==="leica";
const t=(id,label,opts,desc,kw="",rule="")=>[id,label,opts,desc,kw,rule].join("|");
const join=(...a)=>a.filter(Boolean).join("\n");
const on="Off;On", wb=t("wb",fuji?"WHITE BALANCE":leica?"W.BALANCE":"White Balance","Auto;Daylight;Cloudy;Shade;Tungsten;Fluorescent","Ajusta la reproducción de blancos según la iluminación.","wb balance blancos kelvin temperatura color");
const iso=(label="ISO",options="Auto;100;200;400;800;1600;3200;6400")=>t("iso",label,options,"Sensibilidad de captura o selección automática.","asa gain ganancia exposición");
const af=(label="Focus Mode",options="AF-S;AF-C;MF")=>t("af",label,options,"Modo de enfoque, continuo, único o manual según el equipo.","autofocus seguimiento enfoque manual","lens");
const format=t("format","Format","Execute;Cancel","Formatea el soporte seleccionado; borra las capturas virtuales.","tarjeta sd borrar inicializar","media");
const language=t("language","Language","English;Español","Preferencia de idioma de práctica; las etiquetas de referencia no se traducen automáticamente.","idioma");
const sound=t("sound","Sound Recording","On;Off","Habilita la captura de audio.","micrófono mute audio");
const grid=t("grid","Grid Line",on,"Superpone líneas de composición.","cuadrícula tercios");
const zebra=t("zebra","Zebra Display",on,"Muestra regiones con luminancia elevada.","cebra ire exposición");
const peaking=t("peaking","Peaking Display",on,"Realza bordes para comprobar enfoque manual.","focus peaking");
const beep=t("beep","Beep",on,"Activa las señales sonoras de funcionamiento.","pitido");
const reset=t("reset","Reset","Execute;Cancel","Restaura esta simulación, no el dispositivo real.","restablecer fábrica");
const playback=t("delete","Delete","Execute;Cancel","Elimina la última captura virtual.","borrar reproducción","capture");
const slot=t("slot","Recording Media",p.media.map((_,i)=>"Slot "+(i+1)).join(";"),"Elige soporte de destino de la simulación.","tarjeta memoria slot","media");
const quality=t("quality",fuji?"IMAGE QUALITY":nikon?"Image quality":canon?"Image quality":sony?"File Format":"QUALITY",fuji?"FINE;NORMAL;RAW;FINE+RAW;NORMAL+RAW":nikon?"NEF (RAW);JPEG fine;JPEG normal;JPEG basic;NEF (RAW) + JPEG fine":canon?"JPEG;RAW;RAW+JPEG":leica?"Fine;Standard;RAW":"JPEG;RAW;RAW & JPEG","Elige archivo procesado o datos RAW.","jpg jpeg raw fotografía");
const picture=t("picture",fuji?"FILM SIMULATION":nikon?"Set Picture Control":canon?"Picture Style":"Creative Style",fuji?"PROVIA;Velvia;ASTIA;CLASSIC CHROME;ACROS;ETERNA;Classic Neg.":nikon?"Auto;Standard;Neutral;Vivid;Monochrome;Portrait;Landscape;Flat":"Standard;Neutral;Vivid;Portrait;Landscape;Monochrome","Selecciona aspecto de imagen.","color look perfil simulación película");
const photoDrive=t("drive","Drive Mode","Single;Continuous;Self-timer","Modo disparo individual, continuo o temporizado.","ráfaga timer");
const mRes=is("gfx50","5ds")?"Full HD":is("gfx100ii")?"8K;4K;Full HD":is("z8","r5","r5ii")?"8K;4K;Full HD":"4K;Full HD";
const resolution=t("res",fuji?"MOVIE MODE":nikon?"Frame size/frame rate":canon?"Movie rec. size":"Record Setting",mRes,"Selecciona resolución de vídeo; combinación exacta con códec pendiente.","video resolución 4k 8k hd","idle");
const shutter=t("shutter","Shutter Speed","1/25;1/50;1/100;1/125;1/250;1/500;1/1000;1/2000","Tiempo de exposición (selección de práctica).","obturador velocidad exposición");
const aperture=t("aperture","Aperture","f/2.8;f/4;f/5.6;f/8;f/11;f/16","Abertura virtual del objetivo.","iris diafragma","lens");
if(sony){
if(!modern){
group("Camera Settings1",join(quality,t("raw","RAW File Type","Compressed;Uncompressed","Compresión de archivo RAW.","arw","raw"),t("jpeg","JPEG Quality","Extra fine;Fine;Standard","Compresión de JPEG.","jpg","jpeg"),t("aspect","Aspect Ratio","3:2;16:9","Proporción de imagen.","encuadre"),photoDrive,af(),t("area","Focus Area","Wide;Zone;Center;Flexible Spot;Expand Flexible Spot;Lock-on AF","Área de enfoque.","tracking","lens"),iso(),wb,picture,t("pp","Picture Profile","Off;PP1;PP2;PP3;PP4;PP5;PP6;PP7;PP8;PP9;PP10","Perfil gamma y color.","slog hlg pp"),t("longnr","Long Exposure NR",on,"Reducción de ruido de exposición larga.","ruido","mechanical")));
group("Camera Settings2",join(t("codec","File Format","XAVC S 4K;XAVC S HD;AVCHD","Formato de grabación de vídeo.","codec","idle"),t("rate","Record Setting","25p 60M;25p 100M","Cadencia y tasa de datos; se ajusta al formato y sistema de vídeo.","fps bitrate","idle"),sound,t("silent","Silent Shooting",on,"Activa obturador electrónico; Off permite cortina mecánica.","obturador mecánico electrónico"),t("efcs","e-Front Curtain Shut.","On;Off","Primera cortina electrónica; Off permite obturación mecánica de ambas cortinas.","efcs mecánico","mechanical"),t("stab","SteadyShot",on,"Estabilización de imagen.","ibis"),zebra,grid,peaking));
group("Network",t("airplane","Airplane Mode",on,"Desactiva comunicaciones inalámbricas.","wifi bluetooth"));
}else{
group("Main",join(iso(),shutter,aperture,wb));
group("Shooting",join(quality,t("raw","RAW File Type",is("sonyS","sonyFX")?"Compressed;Uncompressed":"Compressed","Compresión RAW.","arw","raw"),t("codec","File Format","XAVC HS 4K;XAVC S 4K;XAVC S HD;XAVC S-I 4K;XAVC S-I HD","Formato de vídeo.","h264 h265 all intra","idle"),t("rate","Movie Settings","25p;50p;100p","Cadencia de proyecto; lista parcial.","fps bitrate","idle"),t("sq","S&Q Settings",on,"Activa modo de práctica cámara lenta/rápida.","slow motion"),sound,t("stab","SteadyShot","Off;Standard;Active","Modo de estabilización de vídeo.","ibis"),is("sonyFX")?t("log","Log Shooting Setting","Off;Flexible ISO;Cine EI Quick;Cine EI","Flujo de exposición Log en firmware compatible.","slog cine ei"):t("pp","Picture Profile","Off;PP1;PP2;PP3;PP4;PP5;PP6;PP7;PP8;PP9;PP10;PP11","Perfil gamma y color.","slog hlg scinetone"),t("silent","Silent Mode",on,"Reduce ruido mediante configuración silenciosa.","obturador electrónico")));
group("Exposure/Color",join(iso("ISO"),wb,t("meter","Metering Mode","Multi;Center;Spot;Entire Screen Avg.;Highlight","Medición de exposición.","fotómetro"),zebra));
group("Focus",join(af(),t("area","Focus Area","Wide;Zone;Center Fix;Spot;Expand Spot;Tracking","Área de enfoque.","tracking","lens"),peaking));
}
group("Playback",playback);group("Setup",join(t("pal","NTSC/PAL Selector","PAL;NTSC","Cambia sistema de frecuencias.","fps 50 60","idle"),format,language,grid,reset));group("My Menu",t("favorite","Add Item","Add;Cancel","Añade el ajuste seleccionado anteriormente a favoritos del simulador.","favoritos"));
}else if(nikon){
group("Playback Menu",join(playback,t("review","Image Review",on,"Muestra la foto tras captura.","revisión")));
group("Photo Shooting Menu",join(t("bank","Shooting Menu Bank","A;B;C;D","Selecciona banco de configuración.","preset"),quality,t("area","Choose Image Area","FX;DX;1:1;16:9","Área de sensor de práctica.","crop recorte"),iso("ISO sensitivity settings"),wb,picture,t("ad","Active D-Lighting","Off;Low;Normal;High;Extra high;Auto","Conserva detalle tonal.","hdr"),t("longnr","Long exposure NR",on,"Reduce ruido de exposiciones prolongadas.","ruido"),t("highnr","High ISO NR","Off;Low;Normal;High","Controla ruido de JPEG.","grano"),t("interval","Interval timer shooting",on,"Captura a intervalos.","timelapse"),is("z8")?t("silent","Silent mode",on,"Silencia señales y funcionamiento compatible; Z8 usa obturador electrónico.","electrónico no mecánico"):""));
group("Movie Shooting Menu",join(resolution,t("codec","Movie file type",is("z8")?"N-RAW;ProRes RAW;ProRes 422 HQ;H.265;H.264":"MOV;MP4","Formato de archivo de vídeo.","codec raw","idle"),sound,t("mic","Microphone sensitivity","Auto;Manual;Off","Control del micrófono.","audio"),t("wind","Wind noise reduction",on,"Reduce ruido de viento.","audio")));
group("Custom Settings Menu",join(af(is("z8")?"Focus mode":"AF Mode"),t("afprio","AF-C priority selection","Release;Focus","Prioriza disparo o enfoque.","autofocus","lens"),t("flashsync","Flash sync speed","1/250 s;1/200 s;1/160 s","Velocidad de sincronización de flash.","flash"),peaking));
group("Setup Menu",join(format,language,reset));if(is("d850"))group("Retouch Menu",t("retouch","NEF (RAW) processing","Execute;Cancel","Procesado interno de RAW; operación física pendiente.","raw","capture"));group("My Menu",t("favorite","Add items","Add;Cancel","Marca el último ajuste como favorito.","favoritos"));
}else if(fuji){
group("IMAGE QUALITY SETTING",join(quality,t("size","IMAGE SIZE","L 4:3;M 4:3;S 4:3","Tamaño de imagen de práctica.","megapixeles","jpeg"),t("raw","RAW RECORDING","Uncompressed;Lossless Compressed;Compressed","Compresión RAW; opciones exactas pendientes por firmware.","raw","raw"),picture,wb,t("dr","DYNAMIC RANGE","DR100;DR200;DR400;AUTO","Rango dinámico de imagen.","altas luces"),t("grain","GRAIN EFFECT","Off;Weak;Strong","Simula grano de película.","film"),t("nr","LONG EXPOSURE NR",on,"Reducción ruido larga exposición.","noise")));
group("AF/MF SETTING",join(af("FOCUS MODE","Single AF;Continuous AF;Manual Focus"),t("area","AF MODE","Single Point;Zone;Wide/Tracking","Área de enfoque.","tracking","lens"),t("face","FACE/EYE DETECTION SETTING",on,"Detección facial y ocular.","eye af","lens"),peaking));
group("SHOOTING SETTING",join(iso("ISO"),t("timer","SELF-TIMER","Off;2 sec;10 sec","Temporizador.","timer"),t("stab","IS MODE","Off;Continuous;Shooting Only","Estabilización.","ibis"),t("silent","SHUTTER TYPE","Mechanical Shutter;Electronic Shutter;Mechanical + Electronic","Tipo de obturador.","mecánico electrónico")));
group("FLASH SETTING",t("flash","FLASH FUNCTION SETTING","TTL;Manual;Off","Control de flash compatible.","flash","mechanical"));
group("MOVIE SETTING",join(resolution,!is("gfx50")?t("codec","FILE FORMAT",is("gfx100ii")?"H.265;H.264;ProRes":"H.265;H.264","Formato de grabación.","codec","idle"):"",!is("gfx50")?t("log","F-Log/HLG RECORDING","Off;F-Log;HLG","Curva de grabación Log/HDR.","flog","idle"):"",sound));
group("SET UP",join(format,language,beep,reset));group("MY MENU",t("favorite","ADD ITEMS","Add;Cancel","Marca el último ajuste como favorito.","favoritos"));group("PLAY BACK MENU",playback);
}else if(canon){
group("SHOOT",join(quality,t("aspect","Still img aspect ratio","3:2;4:3;16:9;1:1","Proporciones de imagen.","encuadre"),iso("ISO speed settings"),wb,picture,t("alo","Auto Lighting Optimizer","Off;Low;Standard;High","Corrige tonos de imagen.","sombras"),t("longnr","Long exp. noise reduction","Off;Auto;On","Reduce ruido térmico.","ruido"),photoDrive,is("r5","r5ii")?t("silent","Shutter mode","Mechanical;Elec. 1st-curtain;Electronic","Tipo de obturador.","mecánico electrónico efcs"):t("silent","Silent LV shoot.","Disable;Mode 1;Mode 2","Modo de disparo silencioso en Live View.","silencioso live view")));
group("AF",join(af("AF operation","One-Shot AF;Servo AF;MF"),t("area","AF area","Spot AF;1-point AF;Zone AF","Selección de área AF; lista parcial.","punto enfoque","lens")));
group("MOVIE",join(resolution,is("r5","r5ii")?t("codec","Movie rec quality",is("r5ii")?"RAW;XF-HEVC S;XF-AVC S":"RAW;ALL-I;IPB","Formato o compresión de película; tabla de combinaciones pendiente.","codec","idle"):t("codec","Movie rec. size",is("5d4")?"MOV;MP4":"ALL-I;IPB","Formato de grabación de práctica.","codec","idle"),sound,is("r5","r5ii")?t("log","Canon Log settings",is("r5ii")?"Off;Canon Log 2;Canon Log 3":"Off;Canon Log;Canon Log 3","Gamma Log; depende del firmware.","clog","idle"):""));
group("PLAY",playback);group("SET UP",join(format,t("pal","Video system","PAL;NTSC","Frecuencia de vídeo.","fps","idle"),language,reset));group("C.Fn",t("custom","Custom Controls","","Asigna funciones de botones; lista completa pendiente.","botones"));group("MY MENU",t("favorite","Add My Menu tab","Add;Cancel","Marca el último ajuste como favorito.","favoritos"));
}else if(cine||bmd){
group(bmd?"RECORD":"Recording/Media Setup",join(t("codec",bmd?"Codec":"Main Rec Format",bmd?"Blackmagic RAW;ProRes":"Cinema RAW Light;XF-AVC;XF-HEVC S;XF-AVC S","Formato de vídeo principal.","braw raw codec","idle"),t("res",bmd?"Resolution":"Resolution/Color Sampling",bmd?"6K;6K 2.4:1;5.7K 17:9;4K DCI;Ultra HD;HD":is("c50")?"7K;4K;2K;Full HD":"6K;4K;2K;Full HD","Resolución de vídeo de práctica.","open gate resolución","idle"),t("rate","Frame Rate","23.98;24;25;29.97;50;59.94","Frecuencia de proyecto.","fps","idle"),bmd?t("compression","Quality","3:1;5:1;8:1;12:1;Q0;Q1;Q3;Q5","Calidad de Blackmagic RAW.","braw compresión","idle"):t("proxy","Proxy Recording",on,"Graba copia de menor tamaño.","proxy","idle"),is("c50")?t("sensor","Sensor Mode","Full Frame 3:2;Full Frame;Super 35mm","Modo de lectura de sensor.","open gate 3:2","idle"):"",slot));
group(bmd?"MONITOR":"Camera Setup",join(iso("ISO/Gain"),shutter,aperture,wb,bmd?t("dr","Dynamic Range","Film;Video;Extended Video","Curva de imagen.","log gen5"):af("AF Mode","One Shot;Continuous;MF"),t("nd","ND Filter",is("bmd","c80")?"Clear;2 stops;4 stops;6 stops":"Clear","Filtro ND interno cuando existe.","densidad neutra"),zebra,peaking,grid));
group(bmd?"AUDIO":"Audio Setup",join(t("audio","Audio Input",bmd?"Camera Left;Camera Right;XLR 1;XLR 2;3.5mm":"INPUT 1;INPUT 2;Internal Mic","Selecciona entrada de sonido.","xlr"),t("mic","Audio Level","0;25;50;75;100","Nivel de audio virtual.","gain"),sound));
group(bmd?"SETUP":"Assistance",join(t("lcd","LCD Brightness","Low;Mid;High","Brillo de monitor.","display"),bmd?format:t("wave","Waveform Monitor",on,"Muestra ayuda de exposición.","forma de onda"),language,reset));group(bmd?"PRESETS":"Custom Picture",t("preset","Select","1;2;3","Selección de preset de práctica.","look"));group(bmd?"LUTS":"System Setup",join(t("lut","Display LUT",on,"Activa transformación de monitor.","lut log rec709"),bmd?"":format));
}else if(action){
group(is("x3")?"Shooting Mode":"Capture",join(t("lensmode","Lens Mode",is("x3")?"360;Single Lens":"360;HERO","Alterna captura esférica y lente única.","360 hero"),t("capturemode","Mode",is("x3")?"Video;Active HDR;Photo;HDR Photo;Timelapse;TimeShift":"Video;Photo;Time Lapse","Selecciona tipo de captura.","foto vídeo"),t("res","Resolution",is("x3")?"5.7K;4K;3K":"5.6K;1440p;1080p","Resolución; depende de lente y modo.","res fps","idle"),t("rate","Frame Rate","24;25;30;50;60","Cadencia de práctica; depende de resolución.","fps","idle"),t("photores","Photo Resolution",is("x3")?"72MP;18MP":"16.6MP;5.5MP","Resolución de fotografía.","megapixeles"),t("ev","EV","-2;-1;0;+1;+2","Compensación de exposición.","exposure"),wb));
group(is("x3")?"Quick Menu":"Dashboard",join(t("audio","Audio",is("x3")?"Direction Focus;Wind Noise Reduction;Stereo":"360 Audio;Stereo;Wind","Modo de audio.","micrófono"),t("lock","Screen Lock",on,"Bloquea interacción táctil.","lock"),t("quick","QuickCapture",on,"Inicia captura con acceso rápido.","quikcapture"),beep));
group("Settings / Preferences",join(t("wifi","Wireless Connections",on,"Conexión inalámbrica virtual.","wifi bluetooth"),language,format,reset));group("Playback",playback);
}else if(grip){
group(is("xf")?"Capture Setup":"Exposure",join(t("mode","Exposure Mode","M;A;S;P","Modo de exposición de práctica.","manual prioridad"),shutter,aperture,af("AF Mode","Single;Continuous;Manual"),t("meter","Metering","Centre weighted;Spot;CentreSpot","Medición de luz.","fotómetro")));
group(is("xf")?"Capture Modes":"Self Timer",join(t("timer","Self Timer","Off;2 sec;10 sec","Temporizador.","timer"),t("drive","Drive","Single;Continuous","Modo de avance.","ráfaga")));
group("Bracketing",join(t("bracket","Bracketing",on,"Serie de exposiciones distintas.","horquillado"),t("frames","Frames","2;3;5","Cantidad de exposiciones.","bracket","bracket"),t("step","EV Step","1/3;1/2;1;2;3","Separación entre exposiciones.","ev","bracket")));
group("Interval",join(t("interval","Interval",on,"Disparo por intervalo.","timelapse"),t("seconds","Interval Time","5 sec;10 sec;30 sec;1 min","Tiempo de práctica entre tomas.","interval","interval")));
group(is("xf")?"UI Setup":"Settings",join(t("custom","Custom Options","","Personalización; detalle pendiente.","botones"),is("h4x")?t("truefocus","True Focus",on,"Función de compensación de enfoque compatible.","enfoque"):"",t("status","System Status","","Información del cuerpo y respaldo; no simulación del respaldo.","firmware"),reset));
}else if(leica){
group("REC",join(wb,iso("SENSITIVITY","AUTO;100;200;400;800;1600"),t("size","PICT.SIZE","10M;8M;5.5M;2M","Resolución de foto; depende de aspecto.","tamaño"),quality,t("meter","METERING MODE","Multiple;Center weighted;Spot","Medición de luz.","fotómetro"),t("af","AF MODE","9-area;3-area;1-area;Spot","Área de enfoque.","autofocus"),t("zoom","D.ZOOM",on,"Zoom digital.","digital","jpeg"),t("effect","COL.EFFECT","Off;Cool;Warm;B/W;Sepia","Efecto cromático.","color"),t("stab","STABILIZER","Off;MODE1;MODE2","Estabilizador óptico.","ois")));
group("SETUP",join(beep,language,format,reset));group("PLAY",playback);
}else if(handy){
group("CAMERA",t("capturemode","MOVIE / PHOTO","MOVIE;PHOTO","Alterna grabación de vídeo y fotografía.","modo"));
group("SETTINGS · MOVIE SETTINGS",join(t("res","REC MODE","HQ;SP;LP","Calidad de vídeo SD MPEG-2.","resolución bitrate","idle"),t("zoom","DIGITAL ZOOM","Off;20x;80x","Límite de zoom digital de práctica; máximos del modelo pendientes.","zoom"),t("wide","WIDE SELECT","16:9 WIDE;4:3","Proporción de captura.","aspecto"),t("stab","STEADYSHOT",on,"Estabilización de imagen.","estabilizador"),t("slow","AUTO SLW SHUTTR",on,"Permite obturación lenta automática.","shutter")));
group("OPTION MENU",join(t("focus","FOCUS","AUTO;MANUAL","Enfoque automático o manual.","focus"),t("exposure","EXPOSURE","AUTO;MANUAL","Exposición automática o manual.","ev"),t("wb","WHITE BAL.","AUTO;OUTDOOR;INDOOR;ONE PUSH","Balance blanco.","kelvin wb"),t("scene","SCENE SELECTION","AUTO;TWILIGHT;SUNRISE&SUNSET;LANDSCAPE;PORTRAIT;SPOTLIGHT;BEACH;SNOW","Escena de grabación.","escena")));
group("MANAGE MEDIA",join(slot,format));group("VIEW IMAGES",playback);group("GENERAL SET","language|LANGUAGE SET|English;Español|Idioma de práctica.|idioma\n"+beep+"\n"+reset);
}

// Reference-guided completion of visible controls. Values are intentionally partial where exact firmware is unknown.
function extra(groupName,lines){let group=g.find(x=>x.name===groupName);if(!group){group={name:groupName,ids:[]};g.push(group)}for(let line of lines.trim().split("\n")){let [id,label,options="",description="",keywords="",rule=""]=line.split("|");if(!id||R[id])continue;R[id]={id,label,options:options?options.split(";"):[],description,keywords,rule,group:groupName};group.ids.push(id)}}
if(sony&&modern){
extra("Shooting",`aspect|Aspect Ratio|3:2;16:9;1:1;4:3|Proporción de fotografía.|aspect ratio encuadre
drive|Drive Mode|Single Shooting;Continuous Shooting;Self-timer|Modo de avance de fotografía.|ráfaga temporizador
proxy|Proxy Recording|Off;On|Genera archivo de edición de menor tamaño.|proxy
wind|Wind Noise Reduct.|Off;On|Reduce ruido de viento del micrófono.|audio
audioLevel|Audio Rec Level|1;5;10;15;20;25;30;31|Nivel de grabación; selector parcial.|audio gain
slot|Recording Media|Slot 1;Slot 2|Selecciona medio principal de práctica.|tarjeta memoria`);
extra("Exposure/Color",`ev|Exposure Comp.|-3;-2;-1;0;+1;+2;+3|Compensación de exposición de práctica.|ev
gamma|Gamma Display Assist|Off;On|Visualización de asistencia de gamma.|log lut
gammaType|Gamma Disp. Assist Typ.|Auto;S-Log2→709(800%);S-Log3→709(800%);HLG(BT.2020);HLG(709)|Conversión de monitoreo.|lut gamma`);
extra("Focus",`face|Face/Eye Prior. in AF|Off;On|Prioriza detección de cara y ojo.|eye af|lens`);
if(!R.pp)extra("Exposure/Color",`pp|Picture Profile|Off;PP1;PP2;PP3;PP4;PP5;PP6;PP7;PP8;PP9;PP10;PP11|Perfil de imagen cuando el modo lo admite.|slog gamma`);
}
if(sony&&!modern){
extra("Camera Settings1",`ev|Exposure Comp.|-3;-2;-1;0;+1;+2;+3|Compensación de exposición de práctica.|ev
meter|Metering Mode|Multi;Center;Spot;Entire Screen Avg.;Highlight|Método de medición.|fotómetro
dro|DRO/Auto HDR|Off;D-Range Optimizer;Auto HDR|Procesamiento tonal; opciones dependen del modo de archivo.|hdr dynamic range
flash|Flash Mode|Flash Off;Autoflash;Fill-flash;Slow Sync.;Rear Sync.|Modo de flash.|flash|mechanical
flashcomp|Flash Comp.|-3;-2;-1;0;+1;+2;+3|Compensación de flash.|flash ev|mechanical`);
}
if(fuji){
extra("IMAGE QUALITY SETTING",`highnr|HIGH ISO NR|-4;-2;0;+2;+4|Reducción de ruido JPEG de práctica.|noise
highlight|HIGHLIGHT TONE|-2;-1;0;+1;+2;+3;+4|Tono de altas luces.|highlights
shadow|SHADOW TONE|-2;-1;0;+1;+2;+3;+4|Tono de sombras.|shadows
color|COLOR|-4;-2;0;+2;+4|Saturación de imagen.|saturación
sharp|SHARPNESS|-4;-2;0;+2;+4|Nitidez de imagen.|sharpening`);
extra("SET UP",`brightness|LCD BRIGHTNESS|-5;-3;0;+3;+5|Brillo del monitor de práctica.|pantalla`);
extra("MOVIE SETTING",`rate|FRAME RATE|23.98p;24p;25p;29.97p;50p;59.94p|Cadencia; opciones parciales dependientes de resolución.|fps|idle
bitrate|BIT RATE|50Mbps;100Mbps;200Mbps;400Mbps|Tasa de datos de práctica; no constituye matriz de compatibilidad.|bitrate|idle
wbtemp|WHITE BALANCE COLOR TEMP.|3200K;4500K;5600K;6500K|Temperatura de color de práctica.|kelvin`);
if(is("gfx50")){R.rate.options=["23.98p","24p","25p","29.97p"];R.bitrate.options=["50Mbps"];}}
if(nikon){extra("Photo Shooting Menu",`size|Image size|Large;Medium;Small|Tamaño de imagen de práctica.|resolución
stab|Vibration reduction|Off;Normal;Sport|Estabilización si el objetivo o cuerpo lo admite.|vr ibis|lens`);
if(is("z8")){let rename=g.find(x=>x.name==="Movie Shooting Menu");if(rename){rename.name="Video Recording Menu";rename.ids.forEach(id=>R[id].group=rename.name)}extra("Network Menu",`airplane|Airplane mode|OFF;ON|Desactiva comunicaciones inalámbricas.|wifi`);let order=["Photo Shooting Menu","Video Recording Menu","Custom Settings Menu","Playback Menu","Setup Menu","Network Menu","My Menu"];g.sort((a,b)=>order.indexOf(a.name)-order.indexOf(b.name));}}
if(canon){extra("SHOOT",`ev|Exposure comp./AEB|-3;-2;-1;0;+1;+2;+3|Compensación de exposición de práctica.|aeb ev
meter|Metering mode|Evaluative;Partial;Spot;Center-weighted average|Medición de luz.|fotómetro
highnr|High ISO speed NR|Disable;Low;Standard;High|Reducción de ruido de alta sensibilidad.|iso noise`);if(is("r5","r5ii"))extra("Communication",`airplane|Airplane mode|Off;On|Desactiva conexiones inalámbricas.|wifi`);}
if(is("xf")){extra("Capture Setup",`iso|ISO|50;100;200;400;800;1600;3200;6400|Sensibilidad solicitada al respaldo conectado; opciones de práctica.|iso sensibilidad`);
extra("UI Setup",`layout|Layout|Classic;Simple|Cambia la disposición de pantalla superior del XF.|one touch top screen
touch|Touch Screen|On;Off|Activa el control táctil del XF.|touch
backlight|Backlight|Auto;Low;High|Iluminación del display superior; valores de práctica.|brillo`);}
if(is("h2","h4x")){extra("Self Timer",`mirror|Mirror|MIRROR UP;MIRROR DOWN|Posición del espejo durante temporizador.|espejo
delaymirror|Sequence|DELAY/MIRROR UP;MIRROR UP/DELAY|Secuencia entre demora y elevación de espejo.|mirror timer`);
extra("Settings",`date|Date & time||Fecha y hora; edición pendiente.|fecha
imageinfo|Image info||Información de imagen; depende del sistema conectado.|info`);extra("Digital",`back|Digital||Menú dependiente del respaldo compatible; no se simula el respaldo.|respaldo`);}
if(leica){extra("REC",`wbadj|WB ADJUST.||Ajuste fino del balance de blancos; selector pendiente.|wb
audiorec|AUDIO REC.|OFF;ON|Registra sonido con imagen compatible.|audio
contaf|CONT.AF|OFF;ON|Mantiene ajuste continuo de enfoque.|autofocus
aflamp|AF ASSIST LAMP|OFF;ON|Luz auxiliar de enfoque.|af`);let order=["wb","wbadj","iso","size","quality","audiorec","meter","af","contaf","aflamp","zoom","effect","stab"];g.find(x=>x.name==="REC").ids.sort((a,b)=>order.indexOf(a)-order.indexOf(b));}
if(sony&&modern){
const plan={"Shooting":[["Image Quality/Rec",["quality","raw","aspect","codec","rate","sq"]],["Media",["slot","format"]],["Drive Mode",["drive"]],["Shutter/Silent",["silent"]],["Image Stabilization",["stab"]],["Audio Recording",["sound","wind","audioLevel","proxy"]]],"Exposure/Color":[["Exposure",["iso","ev","meter"]],["White Balance",["wb"]],["Color/Tone",["pp","log"]],["Zebra Display",["zebra","gamma","gammaType"]]],"Focus":[["AF/MF",["af","peaking"]],["Focus Area",["area","face"]]],"Setup":[["Area/Date",["pal","language"]],["Display Option",["grid"]],["Reset/Save Settings",["reset"]]]};
for(const [root,sections] of Object.entries(plan)){const i=g.findIndex(x=>x.name===root);if(i<0)continue;const original=g[i],available=new Set(original.ids),out=[];for(const [name,list] of sections){let ids=list.filter(id=>available.has(id));if(ids.length){out.push({name,root,ids});ids.forEach(id=>available.delete(id))}}if(available.size)out.push({name:root,root,ids:[...available]});g.splice(i,1,...out);out.forEach(x=>x.ids.forEach(id=>R[id].group=root+" / "+x.name))}
}
return {rows:R,groups:g};
};