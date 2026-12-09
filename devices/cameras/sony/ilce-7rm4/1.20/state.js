/* Stateful Sony ILCE-7RM4 simulator. Layout reference: user video 1, 00:39–00:45 and 07:10.
   Format tables and display modes: Sony helpguide /ilc/1930/v1/es.
   A simulation, not firmware emulation. */
(()=>{
"use strict";
const K={file:"0/0/0",raw:"0/0/1",jpeg:"0/0/2",size:"0/0/3",aspect:"0/0/4",crop:"0/0/5",drive:"0/2/0",af:"0/4/0",area:"0/4/3",video:"1/0/2",record:"1/0/3",pal:"4/1/3",playSlot:"3/2/2",iso:"sub:Ajuste ISO:0",priority:"sub:Ajustes soport. grab.:0",media:"sub:Ajustes soport. grab.:1",auto:"sub:Ajustes soport. grab.:2"};
const baseline={mode:"M",lens:false,card1:false,card2:false,capacity:64,battery:63,shutter:"1/1250",aperture:"5.6",ev:"-2.0",disp:1,shots1:0,shots2:0,seconds1:0,seconds2:0};
let hw={...baseline,...saved.hw}, view="menu", recording=false, started=0, elapsed=0, timer=null, fnIndex=0, playbackIndex=0;
saved.hw=hw;
const value=(key,fallback)=>saved.values[key]??fallback;
const put=(key,v)=>{saved.values[key]=v;normalize();saved.hw=hw;save()};
const movie=()=>["Película","S&Q"].includes(hw.mode);
const pal=()=>value(K.pal,"PAL")==="PAL";
function rates(format=value(K.video,"XAVC S 4K"),isPal=pal()){
 if(format==="AVCHD")return isPal?["50i 24M(FX)","50i 17M(FH)"]:["60i 24M(FX)","60i 17M(FH)"];
 if(format==="XAVC S 4K")return isPal?["25p 100M","25p 60M"]:["30p 100M","30p 60M","24p 100M","24p 60M"];
 return isPal?["50p 50M","50p 25M","25p 50M","25p 16M","100p 100M","100p 60M"]:["60p 50M","60p 25M","30p 50M","30p 16M","24p 50M","120p 100M","120p 60M"];
}
const rate=()=>{const r=value(K.record,"25p 100M");return rates().includes(r)?r:rates()[0]};
function normalize(){saved.values[K.record]=rate();if(hw.mode==="S&Q"&&value("sub:Aj. cám. len+ráp:0","25p").endsWith("p")){const list=pal()?["50p","25p"]:["60p","30p","24p"];if(!list.includes(value("sub:Aj. cám. len+ráp:0","25p")))saved.values["sub:Aj. cám. len+ráp:0"]=list.at(-1)}}
const card=n=>!!hw["card"+n], anyCard=()=>card(1)||card(2), priority=()=>value(K.priority,"Ranura 1")==="Ranura 2"?2:1, playbackSlot=()=>value(K.playSlot,"Ranura 1")==="Ranura 2"?2:1;
const count=n=>hw["shots"+n]+hw["seconds"+n]>0, currentCard=()=>card(priority())?priority():value(K.auto,"Activar")==="Activar"&&card(3-priority())?3-priority():0;
function targets(isMovie){const m=value(K.media,"Estándar"), p=priority(),o=3-p;
 if(m==="Grab simult (foto/vídeo)"||m==="Grabac. simult. ("+(isMovie?"vídeo":"foto")+")"||!isMovie&&value(K.file,"RAW")==="RAW & JPEG"&&m.startsWith("Separ. (")&&m.includes("RAW"))return card(1)&&card(2)?[1,2]:[];
 if(m==="Separ. (foto/vídeo)")return card(isMovie?o:p)?[isMovie?o:p]:[];
 const c=currentCard();return c?[c]:[];
}
const noCard="Tarjeta de memoria no insertada.", noImage="No hay imágenes.";
const lensMsg="Lens\n\nEl objetivo no está acoplado correctamente o no es compatible.";
const blocked=(name,v)=>"Esta operación o ajuste no está disponible como sigue.\n\n"+name+"\n"+v;
const dataRow=(t,p,r,s)=>D.tabs[t].pages[p][1][r]=s;
dataRow(1,9,3,"Func. de oper. táctil|Enfoque táctil|Enfoque táctil;Seguim. táctil");
dataRow(4,4,5,"Ajustes soport. grab.||@Ajustes soport. grab.");
D.submenus["Ajustes soport. grab."]=["Prior. a soporte grab.|Ranura 1|Ranura 1;Ranura 2","Modo de grabación|Estándar|Estándar;Grabac. simult. (foto);Grabac. simult. (vídeo);Grab simult (foto/vídeo);Separ. (RAW/JPEG);Separ. (JPEG/RAW);Separ. (foto/vídeo)","Conmut. auto soport.|Activar|ON"];
dataRow(0,2,1,"Ajustes de Variación||@Ajustes de Variación");
D.submenus["Ajustes de Variación"]=["Aut.disp dur. var.exp|Desactivar|Desactivar;2 s;5 s;10 s","Orden var.exp.|0 → − → +|0 → − → +;− → 0 → +"];
dataRow(1,0,0,"Modo de exposic. (película)|Exposición manual|Programa auto.;Priorid. abertura;Prior. tiempo expos.;Exposición manual");
dataRow(1,0,1,"Modo de exposic. (S&Q)|Exposición manual|Programa auto.;Priorid. abertura;Prior. tiempo expos.;Exposición manual");
dataRow(4,1,3,"Selector NTSC/PAL|PAL|PAL;NTSC");
dataRow(0,0,3,"Tamañ img JPEG|L: 60M|SIZE");
dataRow(0,0,5,"APS-C/Super 35mm|Desactivar|Automático;Activar;Desactivar");
dataRow(0,5,2,"Ajust. AF cara/ojos||@Ajust. AF cara/ojos");
dataRow(2,0,4,"Ctrl con smartphone||@Ctrl con smartphone");
dataRow(0,4,0,"Modo de enfoque|Enfoque man.|AF-S;AF-A;AF-C;DMF;Enfoque man.");
dataRow(0,1,1,"RR ISO Alta|Normal|Normal;Bajo;Desactivar");
dataRow(0,11,4,"Efecto de foto|Desactivar|Desactivar;Cámara de juguete;Color pop;Posterización;Foto retro;Clave alta suave;Color parcial;Monocr. alto contr.;Mono. tonos ricos");
dataRow(1,5,1,"Ajuste de zoom|Solo zoom óptico|Solo zoom óptico;Zoom Imag. Clara;Zoom digital");
dataRow(1,1,5,"Nivel grabac. audio|26|"+Array.from({length:32},(_,i)=>i).join(";"));
dataRow(1,6,1,"FINDER/MONITOR|Automático|Automático;Visor(manual);Monitor(manual)");
D.submenus["Ajuste de resalte"][1]="Nivel de resalte|Medio|Alto;Medio;Bajo";
D.submenus["Ajuste de resalte"][2]="Color de resalte|Blanco|Rojo;Amarillo;Blanco;Azul";
D.submenus["Botón DISP"]=["Monitor||@DISP Monitor","Visor||@DISP Visor"];
const disps=["Visualiz. gráfica","Mostrar toda info.","Sin información","Histograma","Nivel","Para el visor","Monitor desactiv."];
D.submenus["DISP Monitor"]=disps.map((x,i)=>x+"|"+(i===6?"Desactivar":"Activar")+"|ON");
D.submenus["DISP Visor"]=disps.slice(0,5).map(x=>x+"|Activar|ON");
const drives=[
 {icon:"▭",values:["Captura única"]},
 {icon:"▱",values:["Captura continua: Hi+","Captura continua: Hi","Captura continua: Mid","Captura continua: Lo"]},
 {icon:"◷",values:[2,5,10].map(s=>"Autodisp. (sencillo): "+s+" s")},
 {icon:"◷ C",values:[2,5,10].flatMap(s=>[3,5].map(n=>"Autodisp.(Cont.): "+s+" seg. "+n+" imág."))},
 {icon:"BRK C",values:[0.3,0.5,0.7,1,2,3].flatMap(e=>(e<=1?[3,5,9]:[3,5]).map(n=>"Variación exposic.: "+String(e).replace(".",",")+"EV "+n+" img."))},
 {icon:"BRK S",values:[0.3,0.5,0.7,1,2,3].flatMap(e=>(e<=1?[3,5,9]:[3,5]).map(n=>"Var. expos. sencilla: "+String(e).replace(".",",")+"EV "+n+" img."))},
 {icon:"BRK WB",values:["Variación balance blanco: Lo","Variación balance blanco: Hi"]},
 {icon:"BRK DRO",values:["Variación exposición DRO: Lo","Variación exposición DRO: Hi"]}
];
const sideIcons={"Área de enfoque":["▦","▥","▣","▫ S","▫ M","▫ L","▧"],"Modo medición":["⊙","◉","·","▣","☼"],"Balance blanco":["AWB","☀","☁","☁","♧","FL","≈","K","1","2","3"],"Ajuste prior en AWB":["AWB STD","AWB Ambi","AWB W"],"Estilo creativo":["Std","Vivid","Ntrl","Clear","Deep","Port","Land","Sunset","Night","Autumn","B/W","Sepia"],"Nivel de cebra":["70","75","80","85","90","95","100","100+","C1","C2"],"Vel. transm. visor":["FINDER STD","FINDER HI"],"Modo de enfoque":["AF-S","AF-A","AF-C","DMF","MF"],"Modo flash":["⚡","SLOW","REAR"]};
const camIcon=n=>'<svg viewBox="0 0 42 30" aria-hidden="true"><path fill="currentColor" d="M4 8h7l3-4h13l3 4h7v19H4z"/><circle cx="21" cy="17" r="7" fill="#222"/><text x="34" y="28" fill="white" font-size="12">'+n+'</text></svg>';
D.tabs[0].icon=camIcon(1);D.tabs[1].icon=camIcon(2);
D.tabs[2].icon='<svg viewBox="0 0 42 30"><g stroke="currentColor" fill="none" stroke-width="1.7"><circle cx="21" cy="15" r="12"/><ellipse cx="21" cy="15" rx="6" ry="12"/><path d="M9 15h24 M12 8h18 M12 22h18"/></g></svg>';
D.tabs[3].icon='<svg viewBox="0 0 42 30"><rect x="7" y="5" width="28" height="20" stroke="currentColor" stroke-width="2" fill="none"/><path d="M17 10l10 5-10 5z" fill="currentColor"/></svg>';
D.tabs[4].icon='<svg viewBox="0 0 42 30"><path d="M15 8V5h12v3M5 10h32v16H5z M5 16h32" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M18 14h6v5h-6z" fill="currentColor"/></svg>';
D.tabs[5].icon='<svg viewBox="0 0 42 30"><path d="M21 1l4 10 11 1-8 7 3 10-10-6-10 6 3-10-8-7 11-1z" fill="currentColor"/></svg>';
const oldTop=topRows, oldCurrent=currentRows, oldOpen=openRow, oldChoose=choose, oldRender=render, oldModal=renderModal, oldControl=control, oldBack=back, oldJump=jump, oldShow=showSim;
function sizeOptions(){let a=value(K.aspect,"3:2"),crop=value(K.crop,"Desactivar")==="Activar";const sizes=crop?{"3:2":["26M","15M","6.5M"],"4:3":["23M","13M","5.8M"],"16:9":["22M","13M","5.5M"],"1:1":["17M","9.8M","4.3M"]}:{"3:2":["60M","26M","15M"],"4:3":["54M","23M","13M"],"16:9":["51M","22M","13M"],"1:1":["40M","17M","9.8M"]};return (sizes[a]||sizes["3:2"]).map((v,i)=>["L","M","S"][i]+": "+v)}
function rule(r){let x={...r},k=x.key,raw=value(K.file,"RAW"),format=value(K.video,"XAVC S 4K");const disable=message=>{x.disabled=true;if(!x.message)x.message=message;else if(!x.message.includes(message))x.message+="\n\n"+message;};
 if(k==="1/4/0"&&!["P","A","S","M"].includes(hw.mode))disable(blocked("Modo de toma",hw.mode));
 if(value("1/4/0","Desactivar")==="Activar"&&["P","A","S","M"].includes(hw.mode)&&["0/1/0","0/10/0","0/10/1","0/11/4","1/4/1"].includes(k))disable(blocked("Toma silenciosa","Activar"));
 if(k===K.record){x.value=rate();x.action=rates().join(";")}
 if(k===K.size){const options=sizeOptions();x.value=options.find(v=>v[0]===String(r.value)[0])||options[0];x.action=options.join(";")}
 if(k===K.af&&!hw.lens){x.value="Enfoque man.";disable(lensMsg)}
 if((x.action==="!Lens"||k==="0/5/2")&&!hw.lens)disable(lensMsg);
 if(x.action==="!Lens"&&hw.lens){const opts={"Ajustes de enfoque":"Punto flexible: S;Punto flexible: M;Punto flexible: L","Ajust. AF cara/ojos":"@Ajust. AF cara/ojos","Pre-AF":"ON","AF Eye-Start":"ON","Rotación anillo zoom":"Izquierda(W)/Derecha(T);Derecha(W)/Izquierda(T)"};x.action=opts[x.name]||"";if(x.value==="—")x.value=x.action==="ON"?"Desactivar":""}
 if(k===K.af&&hw.lens&&x.value==="—")x.value="AF-S";
 if(k===K.raw&&raw==="JPEG")disable(blocked("Formato archivo",raw));
 if([K.jpeg,K.size].includes(k)&&raw==="RAW")disable(blocked("Formato archivo",raw));
 if((k==="0/1/1"||k==="0/11/4"||k==="1/5/1"||k==="1/5/0")&&raw!=="JPEG"&&!movie())disable(blocked("Formato archivo",raw));
 if(k==="1/5/0"&&(raw==="JPEG"||movie())){x.value="1.0x";x.action="1.0x;1.2x;1.5x;2.0x"}
 if(k==="1/0/0"&&hw.mode!=="Película")disable(blocked("Modo de toma",hw.mode));
 if(k==="1/0/1"&&hw.mode!=="S&Q")disable(blocked("Modo de toma",hw.mode));
 if(movie()&&(k===K.drive||k==="0/10/0"||k==="0/10/1"))disable(blocked("Modo de toma",hw.mode));
 if(k==="1/1/5"&&(!movie()||hw.mode==="S&Q"||value("1/1/4","Activar")==="Desactivar"))disable(blocked("Modo de toma / Grabación de sonido",hw.mode));
 if(k==="1/0/5"&&(format==="AVCHD"||hw.mode==="S&Q"||/^(100|120)p/.test(rate())))disable(blocked("Grabar ajuste",rate()));
 if(k==="sub:Aj. cám. len+ráp:0"){const a=pal()?["50p","25p"]:["60p","30p","24p"];x.action=a.join(";");if(!a.includes(x.value))x.value=a.at(-1)}
 if(k==="sub:Aj. cám. len+ráp:1"){const a=pal()?["100fps","50fps","25fps","12fps","6fps","3fps","2fps","1fps"]:["120fps","60fps","30fps","15fps","8fps","4fps","2fps","1fps"];x.action=a.join(";");if(!a.includes(x.value))x.value=a[0]}
 if(k==="2/0/4"){if(value("sub:Función PC remoto:0","Activar")==="Activar")disable(blocked("PC remoto","Activar"));else{x.action="@Ctrl con smartphone"}}
 if(x.action.includes("Tarjeta de memoria no insertada")){let n=k.startsWith("3/")?playbackSlot():currentCard();if(!n||!card(n))disable(noCard);else if(k.startsWith("3/")&&!count(n))disable(noImage);else x.action="CARD"}
 return x}
D.submenus["Ajust. AF cara/ojos"]=["Prior. cara/ojos AF|Activar|ON","Detección motivo|Humano|Humano;Animal","Selec. ojo d./izq.|Automático|Automático;Ojo derecho;Ojo izquierdo","Visual. cuadro cara|Activar|ON"];
D.submenus["Ctrl con smartphone"]=["Ctrl con smartphone|Desactivar|ON","Conexión"];
topRows=(t,p)=>oldTop(t,p).map(rule);
currentRows=()=>oldCurrent().map(rule);
function mediaAction(r){let n=r.key.startsWith("3/")?playbackSlot():currentCard();
 if(r.name==="Formatear"){oldChoose("Formatear",["Cancelar","Aceptar"],"Cancelar",v=>{if(v==="Aceptar"){hw["shots"+n]=hw["seconds"+n]=0;save()}});return}
 if(r.name==="Ver info del soporte"){notice(r.name,"Ranura "+n+"\nImágenes: "+hw["shots"+n]+"\nTiempo de película: "+hw["seconds"+n]+" s");return}
 if(r.name==="Borrar"){oldChoose(r.name,["Cancelar","Aceptar"],"Cancelar",v=>{if(v==="Aceptar"){hw["shots"+n]=Math.max(0,hw["shots"+n]-1);save()}});return}
 if(r.key.startsWith("3/")){view="play";modal=null;render();return}
 notice(r.name,"Ranura "+n+" disponible. Esta operación todavía no está reproducida.");
}
function openDrive(r){let g=drives.findIndex(d=>d.values.includes(r.value));if(g<0)g=0;modal={type:"drive",title:"Modo manejo",group:g,variant:Math.max(0,drives[g].values.indexOf(r.value)),key:r.key};render()}
openRow=()=>{let r=currentRows()[row];if(!r)return;
 if(r.disabled){notice(r.name,r.message);return}
 if(r.key===K.drive){openDrive(r);return}
 if(r.action==="CARD"){mediaAction(r);return}
 if(r.action.startsWith("@")){stack.push({name:r.action.slice(1),row});row=0;focus="row";render();return}
 if(r.action==="SIZE")return;
 // Use original special commands and dynamic options by key. Avoid re-inserting an invalid saved value.
 if(!r.action||r.action.startsWith("!")||["ADD","ORDER","REMOVE","CLEAR","RESET"].includes(r.action)){oldOpen();return}
 let a=r.action,opts=a==="ON"?["Activar","Desactivar"]:a==="EV"?Array.from({length:19},(_,i)=>(i===9?"±0.0":((i-9)/3).toFixed(1))):a==="VOL"?Array.from({length:16},(_,i)=>String(i)):a.split(";");
 if(r.value&&!opts.includes(r.value)&&r.value!=="—")opts.unshift(r.value);
 choose(r.name,opts,r.value,v=>{put(r.key,v);status(r.name+" → "+v)})
};
choose=(title,options,current,apply)=>{oldChoose(title,options,current,apply);if(sideIcons[title]){modal.type="rail";render()}};
const iconSVG=(i,txt)=>{
 if(i===0)return '<svg viewBox="0 0 42 30" aria-hidden="true"><rect x="7" y="6" width="27" height="18" fill="none" stroke="currentColor" stroke-width="2.5"/></svg>';
 if(i===1)return '<svg viewBox="0 0 42 30" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2"><path d="M4 5h23v15H4z M9 22h23V9 M14 26h23V14"/></g></svg><small>'+esc(txt.split(": ").at(-1).toUpperCase())+'</small>';
 if(i===2||i===3)return '<svg viewBox="0 0 42 30" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2"><path d="M19 3h7 M22 3v4 M29 7l3-3 M22 10v8l5 4"/><circle cx="22" cy="18" r="11"/></g></svg><small>'+esc((i===3?"C ":"")+(txt.match(/\d+ (?=s)/)||["10 "])[0])+'</small>';
 return '<b>'+esc(drives[i].icon)+'</b><small>'+esc((txt.match(/[\d,]+EV \d+/)||[txt.endsWith("Hi")?"HI":"LO"])[0].replace("EV ","v"))+'</small>';
};
function railHTML(m){let isDrive=m.type==="drive",i=isDrive?m.group:m.index,len=isDrive?drives.length:m.options.length,lo=clamp(i-1,0,Math.max(0,len-4)),hi=Math.min(len,lo+4),label=isDrive?drives[i].values[m.variant]:m.options[i];return '<div class="sony-full"><div class="sony-rail"><div class="rail-arrow">▴</div>'+Array.from({length:hi-lo},(_,n)=>{let j=lo+n;return '<button class="rail-item '+(i===j?'chosen':'')+'" data-rail="'+j+'">'+(isDrive?iconSVG(j,j===i?label:drives[j].values[j===1?2:0]):esc(sideIcons[m.title]?.[j]||m.options[j]))+'</button>'}).join("")+'<div class="rail-arrow">▾</div></div><div class="rail-main"><div>'+esc(m.title)+'</div><div class="rail-label">'+esc(label)+'</div>'+(isDrive&&drives[i].values.length>1?'<div class="rail-variants"><button data-variant="-1">◀</button><button data-variant="1">▶</button></div>':"")+'</div><div class="sony-bottom"><span>✥ Seleccionar</span><button data-control="enter">● Intro</button><button data-control="back">MENU Cancelar</button></div></div>'}
renderModal=()=>{if(modal?.type==="drive"||modal?.type==="rail")return railHTML(modal);return oldModal()};
function modeShort(){if(hw.mode==="Película")return ["P","A","S","M"][["Programa auto.","Priorid. abertura","Prior. tiempo expos.","Exposición manual"].indexOf(value("1/0/0","Exposición manual"))]||"M";if(hw.mode==="S&Q")return "S&Q";return hw.mode}
const v=(k,def)=>value(k,def);
function displayHTML(){let rec=recording, fmt=v(K.file,"RAW"),g=drives.findIndex(d=>d.values.includes(v(K.drive,"Captura única")));if(g<0)g=0;let slot=currentCard(),r=rate(),isMovie=movie(),disk=slot?"▤"+slot:"NO CARD",remaining=slot?Math.max(0,Math.floor(hw.capacity*1024/(fmt==="RAW & JPEG"?90:fmt==="RAW"?65:20))-hw["shots"+slot]):0;
 let cardText=slot?(isMovie?Math.floor(hw.capacity*8000/(parseInt(r.split(" ")[1])||100)/60)+"m":remaining):"";
 let lines=v("1/6/4","Cuadr. regla tercios"),show=hw.disp!==2&&hw.disp!==6;
 let top='<div class="shoot-top"><b>'+esc(modeShort())+'</b><span class="'+(slot?'':'orange')+'">'+disk+' '+cardText+'</span><span>'+esc(isMovie?v(K.video,"XAVC S 4K"):v(K.aspect,"3:2"))+'</span><span>'+esc(isMovie?(hw.mode==="S&Q"?v("sub:Aj. cám. len+ráp:1","100fps"):r):fmt+(fmt.includes("JPEG")?" "+sizeOptions()[0].slice(3):""))+'</span><span>▰ '+hw.battery+'%</span></div>';
 let left='<div class="shoot-left"><button data-hud="drive">'+iconSVG(g,v(K.drive,"Captura única"))+'</button><button data-hud="af">'+esc(hw.lens?v(K.af,"Enfoque man.").replace("Enfoque man.","MF"):"MF")+'</button><button data-hud="area">▧</button><span>AF<br> '+(hw.lens?"ON":"OFF")+'</span><button data-hud="pp">'+esc(v("0/11/5","Desactivar")==="Desactivar"?"PP OFF":v("0/11/5","Desactivar"))+'</button></div>';
 let right='<div class="shoot-right"><span>⊙</span><button data-hud="wb">'+esc(v("0/11/0","Automático")==="Automático"?"AWB":v("0/11/0","Automático"))+'</button><span>DRO<br>AUTO</span><span>Std.</span><span>◉ '+(v("1/4/0","Desactivar")==="Activar"?"ON":"OFF")+'</span></div>';
 let bottom='<div class="shoot-bottom"><button data-hud="shutter">'+esc(hw.shutter)+'</button><button data-hud="aperture">F'+(hw.lens?esc(hw.aperture):"--")+'</button><span>▣ '+esc(hw.ev)+'</span><button data-hud="iso">'+esc(v(K.iso,"ISO 800"))+'</button></div>';
 if(isMovie)bottom='<div class="shoot-bottom movie-bottom"><span class="'+(rec?"rec":"")+'">'+(rec?"REC":"STBY")+'</span><span>'+String(Math.floor(elapsed/60)).padStart(2,"0")+":"+String(elapsed%60).padStart(2,"0")+'</span><button data-hud="shutter">'+esc(hw.shutter)+'</button><button data-hud="iso">'+esc(v(K.iso,"ISO 800"))+'</button></div>';
 const grid=hw.lens&&lines!=="Desactivar"&&hw.disp!==5&&hw.disp!==6?'<div class="gridlines"></div>':"";
 const graph=hw.disp===3?'<div class="histogram"><svg viewBox="0 0 100 45"><path fill="#aaa" d="M0 45V35L8 29 13 12 18 2 24 11 30 24 37 31 43 23 48 30 53 34 61 39 70 35 80 40 95 43 100 45Z"/></svg></div>':hw.disp===4?'<div class="level"><i></i><b>+</b><i></i></div>':hw.disp===0?'<div class="exposure-scale">1/8000 ━━━ 1/125 ━━━ 30″<br>F1.4 ━━━━━ F5.6 ━━━━━ F22</div>':"";
 const audio=isMovie&&v("1/1/4","Activar")==="Activar"&&hw.mode!=="S&Q"?'<div class="audio-meter">L ▂▂▂▂▂▂▂▂<br>R ▂▂▂▂▂▂▂</div>':"";
 return '<div class="shoot '+(hw.disp===5?"finder-info":"")+'">'+(hw.disp===6?"":grid+(show?top+left+right+bottom+audio+graph:""))+'</div>';
}
const fnItems=[["Modo manejo",K.drive],["Modo de enfoque",K.af],["Área de enfoque",K.area],["Compensar exp.","0/8/0"],["ISO",K.iso],["Modo medición","0/8/3"],["Balance blanco","0/11/0"],["DRO","0/11/2"],["Estilo creativo","0/11/3"],["Efecto de foto","0/11/4"],["Perfil de imagen","0/11/5"],["Toma silenciosa","1/4/0"]];
function quickHTML(){return '<div class="quick-hud"><div>'+esc(fnItems[fnIndex][0])+'</div><div class="quick-grid">'+fnItems.map(([n,k],i)=>'<button data-quick="'+i+'" class="'+(i===fnIndex?"chosen":"")+'"><small>'+esc(n)+'</small><b>'+esc(k===K.iso?v(k,"ISO 800"):findEntry(k)?.value||"—")+'</b></button>').join("")+'</div></div>'}
function playHTML(){let n=playbackSlot();return '<div class="shoot"><div class="shoot-top"><span>▶</span><span>▤ '+n+'</span><span>▰ '+hw.battery+'%</span></div><div class="play-center">'+(!card(n)?noCard:!count(n)?noImage:"DSC"+String(playbackIndex+1).padStart(5,"0")+"\nImagen simulada")+'</div></div>'}
function hud(key){let keys={drive:K.drive,af:K.af,area:K.area,wb:"0/11/0",pp:"0/11/5",iso:K.iso};if(key==="shutter"||key==="aperture"){if(key==="aperture"&&!hw.lens){notice("Abertura",lensMsg);return}oldChoose(key==="shutter"?"Tiempo de exposición":"Abertura",key==="shutter"?["1/8000","1/4000","1/2000","1/1250","1/1000","1/500","1/250","1/125","1/100","1/60","1/50","1/25","1/10","1″","30″"]:["1.4","2","2.8","4","5.6","8","11","16","22"],hw[key],x=>{hw[key]=x;save()});return}
 let k=keys[key]||key;if(k===K.iso){tab=0;page=8;row=0;stack=[{name:"Ajuste ISO",row:2}];openRow();stack=[];return}let a=k.split("/").map(Number);if(a.length===3&&a.every(Number.isFinite)){tab=a[0];page=a[1];row=a[2];stack=[];openRow()}}
function stop(){if(!recording)return;recording=false;clearInterval(timer);const secs=Math.max(1,Math.floor((Date.now()-started)/1000));targets(true).forEach(n=>hw["seconds"+n]+=secs);save();render()}
function capture(isVideo){if(recording){stop();return}let t=targets(isVideo);if(isVideo&&!t.length){notice("Grabación",noCard);return}if(!hw.lens&&v("1/4/2","Habilitar")==="Inhabilitar"){notice("Disparador",lensMsg);return}if(!t.length&&v("1/4/3","Habilitar")==="Inhabilitar"){notice("Disparador",noCard);return}view="shoot";modal=null;if(isVideo){recording=true;started=Date.now();elapsed=0;timer=setInterval(()=>{elapsed=Math.floor((Date.now()-started)/1000);if(view==="shoot")render()},1000)}else{let d=v(K.drive,"Captura única"),n=Number(d.match(/(\d+) (?:imág|img)/)?.[1])||1;t.forEach(i=>hw["shots"+i]+=n);save();status(t.length?"Imagen simulada guardada en ranura "+t.join(" y "):"Disparo sin tarjeta: no se guarda ninguna imagen.");}render()}
const css=document.createElement("style");css.textContent=`
.lcd{aspect-ratio:4/3}.lcd-inner{padding:0 2.5%;font-size:4.7cqw;line-height:1.04}.tabs{height:13%;width:84%}.tab{font-size:5.7cqw}.tab svg{width:85%;height:85%;display:block;margin:auto}.heading{font-size:4.75cqw;min-height:8.5%}.entry{font-size:4.7cqw;min-height:15%;height:15%;padding:0 1%;letter-spacing:-.04em}.entry .value{font-size:4.25cqw}.entry.unavailable{color:#777}.entry.sel{background:linear-gradient(#c54b0a,#922604);color:white}.foot{height:9%;font-size:3.45cqw}.overlay{inset:5% 8% 7%;font-size:4.9cqw;padding:1.5%}.option{padding:1% 2%;font-size:4.6cqw}.sony-full{position:absolute;inset:0;background:#000;display:grid;grid-template-columns:19% 81%;grid-template-rows:90% 10%;padding:2% 2.5% 0;font-size:5cqw;z-index:1}.sony-rail{border-right:1px solid #252525;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1%;position:relative}.rail-arrow{font-size:3.2cqw;line-height:1;color:#aaa}.rail-item{width:95%;height:19%;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#000;border:0;border-radius:0;color:#ddd;padding:0;position:relative;font-size:3.5cqw;line-height:.95}.rail-item svg{width:8cqw;height:6cqw}.rail-item small{font-size:2.6cqw;line-height:1}.rail-item b{font-size:3.2cqw}.rail-item.chosen,.rail-label{color:#db541b}.rail-item.chosen:before,.rail-item.chosen:after{content:"";position:absolute;top:43%;width:0;height:0;border-top:.7cqw solid transparent;border-bottom:.7cqw solid transparent}.rail-item.chosen:before{left:0;border-right:.9cqw solid #b94a20}.rail-item.chosen:after{right:0;border-left:.9cqw solid #b94a20}.rail-main{padding:2% 3%;display:flex;flex-direction:column;gap:2%;line-height:1.1}.rail-variants{display:flex;justify-content:space-between;margin-top:auto}.rail-variants button,.sony-bottom button,.shoot button{font:inherit;background:transparent;color:inherit;border:0;padding:0;border-radius:0}.rail-variants button{color:#777;font-size:3.3cqw}.sony-bottom{grid-column:1/3;display:flex;justify-content:flex-end;align-items:center;gap:1.2%;border-top:1px solid #333;font-size:3.65cqw;white-space:nowrap}.shoot{position:absolute;inset:0;background:#000;color:#eee;font-size:4.5cqw;line-height:1.05}.shoot-top{position:absolute;top:3%;left:3%;right:3%;display:flex;align-items:flex-start;justify-content:space-between;gap:2%;font-size:3.9cqw}.shoot-top b{font-size:8cqw;font-weight:400}.orange{color:#d6742d}.shoot-left,.shoot-right{position:absolute;top:19%;bottom:16%;display:flex;flex-direction:column;justify-content:space-between;align-items:center;font-size:3.8cqw;width:13%;text-align:center}.shoot-left{left:1%}.shoot-right{right:1%}.shoot-left svg{width:8cqw;height:6cqw}.shoot-left small{font-size:2.8cqw}.shoot-bottom{position:absolute;bottom:3%;left:12%;right:12%;display:flex;justify-content:space-around;align-items:center;font-size:5.2cqw;white-space:nowrap}.movie-bottom{left:4%;right:4%}.rec{color:#eb3429}.gridlines{position:absolute;inset:13% 14%;background:linear-gradient(to right,transparent 33%,#7776 33%,#7776 33.3%,transparent 33.3%,transparent 66%,#7776 66%,#7776 66.3%,transparent 66.3%),linear-gradient(to bottom,transparent 33%,#7776 33%,#7776 33.4%,transparent 33.4%,transparent 66%,#7776 66%,#7776 66.4%,transparent 66.4%)}.histogram{position:absolute;right:15%;bottom:17%;width:25%;border:1px solid #aaa}.histogram svg{width:100%;display:block}.level{position:absolute;inset:43% 22%;display:flex;align-items:center;justify-content:center;gap:2%;color:#5d5}.level i{height:2px;background:#5d5;width:45%}.exposure-scale{position:absolute;bottom:17%;left:20%;font-size:3.1cqw;line-height:1.6}.audio-meter{position:absolute;bottom:14%;left:17%;color:#7a9;font-size:3.2cqw}.quick-hud{position:absolute;left:2%;right:2%;bottom:7%;background:#000d;font-size:4.2cqw;padding:1%;border-top:1px solid #888}.quick-grid{display:grid;grid-template-columns:repeat(6,1fr);gap:1px;margin-top:1%}.quick-grid button{background:#111;border:1px solid #555;color:#ddd;border-radius:0;font:inherit;min-width:0;height:12cqw;overflow:hidden;padding:0;display:grid;place-content:center}.quick-grid small{font-size:2.6cqw}.quick-grid b{font-size:3.1cqw;font-weight:400}.quick-grid .chosen{border:1px solid #e85e15;color:#e85e15}.play-center{position:absolute;inset:20% 5%;display:grid;place-content:center;white-space:pre-line;text-align:center}.hardware{margin:0 0 14px;padding:12px;border:1px solid #383e47;background:#1a1d23;border-radius:10px;display:flex;gap:9px;flex-wrap:wrap;align-items:center;font-size:12px}.hardware label{display:flex;align-items:center;gap:5px}.hardware select{background:#111317;border:1px solid #505561;color:white;padding:6px;border-radius:5px}.hardware input{accent-color:#e87938}.hardware .hint{width:100%;color:#a9b0bc;font-size:11px}.extra-controls{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin-top:15px}.extra-controls button{font-size:11px;letter-spacing:.7px;padding:9px}.extra-controls .active-view{border-color:#e87938;color:#ffaf75}.controls{min-width:110px}.overlay{z-index:2}
`;document.head.appendChild(css);
const hardware=document.createElement("div");hardware.className="hardware";hardware.innerHTML='<label>Dial <select id="hw-mode">'+["P","A","S","M","Auto","Película","S&Q"].map(m=>'<option>'+m+'</option>').join("")+'</select></label><label><input type="checkbox" id="hw-lens"> Objetivo</label><label><input type="checkbox" id="hw-card1"> SD 1</label><label><input type="checkbox" id="hw-card2"> SD 2</label><label>Capacidad <select id="hw-capacity"><option>32</option><option>64</option><option>128</option><option>256</option></select> GB</label><label>Batería <input type="range" id="hw-battery" min="0" max="100" style="width:60px"></label><button id="hw-original">Estado vídeo</button><div class="hint">Controles externos de simulación · no forman parte del menú físico.</div>';
document.querySelector(".sim").before(hardware);
const extras=document.createElement("div");extras.className="extra-controls";extras.innerHTML='<button data-cam="shoot">DISPLAY</button><button data-cam="menu">MENU</button><button data-cam="disp">DISP</button><button data-cam="fn">Fn</button><button data-cam="drive">DRIVE</button><button data-cam="iso">ISO</button><button data-cam="photo">SHUTTER</button><button data-cam="record" style="color:#ff6969">● MOVIE</button><button data-cam="play">▶ PLAY</button>';
document.querySelector(".bodycam").after(extras);
function syncHardware(){for(let k of ["mode","capacity","battery"])$("hw-"+k).value=hw[k];for(let k of ["lens","card1","card2"])$("hw-"+k).checked=!!hw[k];}
syncHardware();
hardware.addEventListener("change",e=>{let k=e.target.id.replace("hw-","");if(!(k in hw))return;if(recording)stop();hw[k]=e.target.type==="checkbox"?e.target.checked:e.target.type==="range"||k==="capacity"?Number(e.target.value):e.target.value;modal=null;normalize();save();render()});
$("hw-original").addEventListener("click",()=>{if(recording)stop();Object.assign(hw,baseline);saved.values={};saved.hw=hw;normalize();save();syncHardware();view="shoot";modal=null;render()});
render=()=>{oldRender();let screen=$("screen");if(view!=="menu"){screen.innerHTML=(view==="play"?playHTML():displayHTML()+(view==="fn"?quickHTML():""))+renderModal()}else{let rows=currentRows();screen.querySelectorAll(".entry").forEach((el,i)=>{if(rows[i]?.disabled)el.classList.add("unavailable")})}extras.querySelectorAll("[data-cam]").forEach(b=>b.classList.toggle("active-view",b.dataset.cam===view))};
jump=(t,p,r=0)=>{view="menu";oldJump(t,p,r)};
showSim=()=>{view="shoot";oldShow();status("Pantalla de toma · MENU abre los ajustes; DISP cambia la información.")};
back=()=>{if(modal){modal=null;render();return}if(view==="fn"||view==="play"){view="shoot";render();return}if(view==="menu"&&!stack.length&&!favoritesMode){view="shoot";render();return}oldBack()};
control=c=>{if(modal?.type==="drive"){let m=modal;if(c==="back"){modal=null;render();return}if(c==="enter"){put(m.key,drives[m.group].values[m.variant]);modal=null;render();return}if(c==="up"||c==="down"){m.group=wrap(m.group+(c==="up"?-1:1),drives.length);m.variant=m.group===1?2:m.group===2?2:m.group===3?4:0}else if(c==="left"||c==="right")m.variant=wrap(m.variant+(c==="left"?-1:1),drives[m.group].values.length);m.variant=clamp(m.variant,0,drives[m.group].values.length-1);render();return}
 if(modal?.type==="rail"){let m=modal;if(c==="back"){modal=null;render();return}if(c==="enter"){modal=null;m.apply(m.options[m.index],m.index);render();return}m.index=wrap(m.index+((c==="up"||c==="left")?-1:1),m.options.length);render();return}
 if(modal){oldControl(c);return}if(view==="fn"){if(c==="back"){back();return}if(c==="enter"){hud(fnItems[fnIndex][1]);return}fnIndex=wrap(fnIndex+({up:-6,down:6,left:-1,right:1}[c]||0),fnItems.length);render();return}
 if(view==="shoot"){if(c==="left")hud("drive");if(c==="right")hud("iso");if(c==="up")nextDisp();if(c==="down"){view="fn";render()}return}
 if(view==="play"){if(c==="back"){back();return}playbackIndex=Math.max(0,playbackIndex+(c==="left"?-1:c==="right"?1:0));render();return}oldControl(c)};
confirmReset=()=>{oldChoose("Restablecer ajuste",["Cancelar","Aceptar"],"Cancelar",x=>{if(x==="Aceptar"){saved.values={};saved.favorites=[];saved.hw=hw;normalize();save();view="shoot";status("Ajustes restablecidos; las tarjetas y el objetivo se conservan.")}})};
function nextDisp(){let valid=disps.map((_,i)=>i).filter(i=>v("sub:DISP Monitor:"+i,i===6?"Desactivar":"Activar")==="Activar");if(!valid.length)valid=[1];hw.disp=valid[wrap(valid.indexOf(hw.disp)+1,valid.length)];save();view="shoot";modal=null;render()}
function cam(c){if(typeof powered!=="undefined"&&!powered)return;if(c==="menu"){if(view==="menu")back();else{view="menu";modal=null;render()}}else if(c==="shoot"){view="shoot";modal=null;render()}else if(c==="disp")nextDisp();else if(c==="fn"){view=view==="fn"?"shoot":"fn";modal=null;render()}else if(c==="drive"||c==="iso"){if(view==="menu")view="shoot";hud(c)}else if(c==="photo")capture(false);else if(c==="record")capture(true);else if(c==="play"){view="play";modal=null;render()}}
document.addEventListener("click",e=>{let b=e.target.closest("button");if(!b||!active)return;let a=b.dataset;
 if(b.id==="reset"||b.id==="homebtn"||b.id==="logo"||b.id==="menu"||b.id==="fn"||a.cam||a.hud||a.rail!==undefined||a.variant!==undefined||a.quick!==undefined){e.stopImmediatePropagation();if(b.id==="homebtn"||b.id==="logo"){if(recording)stop();showHome();return}if(b.id==="reset"){if(recording)stop();confirmReset();return}if(b.id==="menu")cam("menu");else if(b.id==="fn")cam("fn");else if(a.cam)cam(a.cam);else if(a.hud)hud(a.hud);else if(a.quick!==undefined){fnIndex=+a.quick;hud(fnItems[fnIndex][1])}else if(a.rail!==undefined&&modal){if(modal.type==="drive"){modal.group=+a.rail;modal.variant=0}else modal.index=+a.rail;render()}else if(a.variant!==undefined)control(+a.variant<0?"left":"right")}},true);
document.addEventListener("keydown",e=>{if(!active)return;if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)){if(e.target.tagName==="SELECT")e.stopImmediatePropagation();return}let c={m:"menu",d:"disp",f:"fn",i:"iso",p:"play",r:"record"," ":"photo"}[e.key.toLowerCase()];if(c){e.preventDefault();e.stopImmediatePropagation();cam(c)}},true);
// Refresh search index so that newly documented pages are discoverable.
index.splice(0,index.length,...D.tabs.flatMap((t,ti)=>t.pages.flatMap((p,pi)=>p[1].flatMap((s,ri)=>{let [name,,a]=s.split("|"),base={t:ti,p:pi,r:ri,name,path:t.label+" / "+p[0],sub:null};return [base,...(a?.startsWith("@")?(D.submenus[a.slice(1)]||[]).map((ss,sr)=>({...base,name:ss.split("|")[0],path:p[0]+" / "+a.slice(1),sub:sr})):[])]}))));
normalize();save();if(active){view="shoot";render()}
// Deterministic state-rule checks, callable from browser console.
window.SonySimulator={rates,rule,targets,driveGroups:drives,inspect:()=>({hardware:{...hw},view,format:v(K.video,"XAVC S 4K"),rate:rate(),recording}),version:"0.9.3"};

