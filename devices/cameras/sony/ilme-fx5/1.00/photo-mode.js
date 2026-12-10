/* Photo-mode assets are sanitized, cropped owner photographs.
   Local import is data-only; no executable code is accepted. */
window.FX5PhotoMode=(()=>{
 const key="menus:fx5:photo-pack:v1",sides=["rear","top","front","left","right","bottom"];
 let pack=null,mode="photo",revision=0;
 function validate(p){
  if(!p||p.version!==1||p.model!=="ILME-FX5"||p.width!==1200||p.height!==700||!p.views)throw Error("Archivo de imágenes de FX5 no válido.");
  for(const s of sides){const v=p.views[s];if(v&&typeof v.image!=="string"&&Array.isArray(v.imageChunks)){if(v.imageChunks.length>1000||v.imageChunks.some(x=>typeof x!=="string"||x.length>4000))throw Error("Datos de imagen inválidos: "+s);v.image="data:image/webp;base64,"+v.imageChunks.join("");delete v.imageChunks}if(!v||typeof v.image!=="string"||!/^data:image\/webp;base64,[A-Za-z0-9+/=]+$/.test(v.image)||v.image.length>1000000||!v.points)throw Error("Vista inválida: "+s);
   for(const [name,q] of Object.entries(v.points)){if(!Array.isArray(q)||q.length!==4||q.some(x=>typeof x!=="number"||!Number.isFinite(x)||x<0||x>100)||q[2]<=0||q[3]<=0)throw Error("Zona inválida: "+name)}
   if(s==="rear"&&(!Array.isArray(v.lcd)||v.lcd.length!==4||v.lcd.some(x=>typeof x!=="number"||!Number.isFinite(x)||x<0||x>100)||v.lcd[0]+v.lcd[2]>100||v.lcd[1]+v.lcd[3]>100))throw Error("Área LCD inválida.");
  }return p
 }
 try{const p=localStorage.getItem(key);if(p)pack=validate(JSON.parse(p));mode=localStorage.getItem(key+":mode")==="vector"?"vector":"photo"}catch{}
 function active(s){return mode==="photo"&&pack?.views[s]||null}
 function setMode(m){mode=m==="vector"?"vector":"photo";revision++;try{localStorage.setItem(key+":mode",mode)}catch{}}
 function accept(p,persist=true){pack=validate(p);mode="photo";revision++;if(persist){try{localStorage.setItem(key,JSON.stringify(pack));localStorage.setItem(key+":mode","photo")}catch{return false}}return true}
 async function loadBundled(){if(pack)return false;try{const res=await fetch("fx5-photo-pack.json?v=1",{cache:"no-cache"});if(!res.ok)return false;const p=await res.json();if(pack)return false;const previous=mode;accept(p,false);mode=previous;return true}catch{return false}}
 async function importFile(file){if(!file||file.size>4000000)throw Error("Selecciona el archivo fx5-photo-pack.json (máximo 4 MB).");return accept(JSON.parse(await file.text()))}
 return {active,has:()=>!!pack,mode:()=>mode,revision:()=>revision,setMode,accept,importFile,loadBundled};
})();