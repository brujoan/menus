/* Contextual learning layer; intentionally outside the simulated camera LCD. */
(()=>{
"use strict";
const meta=window.SONY_HELP, simulator=window.SonySimulator;
const source="https://helpguide.sony.net/ilc/1930/v1/es/index.html", silentSource="https://helpguide.sony.net/ilc/1930/v1/es/contents/TP0002724547.html";
const entries=[], byKey=new Map();
function add(key,raw,path,route){let [name,initial="",action=""]=raw.split("|");const item={key,name,initial,action,path,route,...(meta[key]||{})};entries.push(item);byKey.set(key,item);if(action.startsWith("@")){let name=action.slice(1);if(route.parents.some(x=>x.name===name))return;(D.submenus[name]||[]).forEach((line,i)=>add("sub:"+name+":"+i,line,path+" / "+name,{...route,parents:[...route.parents,{name,row:route.parents.length?route.sub:route.r}],sub:i}))}}
D.tabs.forEach((t,ti)=>t.pages.forEach((p,pi)=>p[1].forEach((raw,ri)=>add(ti+"/"+pi+"/"+ri,raw,t.label+" / "+p[0],{t:ti,p:pi,r:ri,parents:[],sub:null}))));
const relationships=[
["1/4/0","1/4/1","0/1/0","0/10/0","0/10/1","0/11/4"],
["0/0/0","0/0/1","0/0/2","0/0/3","0/0/4","0/0/5"],
["0/0/0","0/1/1","0/11/4","1/5/0","1/5/1"],
["1/0/2","1/0/3","4/1/3","1/0/5","sub:Aj. cám. len+ráp:0","sub:Aj. cám. len+ráp:1"],
["1/0/0","1/0/1","1/0/4","1/1/4","1/1/5","1/2/0"],
["0/2/0","0/2/1","sub:Ajustes de Variación:0","sub:Ajustes de Variación:1"],
["0/4/0","0/4/1","0/4/2","0/4/3","0/5/2","0/5/5","0/6/0"],
["0/4/3","0/4/4","0/4/5","0/5/0","0/6/2","0/6/3","0/6/4","0/6/5"],
["0/8/3","0/8/4","0/8/5"],
["0/11/0","0/11/1","0/12/0"],
["0/13/5","sub:Ajuste de resalte:0","sub:Ajuste de resalte:1","sub:Ajuste de resalte:2"],
["1/4/5","1/4/6","sub:Ajustes SteadyShot:0","sub:Ajustes SteadyShot:1"],
["1/6/3","sub:Ajuste de cebra:0","sub:Ajuste de cebra:1"],
["1/2/3","1/2/4","sub:Ajustes marcador:0","sub:Ajustes marcador:1","sub:Ajustes marcador:2","sub:Ajustes marcador:3"],
["4/1/5","4/2/0","4/2/1","1/9/3"],
["4/4/5","sub:Ajustes soport. grab.:0","sub:Ajustes soport. grab.:1","sub:Ajustes soport. grab.:2","4/4/4","4/5/3","3/2/2","1/4/3"],
["2/0/4","2/0/5","sub:Función PC remoto:0","sub:Ctrl con smartphone:0"],
["2/1/0","2/1/1","2/1/2","2/1/4","sub:Ajustes Bluetooth:0","sub:Ajustes Bluetooth:1"],
["4/2/5","4/3/0","sub:Ajustes HDMI:0","sub:Ajustes HDMI:1","sub:Ajustes HDMI:2","sub:Ajustes HDMI:3"],
["0/8/2","sub:Ajuste ISO:0","sub:Ajuste ISO:1","sub:Ajuste ISO:2"]
];
const silentKeys=new Set(relationships[0]);
const aliases={"obturador mecanico":"toma silenciosa obturador mecanico","shutter mecanico":"toma silenciosa obturador mecanico","obturacion mecanica":"toma silenciosa obturador mecanico","camara lenta":"slow motion camara lenta","balance de blancos":"balance blanco","tarjeta de memoria":"tarjeta memoria","enfoque al ojo":"eye af","salida limpia":"clean hdmi"};
const clean=s=>norm(String(s||"")).replace(/[^a-z0-9]+/g," ").trim();
const stop=new Set(["de","del","la","el","los","las","un","una","para","en","con","como","quiero","usar","poner","activar","cambiar","ajuste","que"]);
function score(item,q){let name=clean(item.name),kw=clean(item.keywords),desc=clean(item.description),path=clean(item.path),compat=clean(item.compat),values=clean(item.initial+" "+(item.action.startsWith("@")||item.action.startsWith("!")?"":item.action));let query=clean(q),parts=query.split(" ").filter(t=>t&&!stop.has(t));if(!parts.length)return 0;let all=[name,kw,desc,path,compat,values].join(" ");if(!parts.every(t=>all.includes(t)))return 0;let s=parts.reduce((sum,t)=>sum+(name.includes(t)?12:0)+(kw.includes(t)?8:0)+(desc.includes(t)?4:0)+(values.includes(t)?3:0)+(compat.includes(t)?2:0)+(path.includes(t)?1:0),0);let phrase=parts.join(" ");if(name===phrase)s+=60;else if(name.includes(phrase))s+=32;if(kw.includes(phrase))s+=24;if(desc.includes(phrase))s+=12;if(item.key==="1/4/0"&&/obturador mecanico|obturacion mecanica|shutter mecanico/.test(query))s+=120;return s}
function search(query){let q=clean(query);let original=entries.map(e=>({e,s:score(e,q)}));let alias=aliases[q];if(alias)original.forEach(x=>x.s=Math.max(x.s,score(x.e,alias)));return original.filter(x=>x.s>0).sort((a,b)=>b.s-a.s).map(x=>x.e)}
function live(item){let r=simulator.rule(parse([item.name,item.initial,item.action].join("|"),item.key));if(item.route.parents.length){const route=item.route;for(let i=0;i<route.parents.length;i++){const p=route.parents[i];let key=i===0?route.t+"/"+route.p+"/"+route.r:"sub:"+route.parents[i-1].name+":"+p.row;let parent=byKey.get(key);if(!parent)continue;let x=simulator.rule(parse([parent.name,parent.initial,parent.action].join("|"),parent.key));if(x.disabled){r.disabled=true;r.message=[r.message,parent.name+": "+x.message].filter(Boolean).join("\n\n")}}}return r}
const styles=document.createElement("style");styles.textContent=`
.help-panel{margin-top:14px;padding:17px;border-radius:12px;border:1px solid #3c414b;background:#1a1e25}.help-panel h2{margin:0 0 7px;font-size:18px}.help-panel h3{margin:14px 0 5px;font-size:12px;text-transform:uppercase;letter-spacing:.07em;color:#aeb7c5}.help-panel p{margin:5px 0;color:#e3e6ec;font-size:14px;line-height:1.55}.help-panel .help-path,.help-panel .help-note{color:#aab1be;font-size:12px}.help-panel .help-current{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:9px 0}.help-panel .help-state{font-size:12px;border:1px solid #46564c;border-radius:5px;padding:4px 8px;color:#b8d8c6}.help-panel .help-state.blocked{border-color:#966242;color:#ffc292}.help-panel .help-state.pending{border-color:#555a66;color:#bbc1cc}.help-panel .help-links{display:flex;flex-wrap:wrap;gap:6px}.help-panel .help-links button{font-size:12px;padding:5px 8px;text-align:left}.help-panel a{font-size:12px;color:#a8c7ef}.help-panel .help-terms{color:#aab1be;font-size:12px}.results .search-title{display:flex;justify-content:space-between;gap:7px}.results .search-title span{font-size:11px;color:#eab584}.results button small{font-size:11px;margin-top:3px}.results button .search-summary{color:#ccd2dc;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.results button:hover{background:#282e38}.help-version{font-variant-numeric:tabular-nums;letter-spacing:.03em}.help-match-count{font-size:12px;color:#b8c0ce;padding:4px 0 9px}`;
document.head.appendChild(styles);
const panel=document.createElement("section");panel.className="help-panel";panel.id="setting-help";panel.setAttribute("aria-live","polite");$("status").after(panel);
let displayed=null;
function related(item){const keys=new Set();relationships.filter(group=>group.includes(item.key)).forEach(group=>group.forEach(k=>{if(k!==item.key&&byKey.has(k))keys.add(k)}));if(item.route.parents.length){let parent=item.route.parents.at(-1),route=item.route;let parentItem=entries.find(x=>x.route.t===route.t&&x.route.p===route.p&&x.route.r===route.r&&x.action==="@"+parent.name);if(parentItem)keys.add(parentItem.key)}if(item.action.startsWith("@"))entries.filter(e=>e.route.t===item.route.t&&e.route.p===item.route.p&&e.route.r===item.route.r&&e.route.parents.at(-1)?.name===item.action.slice(1)).forEach(e=>keys.add(e.key));return [...keys].map(k=>byKey.get(k)).filter(Boolean)}
function show(item){displayed=item||null;if(!item){panel.innerHTML='<h2>Guía de ajustes</h2><p>Selecciona un ajuste del menú o busca lo que quieres hacer, por ejemplo «obturador mecánico», «cámara lenta» o «señal limpia HDMI».</p>';return}let r=live(item),pending=!r.action,links=related(item);let state=r.disabled?"Bloqueado en el estado actual":pending?"Selector aún no reproducido":r.action.startsWith("!")?"Aviso o condición especial":"Disponible en el simulador";
panel.innerHTML='<div class="help-path">'+esc(item.path)+'</div><h2>'+esc(item.name)+'</h2><div class="help-current"><span class="help-state '+(r.disabled?"blocked":pending?"pending":"")+'">'+esc(state)+'</span>'+(r.value&&r.value!=="—"?'<strong>'+esc(r.value)+'</strong>':"")+'</div><p>'+esc(item.description||"Descripción pendiente de documentación.")+'</p><h3>Compatibilidades y condiciones</h3><p>'+esc(item.compat||"No se han verificado restricciones adicionales específicas para este ajuste.")+'</p>'+(r.disabled?'<p class="help-note"><strong>Motivo actual:</strong> '+esc(r.message||"Condición no disponible").replace(/\n+/g," · ")+'</p>':"")+(links.length?'<h3>Ajustes relacionados</h3><div class="help-links">'+links.map(e=>'<button data-help-key="'+esc(e.key)+'">'+esc(e.name)+'</button>').join("")+'</div>':"")+(item.keywords?'<h3>Términos de búsqueda</h3><p class="help-terms">'+esc(item.keywords)+'</p>':"")+'<h3>Referencia</h3><a href="'+(silentKeys.has(item.key)?silentSource:source)+'" target="_blank" rel="noopener noreferrer">Guía de ayuda Sony ILCE-7RM4 ↗</a><p class="help-note">Resumen orientativo. Los bloqueos de la simulación se distinguen de las condiciones descritas; las combinaciones no comprobadas pueden diferir del equipo real.</p>';
}
function current(){if(simulator.inspect().view!=="menu"&&!modal)return null;let r=currentRows()[row];if(modal?.key&&byKey.has(modal.key))return byKey.get(modal.key);if(modal?.title&&r?.name!==modal.title){let matched=entries.find(x=>x.name===modal.title);if(matched)return matched}return r?byKey.get(r.key):null}
const beforeRender=render;render=()=>{beforeRender();show(current());if($("search").value.trim())drawResults()};
function go(key){let item=byKey.get(key);if(!item)return;let r=item.route;jump(r.t,r.p,r.r);for(const parent of r.parents){const selected=currentRows()[row];if(selected?.disabled){show(item);return}stack.push({name:parent.name,row});row=0;if(parent!==r.parents.at(-1)){let next=r.parents[r.parents.indexOf(parent)+1];row=next.row}}if(r.sub!==null)row=r.sub;modal=null;render();show(item)}
function drawResults(){let q=$("search").value.trim();$("sections").classList.toggle("hidden",!!q);if(!q){$("results").innerHTML="";return}let matches=search(q);$("results").innerHTML='<div class="help-match-count">'+matches.length+' coincidencias</div>'+matches.slice(0,70).map(item=>{let r=live(item);return '<button data-help-key="'+esc(item.key)+'"><div class="search-title"><strong>'+esc(item.name)+'</strong>'+(r.disabled?'<span>Bloqueado</span>':"")+'</div><small>'+esc(item.path)+'</small><small class="search-summary">'+esc(item.description||"")+'</small></button>'}).join("")+(matches.length?"":'<p>Sin resultados. Prueba otra palabra o una función del equipo.</p>')}
$("search").placeholder="Ej. obturador mecánico, slow motion…";
$("search").addEventListener("input",drawResults);
document.addEventListener("click",e=>{let b=e.target.closest("[data-help-key]");if(!b||!active)return;e.stopImmediatePropagation();go(b.dataset.helpKey)},true);
window.SonyHelp={entries,search,live,go,coverage:()=>({entries:entries.length,described:entries.filter(e=>e.description).length,missing:entries.filter(e=>!e.description).map(e=>e.key+" "+e.name)})};
if(active)render();else show(null);
})();