// Physical controls bridge. Single source of camera state, shared with the LCD.
let powered=true,batteryPresent=true,evLocked=true,focusMark="",aeLocked=false,zoomPreview=false;
const physicalDefaults={C1:"0/11/0",C2:"0/4/3",C3:"0/4/0",C4:"1/9/3",AFON:"af-on",AEL:"ae-lock"};
const bindings=()=>({...physicalDefaults,...saved.physical});
const modeList=["Auto","P","A","S","M","1","2","3","Película","S&Q"];
const physicalStatus=()=>({powered,batteryPresent,card1:hw.card1,card2:hw.card2,lens:hw.lens,battery:hw.battery,recording,evLocked,focusMark,aeLocked,view,mode:hw.mode,ev:hw.ev,shutter:hw.shutter,aperture:hw.aperture,bindings:bindings(),memories:Object.keys(saved.memories||{})});
function physicalMode(m){if(!powered||!modeList.includes(m))return;if(recording)stop();if(["1","2","3"].includes(m)){let preset=saved.memories?.[m];if(!preset){status("Memoria "+m+": no hay ajustes registrados. Usa Guardar memoria en el apartado de botones.");return}saved.values={...preset.values};hw.mode=preset.mode;hw.shutter=preset.shutter;hw.aperture=preset.aperture;hw.ev=preset.ev;status("Memoria "+m+" recuperada.")}else hw.mode=m;normalize();save();syncHardware();view="shoot";modal=null;render()}
function rotatePhysical(which,delta){if(!powered)return;delta=Math.sign(delta);if(!delta)return;if(modal||view==="fn"){control(delta>0?"right":"left");return}
 if(view==="menu"){if(which==="front")setTab(tab+delta);else turnPage(delta);return}
 if(view==="play"){control(delta>0?"right":"left");return}
 let swap=v("1/8/5","Av / Tv")==="Tv / Av",what=(which==="front")!==swap?"aperture":"shutter";let mode=modeShort();
 if(mode==="A")what="aperture";else if(mode==="S")what="shutter";else if(mode!=="M"){status("La exposición se controla automáticamente en este modo; cambio de programa pendiente.");return}
 if(what==="aperture"&&!hw.lens){status("Abertura no disponible: no hay objetivo compatible.");return}
 let list=what==="aperture"?["1.4","1.8","2","2.2","2.5","2.8","3.2","3.5","4","4.5","5","5.6","6.3","7.1","8","9","10","11","13","16","18","20","22"]:["1/8000","1/6400","1/5000","1/4000","1/3200","1/2500","1/2000","1/1600","1/1250","1/1000","1/800","1/640","1/500","1/400","1/320","1/250","1/200","1/160","1/125","1/100","1/80","1/60","1/50","1/40","1/30","1/25","1/15","1/10","1″","30″"];
 if(v("1/9/0","Normal")==="Invertida")delta=-delta;
 hw[what]=list[clamp(Math.max(0,list.indexOf(hw[what]))+delta,0,list.length-1)];save();render()}
