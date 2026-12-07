// Avvio e macchina a stati: menu, istruzioni, gioco, pausa, livello completato, game over, finale.
(function(){
const C=IDDRHA.Config,I=IDDRHA.Input,A=IDDRHA.Audio,S=IDDRHA.Salvataggi,K=IDDRHA.Consenso,P=IDDRHA.Parcheggi,PE=IDDRHA.Personaggi,L=IDDRHA.Livelli,G=IDDRHA.Giocatore,U=IDDRHA.Schermate,D=IDDRHA.Disegno,F=IDDRHA.Funghi;
const cv=document.getElementById("schermo"),c=cv.getContext("2d");c.imageSmoothingEnabled=false;
const contenitore=document.getElementById("contenitore");
function adatta(){const css=getComputedStyle(contenitore);const lati=[...contenitore.querySelectorAll(".mobile-pad")].filter(el=>getComputedStyle(el).display!=="none"&&getComputedStyle(el).position!=="absolute");const w=contenitore.clientWidth-parseFloat(css.paddingLeft)-parseFloat(css.paddingRight)-lati.reduce((n,el)=>n+el.offsetWidth+4,0);const h=contenitore.clientHeight-parseFloat(css.paddingTop)-parseFloat(css.paddingBottom);const wide=contenitore.classList.contains("menu-wide");const ratio=wide?2048/877:4/3;const k=Math.max(1,wide?Math.max(w/ratio,h):Math.min(w/ratio,h));cv.style.width=ratio*k+"px";cv.style.height=k+"px";}
addEventListener("resize",adatta);addEventListener("orientationchange",()=>{adatta();setTimeout(adatta,250);});if(window.visualViewport)window.visualViewport.addEventListener("resize",adatta);adatta();
let st="menu",sel=-1,niv=1,liv=null,pl=null,fin=null,t=0,tf=0,tc=0,tv=0,td=0,djPrima=false,urto=0,trans={x:-55,y:80,fase:"",timer:0};
// Zoom solo della mappa: HUD, menu e comandi restano fissi.
const zoomLivelli=[1,1.25,1.5,2,2.5,3];let zi=0;
const zm=document.getElementById("zoom-out"),zp=document.getElementById("zoom-in"),zv=document.getElementById("zoom-value");
function zoomCambia(delta){zi=Math.max(0,Math.min(zoomLivelli.length-1,zi+delta));zv.textContent=Math.round(zoomLivelli[zi]*100)+"%";zm.disabled=zi===0;zp.disabled=zi===zoomLivelli.length-1;}
zm.addEventListener("click",()=>zoomCambia(-1));zp.addEventListener("click",()=>zoomCambia(1));zv.addEventListener("click",()=>zoomCambia(-zi));zoomCambia(0);
function camera(){const z=zoomLivelli[zi],w=320/z,h=218/z;const x=Math.max(0,Math.min(320-w,G.g.x-w/2)),y=Math.max(22,Math.min(240-h,G.g.y-h/2));c.save();c.beginPath();c.rect(0,22,320,218);c.clip();c.translate(0,22);c.scale(z,z);c.translate(-x,-y);return {z,x,y};}
const voci=()=>["NUOVA PARTITA","CONTINUA","ISTRUZIONI","CREDITI","ESCI","LIVELLO BONUS"];
const ok=()=>{const a=I.preme("Enter"),b=I.preme("Space"),k=I.click();return a||b||!!k;};
function avvia(n,conArrivo=false){niv=n;liv=L.crea(n);pl=PE.crea(liv.def,liv.spots);if(!conArrivo)K.reset();K.pausaEnergia=0;urto=0;G.reset();if(n===1){G.g.x=160;G.g.y=130;G.g.piccolo=true;}if(n>1){G.g.x=155;G.g.y=liv.def.lanes[0]+2;const safe=n===3?{x:160,y:130}:n===4?{x:150,y:110}:G.sbarco(liv,pl)||G.sbarco(liv,[]);if(safe){G.g.x=safe.x;G.g.y=safe.y;}G.g.piccolo=true;}P.pulisci();tf=0;tv=0;djPrima=false;A.livello(n);A.musica(true);
 if(conArrivo&&liv.def.route){
 const meta=G.percorsoFilobus(liv,pl)||G.percorsoFilobus(liv,[]);
 if(meta){const path=meta.path.slice().reverse();trans={x:liv.def.route(meta.side,48),y:48,dir:1,fase:"entra",timer:0,meta,path};st="arrivo";return;}
 }if(conArrivo){trans={x:-55,y:liv.def.lanes?liv.def.lanes[0]:80,fase:"entra",timer:0,meta:G.sbarco(liv,pl)};if(!trans.meta){trans.meta=G.sbarco(liv,[]);for(const o of pl.filter(o=>o.k==="a"&&o.st==="park")){if(o.spot)o.spot.auto=null;o.spot=null;o.st="drive";o.x=-40;o.y=o.lane;}}st="arrivo";}else st="gioco";}
function avviaPartenza(){const meta=G.percorsoFilobus(liv,pl);if(!meta){st="gioco";P.testo(G.g.x,G.g.y-18,"FERMATA NON LIBERA","#ffd800");return;}trans={x: G.g.x<meta.x? -55:375,y:meta.y,stop:meta.x,dir:G.g.x<meta.x?1:-1,fase:"entra",timer:0,meta,path:meta.path};if(liv.def.route){trans.y=48;trans.x=liv.def.route(meta.side,48);trans.dir=1;}G.g.dip=G.g.bia=G.g.dj=false;st="partenza";A.suona("filobus");}
function aggiornaTransito(dt){
 trans.timer+=dt;
 // Traffico fermo durante la manovra di salita, per mantenere libero il percorso.
 if(trans.fase==="entra"){
  if(liv.def.route&&trans.meta.side!==undefined){trans.y=Math.min(trans.meta.y,trans.y+85*dt);trans.x=liv.def.route(trans.meta.side,trans.y);if(trans.y===trans.meta.y){trans.fase="fermo";trans.timer=0;}return;}
  const stop=trans.stop??132;trans.x+=Math.sign(stop-trans.x)*Math.min(Math.abs(stop-trans.x),105*dt);
  if(Math.abs(trans.x-stop)<.001){trans.fase="fermo";trans.timer=0;A.suona("filobus");}
 }else if(trans.fase==="fermo"){
  if(trans.timer>(st==="arrivo"?0.9:0.75)){trans.fase=st==="arrivo"?"scende":"avvicina";trans.timer=0;}
 }else if(trans.fase==="avvicina"){
  if(!G.camminaPercorso(dt,liv,pl,trans.path)){st="gioco";return;}
  if(!trans.path.length){trans.fase="sale";trans.timer=0;}

 }else if(trans.fase==="scende"){
  if(trans.timer>1.3){if(liv.def.route&&trans.path){G.g.x=trans.meta.doorX;G.g.y=trans.meta.door;trans.fase="sbarco";}else{G.g.x=trans.meta.x;G.g.y=trans.meta.y;trans.fase="esci";}trans.timer=0;}
 }else if(trans.fase==="sbarco"){
 if(!G.camminaPercorso(dt,liv,pl,trans.path)||!trans.path.length){trans.fase="esci";trans.timer=0;}
 }else if(trans.fase==="sale"){
  if(trans.timer>1.3){trans.fase="esci";trans.timer=0;}
 }else if(trans.fase==="esci"){
  if(liv.def.route&&trans.meta.side!==undefined){trans.y+=100*dt;trans.x=liv.def.route(trans.meta.side,trans.y);if(trans.y>255){if(st==="arrivo"){st="gioco";A.musica(true);salvaPartita();}else {avvia(niv+1,true);salvaPartita();} }return;}
  trans.x+=(trans.dir??1)*125*dt;
  if(trans.x>375||trans.x<-55){
   if(st==="arrivo"){st="gioco";A.musica(true);salvaPartita();}
   
   else if(niv<5){avvia(niv+1,true);salvaPartita();}
   else{fin=L.crea(1);fin.spots.forEach(s=>{s.fatto=true;});st="finale";if(niv===5)S.sbloccaBonus();S.cancella();tc=0;A.musica("fine");A.suona("vittoria");}
  }
 }
}
const clip=document.getElementById("clip-finale"),clipPlay=document.getElementById("clip-play");
function terminaClip(){if(st!=="clip")return;clip.pause();clip.hidden=true;clipPlay.hidden=true;st="finale";tc=12.01;S.sbloccaBonus();S.cancella();A.musica("fine");}
function riproduciClip(){clipPlay.hidden=true;clip.play().catch(()=>{if(st==="clip")clipPlay.hidden=false;});}
function avviaClip(){fin=L.crea(5);fin.spots.forEach(s=>{s.fatto=true;});st="clip";A.musica(false);clip.muted=!A.attivo();clip.hidden=false;clip.currentTime=0;riproduciClip();}
clip.addEventListener("ended",terminaClip);clip.addEventListener("error",terminaClip);clipPlay.addEventListener("click",riproduciClip);
document.addEventListener("visibilitychange",()=>{if(st==="clip"){if(document.hidden)clip.pause();else riproduciClip();}});
let pausaDa="gioco", messaggioSalva="", autoSave=0;
function salvaPartita(){
 const fase=st==="pausa"?pausaDa:st;
 if(!liv||!["gioco","arrivo","partenza","completo"].includes(fase))return false;
 const idx=o=>o?pl.indexOf(o):-1;
 return S.salva({v:2,niv,fase,zi,tf,tv,td,tc,urto,trans,g:{...G.g},k:Object.fromEntries(Object.entries(K).filter(([k,v])=>typeof v==="number")),spots:liv.spots.map(s=>({fatto:s.fatto,prog:s.prog,pw:s.pw,auto:idx(s.auto),riserva:idx(s.riserva)})),aiuole:liv.aiuole.map(a=>({...a})),pl:pl.map(o=>({...o,spot:o.spot?liv.spots.indexOf(o.spot):-1})),djTimer:pl.djTimer||0});
}
function ripristina(d){
 if(typeof d==="number"){avvia(d);return;}
 avvia(d.niv);if(d.spots.length!==liv.spots.length){messaggioSalva="Salvataggio incompatibile";st="menu";return;}
 Object.assign(K,Object.fromEntries(Object.entries(d.k).filter(([key])=>Object.prototype.hasOwnProperty.call(K,key)&&typeof K[key]==="number")));Object.assign(G.g,d.g);G.g.mov=G.g.dip=G.g.bia=G.g.dj=false;
 pl.length=0;d.pl.forEach(o=>pl.push({...o,spot:liv.spots[o.spot]||null}));pl.djTimer=d.djTimer||0;
 d.spots.forEach((s,i)=>Object.assign(liv.spots[i],s,{auto:pl[s.auto]||null,riserva:pl[s.riserva]||null}));liv.fatti=liv.spots.filter(s=>s.fatto).length;
 d.aiuole.forEach((a,i)=>{if(liv.aiuole[i])Object.assign(liv.aiuole[i],a);});
 tf=d.tf;tv=d.tv;td=d.td;tc=d.tc;urto=d.urto;trans=d.trans;zoomCambia(d.zi-zi);djPrima=false;st=d.fase;A.musica(st==="completo"?"fine":true);
}
function mettiPausa(){pausaDa=st;st="pausa";A.musica(false);messaggioSalva=salvaPartita()?"Progressi salvati":"Salvataggio non disponibile";}
function riprendi(){st=pausaDa;A.musica(st==="completo"?"fine":true);}
function salvaEsci(){if(salvaPartita()){st="menu";A.musica(false);}else messaggioSalva="Errore: partita non salvata";}
function apriBonus(){if(!S.bonusSbloccato())return;A.musica(false);location.href="bonus/index.html";}
function scegli(v){if(v==="LIVELLO BONUS"){apriBonus();return;}A.suona("pennello");
 if(v==="NUOVA PARTITA")st="obiettivi";else if(v==="CONTINUA"){if(S.esiste())ripristina(S.carica());}else if(v==="ISTRUZIONI")st="istr";else if(v==="CREDITI")st="crediti";else if(v==="ESCI")st="esci";}
document.addEventListener("visibilitychange",()=>{if(document.hidden&&["gioco","arrivo","partenza","completo"].includes(st))mettiPausa();});
addEventListener("pagehide",salvaPartita);
let menuMusica=true;
function aggiorna(dt){
 if(document.getElementById("intro-arcade")&&!document.getElementById("intro-arcade").hidden){I.fine();return;}
 const inMenu=["menu","obiettivi","istr","crediti","esci"].includes(st);
 if(inMenu&&!menuMusica){A.livello(0);A.musica(true);}
 menuMusica=inMenu;
 if(innerHeight>innerWidth){if(["gioco","arrivo","partenza","completo"].includes(st))mettiPausa();I.fine();return;}
 t+=dt;
 if(["gioco","arrivo","partenza","completo"].includes(st)){autoSave+=dt;if(autoSave>=5){autoSave=0;salvaPartita();}}
 if(st==="menu"){if(I.preme("KeyM"))A.commuta();const v=voci();const n=S.bonusSbloccato()?v.length:v.length-1;if(sel>=n)sel=0;
  if(I.preme("ArrowUp")||I.preme("KeyW"))sel=sel<0?n-1:(sel+n-1)%n;
  if(I.preme("ArrowDown")||I.preme("KeyS"))sel=(sel+1)%n;
  if(I.preme("Enter")||I.preme("Space"))scegli(v[sel<0?0:sel]);
  else{const k=I.click();if(k){const i=U.voceMenu(k.x,k.y,n);if(i>=0){sel=i;const voce=v[i];setTimeout(()=>{if(st==="menu"&&sel===i)scegli(voce);},120); }}}}
 else if(st==="obiettivi"){const k=I.click();if(I.preme("Escape"))st="menu";else if(I.preme("Enter")||I.preme("Space")||(k&&k.x>=119&&k.x<=201&&k.y>=205&&k.y<=237)){S.cancella();avvia(1);salvaPartita();}}
 else if(st==="istr"||st==="crediti"||st==="esci"){if(ok()||I.preme("Escape"))st="menu";}
 else if(st==="arrivo"||st==="partenza"){if(I.preme("KeyP")||I.preme("Escape"))mettiPausa();else aggiornaTransito(dt);}
 else if(st==="gioco"){
  if(I.preme("Escape")||I.preme("KeyP")||I.pausaTouch()){mettiPausa();}
  else{
   tf+=dt;const blocco=K.riposo>0,dj=I.dj()&&!blocco,bia=I.bianco()&&!blocco&&!dj;
   G.aggiorna(dt,liv,I.dir(),blocco,dj,pl);
   const r=P.aggiorna(liv,G.g,I.dipinge()&&!blocco&&!dj,bia,dt);
   K.aggiorna(dt,G.g.dip||G.g.bia,dj,G.g.mov||Math.hypot(I.dir().x,I.dir().y)>0.1);
   if(dj&&!djPrima){K.djset();A.musica("dj");P.testo(G.g.x,G.g.y-18,"DJ SET! +20%","#ff6cff");}else if(!dj&&djPrima){A.musica(true);}djPrima=dj;
   if(r){if(r.tipo==="blu"){K.blu();PE.reagisci(pl,r.s.x+r.s.w/2,r.s.y+r.s.h/2,false,r.s);PE.blu(pl,r.s);}else{K.bianco();PE.reagisci(pl,r.s.x+r.s.w/2,r.s.y+r.s.h/2,true,r.s);}A.suona("completato");}
   if(K.energia>0&&K.consenso>0)F.aggiorna(liv,G.g,dt,K,pl);
   PE.aggiorna(pl,dt,K.rabbia,dj?{x:G.g.x,y:G.g.y}:null);
   urto=Math.max(0,urto-dt);
   const auto=PE.investimento(pl,G.g.x,G.g.y);
   if(auto&&urto===0){K.energia=Math.max(0,K.energia-15);K.pausaEnergia=0;urto=2;A.suona("clacson");P.testo(G.g.x,G.g.y-18,"INVESTITA! -15 ENERGIA","#ff5050");}
   if(dj){td+=dt;if(td>0.25){td=0;A.suona("dj");}}
   if(K.tend<0){tv+=dt;if(tv>3){A.suona("caloConsenso");tv=0;}}
   if(K.consenso<=0||K.energia<=0){st="over";S.cancella();tc=0;A.musica(false);A.suona("sconfitta");}
   else if(liv.fatti>=liv.spots.length){st="completo";tc=0;salvaPartita();A.musica("fine");A.suona("vittoria");}

  }}
 else if(st==="pausa"){
  const k=I.click();
  if(I.preme("Escape")||I.preme("KeyP")||I.preme("Enter")||(k&&k.x>=65&&k.x<=255&&k.y>=83&&k.y<=108))riprendi();
  else if(I.preme("KeyS")||(k&&k.x>=65&&k.x<=255&&k.y>=114&&k.y<=139))messaggioSalva=salvaPartita()?"Progressi salvati":"Errore: partita non salvata";
  else if(I.preme("KeyM")||(k&&k.x>=65&&k.x<=255&&k.y>=145&&k.y<=170))salvaEsci();}
 else if(st==="completo"){if(I.preme("Escape")||I.preme("KeyP")){mettiPausa();I.fine();return;}tc+=dt;if(tc>0.7&&ok()){if(niv<5)avviaPartenza();else avviaClip();}}
 else if(st==="clip"){if(I.preme("Enter")&&!clipPlay.hidden)riproduciClip();}
 else if(st==="over"){tc+=dt;if(tc>0.8&&ok())st="menu";}
 else if(st==="finale"){tc+=dt;if(tc>12){const k=I.click();if((k&&k.x>=84&&k.x<=230&&k.y>=198&&k.y<=228)||I.preme("KeyB")||I.preme("Enter")||I.preme("Space"))apriBonus();else if(k||I.preme("Enter")||I.preme("Space")||I.preme("Escape"))st="menu";}}
 I.fine();
}
// Fumetti in coordinate schermo: non scalano con la telecamera.
function fumettiVisibili(cam){
 const proietta=(x,y)=>({x:(x-cam.x)*cam.z,y:22+(y-cam.y)*cam.z});
 const p=proietta(G.g.x,G.g.y),dir=I.dir(),usati=[];
 const blocco={x:p.x-16+Math.min(0,dir.x*36),y:p.y-23+Math.min(0,dir.y*36),w:32+Math.abs(dir.x)*36,h:39+Math.abs(dir.y)*36};
 const collide=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
 const candidati=pl.filter(o=>o.f&&o.ft>0).map(o=>({...proietta(o.x,o.y-(o.k==='p'?8:4)),testo:o.f,ft:o.ft})).filter(o=>o.x>=0&&o.x<=320&&o.y>=32&&o.y<=240).sort((a,b)=>b.ft-a.ft);
 if(K.riposo>0)candidati.push({...p,testo:'ZZZ... riposo!'});
 c.save();c.beginPath();c.rect(0,32,320,208);c.clip();c.font='bold 8px monospace';c.textAlign='left';c.textBaseline='middle';c.direction='ltr';
 for(const o of candidati){if(usati.length>=2)break;const righe=[];let riga='';for(const parola of o.testo.split(/\s+/)){const prova=riga?riga+' '+parola:parola;if(riga&&c.measureText(prova).width>146){righe.push(riga);riga=parola;}else riga=prova;}if(riga)righe.push(riga);const w=Math.min(156,Math.ceil(Math.max(...righe.map(s=>c.measureText(s).width)))+10),h=8+righe.length*11;
  const posti=[[o.x-w/2,o.y-h-8],[o.x+10,o.y-h/2],[o.x-w-10,o.y-h/2],[o.x-w/2,o.y+9],[o.x-w/2,o.y-h-27],[o.x-w/2,o.y+28]];
  const r=posti.map(([x,y])=>({x:Math.max(3,Math.min(317-w,x)),y:Math.max(34,Math.min(237-h,y)),w,h})).find(r=>!collide(r,blocco)&&!usati.some(b=>collide(r,{x:b.x-3,y:b.y-3,w:b.w+6,h:b.h+6})));
  if(!r)continue;usati.push(r);
  const ax=Math.max(r.x+3,Math.min(r.x+w-3,o.x)),ay=o.y<r.y?r.y:o.y>r.y+h?r.y+h:r.y+h/2;
  c.strokeStyle='rgba(20,20,20,.75)';c.lineWidth=1;c.beginPath();c.moveTo(ax,ay);c.lineTo(o.x,o.y);c.stroke();
  c.fillStyle='rgba(255,255,255,.86)';c.fillRect(r.x,r.y,w,h);c.strokeRect(r.x,r.y,w,h);c.fillStyle='#111';c.save();c.beginPath();c.rect(r.x+3,r.y+2,w-6,h-4);c.clip();righe.forEach((s,i)=>c.fillText(s,r.x+5,r.y+9+i*11,w-10));c.restore();
 }
 c.restore();
}
function disegna(){
 const wide=["menu","istr","crediti","obiettivi","over","completo"].includes(st)||(st==="finale"&&tc>=12);if(contenitore.classList.contains("menu-wide")!==wide){contenitore.classList.toggle("menu-wide",wide);cv.width=wide?2048:1448;cv.height=wide?877:1086;adatta();}
 contenitore.classList.toggle("in-pausa",st==="pausa");const mostra=["gioco","pausa","arrivo","partenza"].includes(st);if(contenitore.classList.contains("in-partita")!==mostra){contenitore.classList.toggle("in-partita",mostra);adatta();}
 c.setTransform(cv.width/C.LARGHEZZA,0,0,cv.height/C.ALTEZZA,0,0);c.imageSmoothingEnabled=false;
 if(st==="clip"){c.fillStyle="#000";c.fillRect(0,0,320,240);}
 else if(st==="menu")U.menu(c,t,voci(),sel);
 else if(st==="obiettivi")U.obiettivi(c,t);
 else if(st==="istr")U.istruzioni(c,t);
 else if(st==="crediti"||st==="esci")U.info(c,st);
 else if(st==="completo")U.completo(c,niv,liv.def.n,K,niv<5?L.DEF[niv].n:null,tc);
 else if(st==="over")U.over(c,tc,K);
 else if(st==="finale"&&tc<12){c.drawImage(fin.fondo,0,0,320,240);P.disegna(c,fin);for(let i=0;i<60;i++){c.save();c.translate(45+(i%15)*16,120+Math.floor(i/15)*19+Math.sin(tc*9+i)*2);c.scale(.48,.48);D.persona(c,0,0,tc,true,{corpo:["#a0522d","#5a8f5a","#ff7a3c","#2865ac"][i%4],gambe:"#333",capelli:"#704522"});c.restore();}c.save();c.translate(160,194);c.scale(.65,.65);D.iddrha(c,0,0,tc,"dj");c.restore();D.T(c,"FESTA FINALE!",160,25,"#ffd800",12,"center");}else if(st==="finale")U.finale(c,tc,fin);
 else if(st==="arrivo"||st==="partenza"){
  c.drawImage(liv.fondo,0,0,320,240);P.disegna(c,liv);F.disegna(c,liv,t);PE.disegna(c,pl);
  // Durante il viaggio i cittadini festeggiano attorno alla fermata.
  const f=trans.fase, porta=f==="sale"||f==="scende"||f==="avvicina"||f==="fermo";
  if(liv.def.centro){c.save();c.translate(trans.x,trans.y);if(liv.def.route)c.rotate(trans.meta.angle);c.scale(.48,.48);D.filobusAlto(c,0,0,trans.dir??1,porta);c.restore();}else D.filobus(c,trans.x,trans.y,trans.dir??1,porta);
  const lerp=(a,b,u)=>a+(b-a)*Math.max(0,Math.min(1,u));
  if(st==="partenza"&&f!=="esci"){
   let x=G.g.x,y=G.g.y;
   if(f==="sale"){x=liv.def.route?lerp(trans.meta.doorX,trans.x,trans.timer/1.3):trans.stop;y=lerp(trans.meta.door,trans.y,trans.timer/1.3);}
   c.save();if(f==="sale"){c.beginPath();c.rect(0,0,320,240);c.clip();}if(liv.def.centro){c.translate(x,y);c.scale(.48,.48);D.iddrha(c,0,0,t,"cammina");}else D.iddrha(c,x,y,t,f==="sale"||f==="avvicina"?"cammina":"riposo");c.restore();
  }
  if(st==="arrivo"&&(f==="scende"||f==="sbarco"||f==="esci")){
   const y=liv.def.route?(f==="scende"?lerp(trans.y,trans.meta.door,trans.timer/1.3):G.g.y):(f==="scende"?lerp(trans.y,trans.meta.y,trans.timer/1.3):trans.meta.y);
   const x=liv.def.route?(f==="scende"?lerp(trans.x,trans.meta.doorX,trans.timer/1.3):G.g.x):(f==="scende"?lerp(132,trans.meta.x,trans.timer/1.3):trans.meta.x);
   c.save();c.beginPath();c.rect(0,0,320,240);c.clip();if(liv.def.centro){c.translate(x,y);c.scale(.48,.48);D.iddrha(c,0,0,t,(f==="scende"||f==="sbarco")?"cammina":"riposo");}else D.iddrha(c,x,y,t,(f==="scende"||f==="sbarco")?"cammina":"riposo");c.restore();
  }
  U.hud(c,niv,liv.def.n,liv.fatti,liv.spots.length,K);
  D.T(c,st==="arrivo"?(f==="scende"?"IDDRHA SCENDE DAL FILOBUS":f==="esci"?"BENVENUTA NEL NUOVO QUARTIERE":"IL FILOBUS STA ARRIVANDO"):(f==="sale"?"IDDRHA SALE A BORDO":f==="avvicina"?"IDDRHA VA ALLA FERMATA":"LIVELLO COMPLETATO!"),160,25,"#ffd800",8,"center");

 }
 else{
  const cam=camera();
  c.drawImage(liv.fondo,0,0,320,240);P.disegna(c,liv);F.disegna(c,liv,t);PE.disegna(c,pl,false);if(urto===0||Math.floor(urto*10)%2===0)G.disegna(c);P.effetti(c);
  c.restore();
  fumettiVisibili(cam);
  if(niv===1&&tf<30)D.T(c,liv.fatti===0?("Vai su un parcheggio e premi DIPINGI"):(Math.floor(tf/5)%2?"BIANCO (+consenso) | DJ SET":"Non correre: aspetta qualche secondo!"),160,26,"#ffd800",8,"center");
  U.hud(c,niv,liv.def.n,liv.fatti,liv.spots.length,K);
  if(st==="pausa")U.pausa(c,messaggioSalva);

 }
}
A.livello(0);A.musica(true);
IDDRHA.Ciclo.avvia(aggiorna,disegna);
})();
