// Tastiera, mouse e tocco (joystick + pulsanti DIPINGI / BIANCO / DJ / PAUSA).
IDDRHA.Input=(function(){
const C=IDDRHA.Config,t={},colpi={},clicks=[],joy={on:false,id:-1,ox:0,oy:0,x:0,y:0};
let touch=false;const bt={d:false,b:false,j:false,p:false},bid={};
const BT=[["d",275,205,24],["b",236,216,14],["j",300,168,14],["p",302,38,14]];
const cv=document.getElementById("schermo");
function pos(e){const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*C.LARGHEZZA/r.width,y:(e.clientY-r.top)*C.ALTEZZA/r.height};}
addEventListener("keydown",e=>{if(e.code==="Space"||e.code.indexOf("Arrow")===0||e.code.indexOf("Alt")===0)e.preventDefault();if(!t[e.code])colpi[e.code]=true;t[e.code]=true;});
addEventListener("keyup",e=>{t[e.code]=false;});
addEventListener("blur",()=>{for(const k in t)t[k]=false;});
cv.addEventListener("pointerdown",e=>{clicks.push(pos(e));});
const held=new Map();
const pad=document.querySelector('.dpad');
function sync(k){t[k]=[...held.values()].some(v=>v.keys.includes(k));document.querySelectorAll('[data-key="'+k+'"]').forEach(b=>b.classList.toggle('pressed',!!t[k]));}
function setHeld(id,keys){const old=held.get(id)?.keys||[];held.set(id,{keys});for(const k of new Set([...old,...keys])){const was=t[k];sync(k);if(t[k]&&!was)colpi[k]=true;}}
function release(e){const old=held.get(e.pointerId);if(!old)return;held.delete(e.pointerId);old.keys.forEach(sync);}
function padMove(e){const r=pad.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5,keys=[];if(x<-.15)keys.push('ArrowLeft');if(x>.15)keys.push('ArrowRight');if(y<-.15)keys.push('ArrowUp');if(y>.15)keys.push('ArrowDown');setHeld(e.pointerId,keys);}
pad.addEventListener('pointerdown',e=>{e.preventDefault();try{pad.setPointerCapture(e.pointerId);}catch(_){}padMove(e);});pad.addEventListener('pointermove',e=>{if(held.has(e.pointerId))padMove(e);});
for(const event of ['pointerup','pointercancel','lostpointercapture'])pad.addEventListener(event,release);
document.querySelectorAll('[data-key]').forEach(b=>{if(pad.contains(b))return;b.addEventListener('pointerdown',e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId);}catch(_){}setHeld(e.pointerId,[b.dataset.key]);});for(const event of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(event,release);});
const stick=document.getElementById('joystick'),knob=stick.firstElementChild,mode=document.getElementById('control-mode');let stickId=null;
function centerStick(){stickId=null;joy.on=false;knob.style.transform='translate(-50%,-50%)';}
function moveStick(e){const r=stick.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2,m=Math.hypot(dx,dy),max=r.width*.32,k=m?Math.min(1,max/m):0;knob.style.transform=`translate(calc(-50% + ${dx*k}px),calc(-50% + ${dy*k}px))`;joy.ox=joy.oy=0;joy.x=dx*k/max*24;joy.y=dy*k/max*24;joy.on=true;}
stick.addEventListener('pointerdown',e=>{if(stickId!==null)return;e.preventDefault();stickId=e.pointerId;stick.setPointerCapture(e.pointerId);moveStick(e);});stick.addEventListener('pointermove',e=>{if(e.pointerId===stickId)moveStick(e);});for(const ev of ['pointerup','pointercancel','lostpointercapture'])stick.addEventListener(ev,e=>{if(e.pointerId===stickId)centerStick();});
function chooseMode(v){reset();centerStick();document.body.classList.toggle('joy-mode',v==='pad');mode.textContent=v==='pad'?'USA FRECCE':'USA PAD';mode.dataset.mode=v;try{localStorage.setItem('iddrha-main-control',v)}catch(_){} }
let savedMode='arrows';try{savedMode=localStorage.getItem('iddrha-main-control')||'arrows'}catch(_){}chooseMode(savedMode);mode.addEventListener('click',()=>chooseMode(document.body.classList.contains('joy-mode')?'arrows':'pad'));
const fs=document.getElementById('fullscreen');fs.addEventListener('click',async()=>{try{if(document.fullscreenElement||document.webkitFullscreenElement){await (document.exitFullscreen||document.webkitExitFullscreen).call(document);}else{const fn=document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen;if(!fn){alert('Schermo intero non disponibile: su iPhone usa Aggiungi alla schermata Home.');return;}await fn.call(document.documentElement);}}catch(_){alert('Schermo intero non disponibile in questo browser.');}});
document.addEventListener("contextmenu",e=>e.preventDefault());
addEventListener("pointerup",release);addEventListener("pointercancel",release);
function reset(){centerStick();held.clear();for(const k in colpi)colpi[k]=false;clicks.length=0;for(const k in t)t[k]=false;document.querySelectorAll(".pressed").forEach(b=>b.classList.remove("pressed"));}
addEventListener("blur",reset);addEventListener("orientationchange",reset);document.addEventListener("visibilitychange",reset);
document.getElementById("audio-mobile").addEventListener("click",e=>{const on=IDDRHA.Audio.commuta();e.currentTarget.textContent=on?"♪ AUDIO":"♪ MUTO";e.currentTarget.dataset.muted=String(!on);});
return{joy,touch:()=>touch,
 dir(){let x=(t.ArrowRight||t.KeyD?1:0)-(t.ArrowLeft||t.KeyA?1:0),y=(t.ArrowDown||t.KeyS?1:0)-(t.ArrowUp||t.KeyW?1:0);
  if(!x&&!y&&joy.on){const dx=joy.x-joy.ox,dy=joy.y-joy.oy,m=Math.hypot(dx,dy);if(m>4){const k=Math.min(1,m/24)/m;x=dx*k;y=dy*k;}}
  return{x,y};},
 dipinge:()=>!!t.Space||bt.d,
 bianco:()=>!!(t.AltLeft||t.AltRight)||bt.b,
 dj:()=>!!(t.ShiftLeft||t.ShiftRight)||bt.j,
 preme(k){const r=!!colpi[k];colpi[k]=false;return r;},
 click:()=>clicks.shift(),
 pausaTouch(){const r=bt.p;bt.p=false;return r;},
 fine(){for(const k in colpi)colpi[k]=false;clicks.length=0;bt.p=false;}};
})();