function physicalFocus(){if(!hw.lens){status("AF no disponible: objetivo no montado.");return}if(v(K.af,"Enfoque man.")==="Enfoque man."){status("Enfoque manual seleccionado.");return}focusMark="●";status("Confirmación AF simulada (sin sensor real).");render()}
function physicalAction(id,arg){if(id==="battery"){if(recording)stop();batteryPresent=!batteryPresent;if(!batteryPresent){powered=false;modal=null;view="shoot"}status(batteryPresent?"Batería insertada. Enciende con ON/OFF.":"Batería extraída.");render();return}if(id==="card1"||id==="card2"){if(recording){status("Detén la grabación antes de extraer una tarjeta.");return}hw[id]=!hw[id];syncHardware();save();status("Ranura "+id.slice(-1)+(hw[id]?": tarjeta insertada.":": tarjeta extraída."));render();return}if(id==="power"){if(!batteryPresent){status("Inserta la batería NP-FZ100.");return}if(recording)stop();powered=!powered;modal=null;view="shoot";render();return}if(!powered){status("Enciende la cámara con ON/OFF.");return}
 if(id==="mode"){physicalMode(arg);return}if(id==="save-memory"){if(!["1","2","3"].includes(arg))return;saved.memories??={};saved.memories[arg]={values:{...saved.values},mode:hw.mode,shutter:hw.shutter,aperture:hw.aperture,ev:hw.ev};save();status("Memoria "+arg+" guardada.");render();return}
 if(id==="front"||id==="rear"){rotatePhysical(id,Number(arg)||1);return}
 if(id==="ev-lock"){evLocked=!evLocked;render();return}
 if(id==="ev"){if(evLocked){status("Desbloquea primero el dial de compensación.");return}let n=clamp(Math.round(Number(arg)*3),-9,9)/3;hw.ev=n.toFixed(1);save();render();return}
 if(id==="half"){view="shoot";modal=null;if(v("0/5/5","Activar")==="Activar")physicalFocus();else status("AF c/obturador desactivado; utiliza AF-ON.");render();return}
 if(id==="lens"){hw.lens=!hw.lens;focusMark="";normalize();syncHardware();save();render();return}
 if(id==="joystick"){if(view==="menu"||modal){control(arg||"enter");return}status("Desplazamiento de punto AF: posición gráfica pendiente.");return}
 if(id==="wheel"){control(arg||"enter");return}if(id==="drive"||id==="ISO"){cam(id==="drive"?"drive":"iso");return}
 if(id==="MOVIE"){if(v("1/9/4","Siempre")==="Solo modo Película"&&!movie()){status("Botón MOVIE restringido al modo Película.");return}cam("record");return}
 if(id==="shutter"){cam(movie()&&v("1/3/0","Desactivar")==="Activar"?"record":"photo");return}
 if(id==="Fn"&&view==="play"){hud("2/0/0");return}
 if(id==="MENU"||id==="Fn"||id==="PLAY"||id==="DISP"){cam({MENU:"menu",Fn:"fn",PLAY:"play",DISP:"disp"}[id]);return}
 if(view==="play"&&["C3","C4","AFON","AEL","Fn"].includes(id)){if(id==="C4"){hud("3/0/2");return}if(id==="C3"){hud("3/0/0");return}if(id==="AFON"){hud("3/1/2");return}if(id==="AEL"){hud("3/2/4");return}return}
 const b=bindings()[id];if(b==="af-on"){physicalFocus();return}if(b==="ae-lock"){aeLocked=!aeLocked;status(aeLocked?"AEL: exposición bloqueada (simulada).":"AEL liberado.");render();return}
 if(b){if(b==="1/9/3"){let cur=v(b,"Enfoque táctil");put(b,cur==="Enfoque táctil"?"Seguim. táctil":"Enfoque táctil");status("Func. de oper. táctil → "+v(b,"Enfoque táctil"));render();return}if(b.startsWith("sub:")&&b!==K.iso){window.SonyHelp?.go(b);openRow();return}if(view==="menu")view="shoot";hud(b);return}}
const originalRenderPhysical=render;render=()=>{originalRenderPhysical();if(!powered){$("screen").innerHTML='<div style="position:absolute;inset:0;background:#000"></div>'}else if(view==="shoot"&&!modal&&(focusMark||aeLocked)){let screen=$("screen");screen.innerHTML+='<div style="position:absolute;left:15%;bottom:16%;font-size:4cqw;color:#8ce29a">'+(focusMark?"● ":"")+(aeLocked?"AEL":"")+'</div>'}};
const originalControlPhysical=control;control=c=>{if(powered)originalControlPhysical(c)};
const originalOpenPhysical=openRow;openRow=()=>{if(powered)originalOpenPhysical()};
window.SonyPhysical={status:physicalStatus,action:physicalAction,defaults:physicalDefaults,modes:modeList,assign:(id,key)=>{if(!Object.hasOwn(physicalDefaults,id))return;saved.physical??={};saved.physical[id]=key;save();render()},reset:()=>{delete saved.physical;save();render()}};

})();