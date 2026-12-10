/* Supplemental ILME-FX5/FX5B V1.00 menu simulation. No hardware or network calls. */
(()=>{
"use strict";
const D=window.FX5_DATA,R=window.FX5_REFERENCE;
const table={},submenus={};
for(const [cat,content] of Object.entries(D.categories)){
  table[cat]={};let group;
  for(const line of content.trim().split("\n")){
    if(line.startsWith("@"))table[cat][group=line.slice(1)]=[];
    else if(line.trim())table[cat][group].push(line.split("|"));
  }
}
const range=(min,max,step=1,suffix="")=>`RANGE:${min}:${max}:${step}:${suffix}`;
const toggle="On;Off", exec="Execute;Cancel", speed="Low;Mid;High";
function fields(cat,group,defs){
  const rs=table[cat][group]??=[]; const old=new Map(rs.map(r=>[r[0],r]));
  for(const [id,label,initial,choices,description="Ajuste de práctica. No controla la cámara real.",compat=""] of defs){
    R.labels[id]=label;
    const updated=[id,label,initial,choices,description,group,compat];
    if(old.has(id))rs.splice(rs.indexOf(old.get(id)),1,updated);else rs.push(updated);
  }
}
function nested(cat,group,id,label,defs,description="Abrir opciones del submenú."){
  const child="› "+label;
  fields(cat,group,[[id,label,"", "MENU",description]]);
  submenus[id]={cat,parent:group,group:child};
  fields(cat,child,defs);
}
function remove(cat,group,ids){table[cat][group]=table[cat][group].filter(r=>!ids.includes(r[0]));}
function arrange(cat,group,ids){
  const rs=table[cat][group],rank=new Map(ids.map((id,i)=>[id,i]));
  rs.sort((a,b)=>(rank.get(a[0])??999)-(rank.get(b[0])??999));
}
const S=(g,d)=>fields("Shooting",g,d), P=(g,d)=>fields("Project",g,d);
const L=(g,d)=>fields("Paint/Look",g,d), C=(g,d)=>fields("TC/Media",g,d);
const A=(g,d)=>fields("Audio",g,d), M=(g,d)=>fields("Monitoring",g,d);
const K=(g,d)=>fields("Clip Operations",g,d), N=(g,d)=>fields("Network",g,d), U=(g,d)=>fields("Maintenance",g,d);

S("Auto Exposure",[
 ["agcpoint","Punto de AGC","F2.8","F2.8;F4;F5.6"],
 ["ashutlimit","Límite de A.SHT","1/2000","1/100;1/150;1/200;1/250;1/2000"],
 ["ashutpoint","Punto de A.SHT","F11","F5.6;F8;F11;F16"],
 ["aedetect","Ventana detecc.","1","1;2;3;4;5;6;Custom","Selecciona el área de medición de exposición."],
 ["aeindicate","Indic. de ventana","Off",toggle],
 ["aewidth","Ancho personalizado","500",range(40,999)],
 ["aeheight","Alto personalizado","500",range(70,999)],
 ["aehpos","Posición H personalizada","0",range(-479,479)],
 ["aevpos","Posición V personalizada","0",range(-464,464)]]);
S("Noise Suppression",[
 ["nscustom","Ajuste (Personal.)","On",toggle],["nscustomlevel","Nivel (Personal.)","Mid",speed],
 ["nslog","Ajuste (Cine EI/Flex. ISO)","On",toggle],["nslevel","Nivel (Cine EI/Flex. ISO)","Mid",speed]]);
arrange("Shooting","Noise Suppression",["nscustom","nscustomlevel","nslog","nslevel"]);
S("Image Stabilization",[["stab","SteadyShot","Standard","Dynamic Active;Active;Standard;Off"],["stabadjust","Ajuste de estabilización","Auto","Auto;Manual"]]);
arrange("Shooting","Image Stabilization",["stab","stabadjust","focal"]);
nested("Shooting","Focus","subjectsel","Selecc. destino reconocim.",[
 ["afhumanprio","AF prioridad humano","On",toggle],["afhumanonly","AF solo humano","On",toggle],
 ["afanimbird","AF prioridad animal/ave","On",toggle],["afanimprio","AF prioridad animal","On",toggle],
 ["afbirdprio","AF prioridad ave","On",toggle]]);
remove("Project","All File",["allfile"]);
P("All File",[
 ["allload","Cargar de soporte(B)","",exec,"Recupera el respaldo virtual del soporte B."],
 ["allsave","Guardar en soporte(B)","",exec,"Guarda un respaldo local, sin generar un archivo físico."],
 ["allid","ID de archivo","","TEXT"],["allnet","Cargar datos de red","Off",toggle]]);

L("Scene File",[
 ["scene","Recuperar memoria interna","","Scene 1;Scene 2;Scene 3;Scene 4;Scene 5"],
 ["scenestore","Almacenar memoria interna","","Scene 1;Scene 2;Scene 3;Scene 4;Scene 5"],
 ["scenedelete","Borrar memoria interna","","Scene 1;Scene 2;Scene 3;Scene 4;Scene 5"],
 ["scenepreset","Recuperar predeterminado","S-Cinetone","S-Cinetone;ITU709;709tone;HLG Live;HLG Natural"],
 ["sceneload","Cargar de soporte(B)","",exec],
 ["scenesave","Guardar en soporte(B)","",exec],
 ["scenename","Nombre de archivo","","TEXT"]]);
L("Black",[["black","Negro todos","0",range(-99,99,0.1)],["blackr","Negro R","0",range(-99,99,0.1)],["blackb","Negro B","0",range(-99,99,0.1)]]);
L("Black Gamma",[["blackgamma","Ajuste","Off",toggle],["bgammarange","Gama","L.Mid","Low;L.Mid;H.Mid"],["bgammalevel","Gamm. negr. tod.","0",range(-7,7)]]);
L("Knee",[["knee","Ajuste","On",toggle],["kneea","Inflexión autom.","On",toggle],["kneepoint","Punto","90%",range(75,109,1,"%")],["kneeslope","Pendiente","0",range(-99,99)]]);
L("Detail",[["detail","Ajuste","On",toggle],["detaillevel","Nivel","0",range(-7,7)],["detailmanual","Ajuste manual","Off",toggle],
 ["detailratio","Proporción H/V","0",range(-2,2)],["detailbw","Balance B/W","Tipo3","Tipo1;Tipo2;Tipo3;Tipo4;Tipo5"],
 ["detaillimit","Límite","0",range(0,7)],["detailcrisp","Nitidez","0",range(0,7)],["detailhl","Detalle de demasiado brill.","0",range(0,4)]]);
L("Matrix",[
 ["matrix","Matriz usuario","Off",toggle],["matrixlevel","Nivel de matriz de usuario","0",range(-99,99)],["matrixphase","Fase de matriz de usuario","0",range(-99,99)],
 ...["R-G","R-B","G-R","G-B","B-R","B-G"].map(pair=>["mx"+pair.replace("-",""),"Matriz usuar. "+pair,"0",range(-99,99)])]);
L("Multi Matrix",[
 ["multimatrix","Ajuste","Off",toggle],["mmarea","Indicación de área","Off",toggle],["mmreset","Restablecer","",exec],
 ["mmaxis","Eje","B","B;B+;MG−;MG;MG+;R;R+;YL−;YL;YL+;G−;G;G+;CY;CY+;B−"],
 ["mmhue","Matiz","0",range(-99,99)],["mmsat","Saturación","0",range(-99,99)]]);

C("Clip Name Format",[
 ["clipnumber","Número de clip","Series","Series;Reset"],["seriesreset","Restabl. contador serie","",exec],
 ["cliptitle","Ajustes de nombre de título","C","TEXT"],["rootfolder","Nombre carpeta raíz XAVC S","M4ROOT","M4ROOT;Cam ID + Reel#"]]);
M("Display On/Off",[
 ["show_focusposition","Posición de enfoque","On",toggle],["show_clipnumber","Número de clip","Off",toggle],["show_notice","Mensaje de aviso","On",toggle]]);
M("Gamma Display Assist",[["gammaassist","Ajuste","On",toggle,"Ayuda de visualización HDR HLG; ajuste de práctica."]]);
for(let n=1;n<=4;n++){
 nested("Audio","Audio Input","filterch"+n,"Filtro CH"+n,[
  ["noisecut"+n,"Filtro antirruido","Off",toggle],
  ["zoomcut"+n,"Antirruido zoom(MIC INT)","Off",toggle]]);
 A("Audio Input",[["chlevel"+n,"Nivel CH"+n,"Level+CH"+n+" Input Level","Audio Input Level;CH"+n+" Input Level;Level+CH"+n+" Input Level"]]);
}


K("Set Clip Flag",[["clipflag","Marca del clip","None","OK;NG;KEEP;None","Marca el clip activo como OK, NG, KEEP o sin marca."]]);
K("Lock/Unlock Clip",[
 ["cliplock","Seleccionar clip","",exec,"Bloquea o desbloquea el clip activo."],["cliplockall","Bloquear todos","",exec],["clipunlockall","Desbloquear todos","",exec]]);
K("Delete Clip",[["deleteclip","Seleccionar clip","",exec],["deleteallclips","Todos los clips","",exec]]);
for(const [g,id] of [["Transfer Clip","transfer"],["Transfer Clip (Proxy)","transferproxy"]]){
 K(g,[[id,"Seleccionar clip","",exec,"Ensayo local; no se transfiere ningún archivo."],[id+"all","Todos los clips","",exec,"Ensayo local; no se transfiere ningún archivo."]]);
}
K("Filter Clips",[["clipfilter","Filtrar clips","All","OK;NG;KEEP;None;All"]]);
K("Customize View",[["clipview","Leyenda de clips","Clip Name","Clip Name;Date Time;Time Code;Duration;Sequential Number"]]);

U("Accessibility",[]);
nested("Maintenance","Accessibility","screenreader","Lector de pantalla",[
 ["readeron","Ajuste","Off",toggle],["readerspeed","Velocidad","Standard","Fast 4;Fast 3;Fast 2;Fast 1;Standard;Slow 1;Slow 2"],
 ["readervolume","Volumen","7",range(1,15)],["readerboot","Leer en voz alta al encender","Enable","Enable;Disable"]],"Recrea los ajustes del lector; no reproduce voz.");
nested("Maintenance","Accessibility","screenmagnify","Aumentar la pantalla",[
 ["magnifyon","Ajuste","Disable","Enable;Disable"],["magnifyratio","Aumento","x2.0","x1.5;x2.0;x2.5;x3.0"],
 ["magnifybutton","Botón de aumento de pantalla","<1>","<1>;<2>;<3>;<4>;<5>;<6>;<VF/LCD>;Focus Hold Button"]],"Recrea los ajustes de aumento del monitor.");
U("All Reset",[["resetnonet","Restablecer sin red","",exec,"Restablece los ajustes virtuales salvo los de red."],["resetfactory","Rest. valores fábr. por def.","",exec,"Restablece el perfil inicial del simulador, no una cámara real."]]);

// Network data is practice-only. Never ask for or persist real passwords/stream keys.
const noNet="No se conecta a redes ni servicios; utiliza únicamente datos de prueba.";
const secret=(id,label)=>[id,label,"","READ","No se guardan contraseñas ni claves reales en el simulador."];
const readOnly=(id,label)=>[id,label,"—","READ",noNet];
const networkDetails=p=>[
 [p+"dhcp","DHCP","On",toggle],[p+"ip","Dirección IP","","TEXT"],[p+"mask","Máscara de subred","","TEXT"],[p+"gateway","Puerta de enlace","","TEXT"],
 [p+"dnsauto","DNS automático","On",toggle],[p+"dns1","Servidor DNS primario","","TEXT"],[p+"dns2","Servidor DNS secundario","","TEXT"]
];
N("Network Setup",[...[
 ["authshow","Mostrar aj. autentic. acceso"],["authedit","Editar la autenticación"],["authinput","Introducir contraseña"],["authgenerate","Generar contraseña"]
].map(([id,label])=>secret(id,label))]);
N("Wireless LAN",[
 ["wifi","Ajuste","Off",toggle],["wifichannel","Canal","—","READ"],
 readOnly("wificamera","SSID y contraseña de cámara"),secret("wifiregen","Regenerar contraseña"),
 ["wifiremote","Ctrl a distancia de cámara","Disable","Enable;Disable"],readOnly("wificonnected","Red conectada"),
 readOnly("wifiscan","Buscar redes"),readOnly("wifiwps","WPS")]);
nested("Network","Wireless LAN","wifimanual","Registro manual",[
 ["wifissid","SSID","","TEXT"],readOnly("wifisecurity","Seguridad"),
 secret("wifipassword","Contraseña"),...networkDetails("wifiman")],noNet);
N("Wireless LAN",["Dirección IP","Máscara de subred","Dirección MAC"].map((label,i)=>readOnly("wifistatus"+i,label)));
nested("Network","Wired LAN","landetails","Ajustes de detalles",networkDetails("lanedit"),noNet);
N("USB Tethering",[["tether","Ajuste","On(PORT1)","On(PORT1);Off"],["tetherremote","Ctrl a distancia de cámara","Enable","Enable;Disable"],readOnly("tetherip","Dirección IP"),readOnly("tethermask","Máscara de subred")]);
N("File Transfer",[readOnly("ftpjobs","Vista de lista de trabajos")]);
for(let i=1;i<=3;i++){
 const k="ftp"+i;
 nested("Network","File Transfer","ftpserver"+i,"Ajustes de servidor"+i,[
  [k+"service","Servicio","FTP","FTP"],[k+"host","Nombre de host","","TEXT"],[k+"port","Puerto","21",range(1,65535)],
  [k+"user","Nombre de usuario","","TEXT"],secret(k+"password","Contraseña"),
  [k+"passive","Modo pasivo","On","On;Off"],[k+"dir","Directorio de destino","","TEXT"],
  [k+"secure","Usar protocolo seguro","Off",toggle],readOnly(k+"cert","Certificado raíz"),readOnly(k+"certstatus","Estado certificado raíz"),
  [k+"reset","Restablecer","",exec]],noNet);
}
for(const type of ["rtmp","srt"])for(let i=1;i<=3;i++){
 const k=type+i,label=(type==="rtmp"?"RTMP/RTMPS ":"SRT-Caller ")+i;
 const common=[
  [k+"name","Nombre de visualización",label,"TEXT"],[k+"codec","Códec","H.264/AVC",type==="rtmp"?"READ":"H.264/AVC;H.265/HEVC"],
  [k+"resolution","Resolución","1920×1080P","3840×2160P;1920×1080P;1280×720P"],
  [k+"bitrate","Velocidad de bits","6 Mbps","6 Mbps"],
  [k+"url","URL de destino","","TEXT"]];
 const extra=type==="srt"?[
  [k+"port","Puerto","7001",range(1,65535)],[k+"latency","Latencia","120ms",range(20,8000,1,"ms")],
  [k+"ttl","TTL","64",range(1,255)],[k+"encryption","Cifrado","None","None;AES-128;AES-256"],
  secret(k+"pass","Frase de contraseña"),[k+"arc","ARC","On",toggle]
 ]:[secret(k+"key","Clave de transmisión"),readOnly(k+"cert","Certificado RTMPS"),readOnly(k+"certstatus","Estado certificado RTMPS")];
 nested("Network","Stream",k,label,[...common,...extra,[k+"reset","Restablecer","",exec]],noNet);
}
N("Stream",[readOnly("streamcert","Certificados predet. RTMPS"),readOnly("streamstatus","Estado")]);
Object.assign(R.valueMap,{"On(PORT1)":"Activado(PORT1)","6 Mbps":"6,0 Mbps","120ms":"120 ms","Date Time":"Fecha y hora","Time Code":"Código de tiempo","Duration":"Duración","Sequential Number":"Número secuencial"}); R.valueMap["Series"]="Serie"; R.valueMap["Custom"]="Personal."; R.valueMap["All"]="Todos"; R.valueMap["Common"]="Común"; R.valueMap["Individual"]="Individual";
R.labels.lcdbright="Brillo de monitor LCD"; R.labels.lcdcolor="Modo color de monitor LCD";
for(let i=1;i<=4;i++)R.labels["wind"+i]="Filtro de viento";
D.categories=Object.fromEntries(Object.entries(table).map(([cat,gs])=>[cat,Object.entries(gs).map(([group,rs])=>"@"+group+"\n"+rs.map(r=>r.join("|")).join("\n")).join("\n")]));
D.submenus=submenus;
})();
