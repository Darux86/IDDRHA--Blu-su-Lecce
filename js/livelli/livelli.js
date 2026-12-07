// Sei livelli: mappa urbana 20x15 caselle, sfondo statico e posizione dei parcheggi.
IDDRHA.Livelli=(function(){
const D=IDDRHA.Disegno,R=D.R,T=IDDRHA.Config.TILE;
const DEF=[
{n:"CENTRO STORICO",s:10,auto:3,pers:3,c:["#d8c79d","#4a4a55","#e9cf94","#c49a5a"]},
{n:"RUDIAE",s:8,auto:3,pers:3,c:["#c4cf9a","#4d4d58","#d9b08a","#a8705a"]},
{n:"SAN PIO",s:8,auto:4,pers:4,c:["#c9c2d6","#44444f","#b9c6d9","#8a8fb0"]},
{n:"SANTA ROSA",s:10,auto:4,pers:4,c:["#d6b9b0","#4a4a55","#e2b8a0","#b46a5a"]},
{n:"ZONA STADIO",s:10,auto:5,pers:5,c:["#9fc59a","#3f3f4a","#c9c9d6","#8a8a9a"]}];
function tipo(q,r){if(q===9||q===10)return 1;if(r===4||r===5||r===12||r===13)return 1;if(r<=1||r===8||r===9)return 2;return 0;}
const AC=["#d33","#3a8fd9","#e8a020","#2aa066","#ccc","#8a2be2"];
const ALBERI=[[8,104],[312,104],[8,184],[312,184],[136,104],[184,104],[136,184],[184,184]];
const AIU=[[2,7],[16,7],[5,10],[14,10],[6,2],[15,2]];
const INS=["BAR","PIZZA","TABACCHI","GELATI","FARMACIA","CAFFÈ","BANCA","OSTERIA"];
function albero(c,x,y){R(c,x-5,y+4,10,3,"rgba(0,0,0,.25)");R(c,x-6,y-5,12,10,"#1f5c24");R(c,x-5,y-6,10,10,"#2f7d32");R(c,x-3,y-5,4,3,"#78b65a");R(c,x+1,y-2,4,3,"#438c42");R(c,x-4,y+1,3,2,"#286a36");}
const MER={BAR:["#fff","#8a5a2a"],"CAFFÈ":["#f3ead8","#6b3a1a"],PIZZA:["#ffd23d","#e03030"],TABACCHI:["#e03030","#fff"],GELATI:["#ff9ac8","#fff"],FARMACIA:["#2fb34a","#fff"],BANCA:["#ffd800","#222"],OSTERIA:["#7a1f3a","#c8a070"]};
const TAV=["BAR","CAFFÈ","PIZZA","OSTERIA"];
function tavolo(c,x,y,omb){
 R(c,x-6,y+2,3,4,"#8a5a2a");R(c,x+4,y+2,3,4,"#8a5a2a");R(c,x-3,y,7,7,"#f3ead8");R(c,x-3,y,7,1,"#b9a98a");R(c,x-1,y+2,3,3,"#d33");
 if(omb){R(c,x-5,y-3,11,13,"#d33");R(c,x-7,y-1,15,9,"#d33");R(c,x-1,y-3,3,13,"#fff");R(c,x-7,y+3,15,1,"#fff");R(c,x,y+3,1,1,"#222");}
}
function fondo(d){
 const cv=document.createElement("canvas");cv.width=640;cv.height=480;const c=cv.getContext("2d");c.scale(2,2);
 for(let r=0;r<15;r++)for(let q=0;q<20;q++){const k=tipo(q,r),x=q*T,y=r*T;
  if(k===0){R(c,x,y,T,T,d.c[0]);R(c,x,y,T,1,"rgba(0,0,0,.14)");R(c,x,y,1,T,"rgba(0,0,0,.14)");for(let a=0;a<4;a++){R(c,x,y+a*4,T,1,"rgba(80,65,45,.12)");for(let b=0;b<4;b++)R(c,x+((b*4+a%2*2)%16),y+a*4,1,4,"rgba(80,65,45,.12)");}}
  else if(k===1){R(c,x,y,T,T,d.c[1]);for(let i=0;i<7;i++){const a=(q*13+r*7+i*11)%16,b=(q*5+r*13+i*7)%16;R(c,x+a,y+b,1,1,i%2?"rgba(255,255,255,.055)":"rgba(0,0,0,.09)");}if(tipo(q-1,r)!==1)R(c,x,y,2,T,"#b9b1a0");if(tipo(q+1,r)!==1)R(c,x+14,y,2,T,"#858177");if(tipo(q,r-1)!==1)R(c,x,y,T,2,"#c6bda8");if(tipo(q,r+1)!==1)R(c,x,y+14,T,2,"#817d73");}
  else{
   const pi=q<9?Math.floor(q/2):4+Math.floor((q-11)/2),ini=(q<9&&q%2===0)||(q>=11&&(q-11)%2===0);
   if(r%8===0){R(c,x,y,T,T,d.c[2+pi%2]);for(let j=2;j<16;j+=4)R(c,x,y+j,T,1,"rgba(90,60,35,.18)");R(c,x,y,T,1,"#8a8a90");R(c,x,y+T-2,T,2,"rgba(0,0,0,.35)");
    if((q*7+r)%3!==0){R(c,x+3,y+3,7,7,"#8b7967");R(c,x+4,y+4,5,5,"#504b4b");R(c,x+4,y+4,5,1,"#d9c8ac");}if((q+r)%2)R(c,x+10,y+9,3,3,"#b0b0b8");}
   else{R(c,x,y,T,T,d.c[2+pi%2]);R(c,x,y,T,1,"rgba(0,0,0,.3)");
    const m=MER[INS[pi%8]],aw=pi%2?["#d33","#fff"]:["#1f4fa8","#fff"];
    R(c,x,y+11,T,5,"#222");R(c,x+1,y+12,ini?9:14,4,"#8fc4ff");R(c,x+2,y+12,1,1,"#fff");
    for(let k=0;k<(ini?2:3);k++){R(c,x+2+k*4,y+13,3,3,m[0]);R(c,x+2+k*4,y+13,3,1,m[1]);}
    for(let k=0;k<4;k++){R(c,x+k*4,y+8,4,3,aw[k%2]);R(c,x+k*4+1,y+11,2,1,aw[k%2]);}
    if(ini){R(c,x+11,y+11,4,5,"#5a3a22");R(c,x+12,y+12,2,2,"#8fc4ff");R(c,x+14,y+13,1,1,"#ffd800");}}}}
 for(let pi=0;pi<8;pi++){const q0=pi<4?pi*2:11+(pi-4)*2,x0=q0*T,nome=INS[pi];
  [1,9].forEach(r=>{R(c,x0+1,r*T+1,30,7,pi%2?"#1f4fa8":"#a22");D.T(c,nome,x0+16,r*T+1,"#fff",7,"center");});
  if(TAV.indexOf(nome)>=0)[2,10].forEach(r=>{tavolo(c,x0+8,r*T+4,0);tavolo(c,x0+24,r*T+4,1);});}
 AIU.forEach(a=>{const x=a[0]*T,y=a[1]*T;R(c,x+1,y+1,14,14,"#2a6a2a");R(c,x+2,y+2,12,12,"#3a8a3a");[[4,4,"#f55"],[10,5,"#ff0"],[6,10,"#f9f"],[11,11,"#fff"]].forEach(q=>R(c,x+q[0],y+q[1],2,2,q[2]));});
 for(let x=0;x<320;x+=16)if(x<144||x>=176){R(c,x+2,79,10,2,"#cfcfcf");R(c,x+2,207,10,2,"#cfcfcf");}
 for(let y=0;y<240;y+=16)R(c,159,y+2,2,10,"#cfcfcf");
 [128,176].forEach(x=>[64,192].forEach(y=>{for(let i=0;i<8;i++)R(c,x+2,y+i*4,12,2,"#dcdcdc");}));
 ALBERI.forEach(p=>albero(c,p[0],p[1]));
 return cv;
}
const CAND=[];[3,6,11,14].forEach(r=>[1,4,7,12,15,18].forEach(q=>CAND.push([q*T,r*T])));
const centroImg=new Image();centroImg.src="assets/centro-mappa.png";
function centro(im=centroImg){
 const d=DEF[0],spots=[];
 for(const spine of [55,105,220,270])for(let j=0;j<5;j++)for(const side of [-1,1]){const x=spine+side*9.5,y=171+j*7;spots.push({x:x-9.5,y:y-3.5,w:19,h:7,angle:0,comb:side,lot:true,lane:146,prog:0,pw:0,auto:null,fatto:false});}
 // Piazza Sant’Oronzo: sei stalli obliqui e quattro accanto al mosaico, inclusi quelli con P.
 const piazza=(poly)=>{const xs=poly.map(p=>p[0]),ys=poly.map(p=>p[1]);const x=Math.min(...xs),y=Math.min(...ys);spots.push({x,y,w:Math.max(...xs)-x,h:Math.max(...ys)-y,poly,lot:true,prog:0,pw:0,auto:null,fatto:false});};
 for(let j=-1;j<5;j++){const a=221+j*11.7,b=a-4.1;piazza([[a,53],[a+11.7,53],[b+11.7,64],[b,64]]);}
 for(let j=-1;j<3;j++){const y=89.2+j*6.6;piazza([[275.5,y],[291,y],[291,y+6.6],[275.5,y+6.6]]);}
 const cv=document.createElement("canvas");cv.width=1448;cv.height=1086;const c=cv.getContext("2d");
 const paint=()=>c.drawImage(im,0,0,cv.width,cv.height);if(im.complete&&im.naturalWidth)paint();else im.addEventListener("load",paint,{once:true});
 const rects=[[0,35,320,53],[0,137,320,155],[0,214,320,223],[151,0,173,240],[0,52,320,137],[0,155,320,214]];
 const blocks=[[0,50,17,134],[22,52,119,128],[115,57,139,87],[122,91,145,134],[183,54,200,69],[201,69,212,78],[224,69,235,78],[250,69,260,78],[271,69,282,78],[291,54,305,69],[185,103,198,125],[196,117,214,133],[214,110,232,131],[275,112,298,132],[305,105,320,137],[0,156,16,207],[19,164,29,186],[131,164,143,188],[177,164,190,188],[299,164,314,188],[40,205,55,213],[72,205,88,213],[110,205,125,213],[198,205,213,213],[235,205,252,213],[282,205,296,213]];
 const inside=(x,y,r)=>x>=r[0]&&x<=r[2]&&y>=r[1]&&y<=r[3];
 const solid=(x,y)=>x<2||x>318||y<24||y>238||!rects.some(r=>inside(x,y,r))||blocks.some(r=>inside(x,y,r));
 const aiuole=[{x:240,y:98},{x:160,y:120},{x:77,y:160}].map(a=>({...a,f:false,tm:2+Math.random()*6}));
 return {n:1,def:{...d,s:spots.length,pers:5,centro:true,lanes:[146,218],solido:solid},spots,fatti:0,mira:null,fondo:cv,aiuole,solido:solid};
}
const immagini=[2,3,4,5].map(n=>{const i=new Image();i.src=`assets/quartiere-${n}.png`;return i;});
function crea(n){if(n===1)return centro();
 if(n===2){
 const im=immagini[0],cv=document.createElement("canvas"),spots=[];cv.width=1448;cv.height=1086;const c=cv.getContext("2d");
 const paint=()=>{c.imageSmoothingEnabled=false;c.drawImage(im,0,0,cv.width,cv.height);
 // Campioni della stessa carreggiata e del suo cordolo, alla risoluzione originale.
 const sx=cv.width/320,sy=cv.height/240;
 const tile=(x,y,w,h,dx,dy,dw,dh)=>c.drawImage(im,x*sx,y*sy,w*sx,h*sy,dx*sx,dy*sy,dw*sx,dh*sy);
 // La baia continua la corsia inferiore; nessuna linea di separazione all'ingresso.
 for(let y=166;y<191;y+=5)tile(10+((y-166)/5)*9,163,44,5,88,y,44,5);
 // Cordolo e pavimentazione ricavati dal margine della medesima strada.
 tile(10,168,44,3,88,191,44,3);
 tile(145,105,4,22,85,170,3,21);
 tile(169,105,4,22,132,170,3,21);
 };if(im.complete&&im.naturalWidth)paint();else im.addEventListener("load",paint,{once:true});
 const lanes=[84,160];
 for(const [y,lane] of [[87,84],[163,160]])for(const x of [10,34,58,82,192,216,240,264])spots.push({x,y,w:17,h:6,sp:false,corsiaY:y,lane,prog:0,pw:0,auto:spots.length%5===0?AC[spots.length%6]:null,fatto:false});
 for(const x of [93,104,115,126])spots.push({x:x-7,y:178-3.5,w:14,h:7,sp:true,angle:-Math.PI/4,lane:160,prog:0,pw:0,auto:x===104?AC[1]:null,fatto:false});
 // Rudiae: carreggiate e marciapiedi contigui, con ingombri separati.
 const rects=[[72,169,149,232],[88,165,132,191],[0,70,320,99],[0,145,320,174],[0,228,320,240],[150,57,170,240],[146,94,174,150],[146,169,174,235],[60,68,82,78],[201,69,286,78]];
 // Ingombri a terra di lampioni, fioriere e arredi; non bloccare la pavimentazione libera.
 const arredi=[[70,211,79,219],[125,196,132,203],[109,225,116,232],[125,225,138,230],[70,225,90,230],[140,221,147,227],[132,68,138,74],[183,68,188,74],[140,140,146,146],[178,140,184,146],[140,220,146,227],[178,220,184,227],[65,43,76,48],[63,66,80,70],[17,68,25,72],[125,68,130,72],[224,69,231,73],[284,69,291,73],[27,142,36,146],[82,142,91,146],[231,142,239,146],[303,142,310,146],[13,225,20,229],[103,225,110,229],[193,225,200,229],[305,225,313,229]];
 const dentro=(x,y,[a,b,c,d])=>x>=a&&x<=c&&y>=b&&y<=d;
 const solid=(x,y)=>x<2||x>318||y<24||y>238||!rects.some(r=>dentro(x,y,r))||arredi.some(r=>dentro(x,y,r));
 const aiuole=[{x:120,y:76},{x:182,y:150},{x:160,y:126}].map(a=>({...a,f:false,tm:2+Math.random()*6}));
 return {n:2,def:{...DEF[1],s:spots.length,pers:5,centro:true,lanes,solido:solid},spots,fatti:0,mira:null,fondo:cv,aiuole,solido:solid};
 }

 if(n===3){
 const im=immagini[1],cv=document.createElement("canvas"),spots=[];cv.width=1448;cv.height=1086;const c=cv.getContext("2d");const paint=()=>c.drawImage(im,0,0,cv.width,cv.height);if(im.complete&&im.naturalWidth)paint();else im.addEventListener("load",paint,{once:true});
 const route=(side,y)=>side===0? .55*y-4:324-.55*y;
 const inner=(side,y)=>route(side,y)+(side===0?13:-13);
 for(let side=0;side<2;side++)for(let j=0;j<8;j++){const y=78+j*18,x=inner(side,y),angle=Math.atan2(1,side===0?.55:-.55);spots.push({x:x-6,y:y-3,w:12,h:6,sp:false,angle,side,lane:side,prog:0,pw:0,auto:j===3?AC[side]:null,fatto:false});}
 const arredi=[[130,137,137,145],[187,137,201,146],[151,163,169,178],[97,128,109,144],[210,128,222,144],[121,169,135,184],[185,169,199,184],[113,148,120,164],[200,148,207,164],[155,188,165,222],[78,101,145,120],[175,101,242,120]];
 const solid=(x,y)=>{if(x<2||x>318||y<24||y>238)return true;const road=y>=48&&(Math.abs(x-route(0,y))<20||Math.abs(x-route(1,y))<20);const plaza=y>=119&&y<=224&&x>inner(0,y)+5&&x<inner(1,y)-5;const bottom=y>=222&&x>105&&x<215;return !(road||plaza||bottom)||arredi.some(([a,b,c,d])=>x>=a&&x<=c&&y>=b&&y<=d);};
 const aiuole=[{x:160,y:130},{x:145,y:154},{x:175,y:185}].map(a=>({...a,f:false,tm:2+Math.random()*6}));return {n,def:{...DEF[2],s:spots.length,pers:5,centro:true,lanes:[0,1],route,solido:solid},spots,fatti:0,mira:null,fondo:cv,aiuole,solido:solid};}
 if(n===4){
 const im=immagini[2],cv=document.createElement("canvas"),spots=[];cv.width=1448;cv.height=1086;const c=cv.getContext("2d");const paint=()=>c.drawImage(im,0,0,cv.width,cv.height);if(im.complete&&im.naturalWidth)paint();else im.addEventListener("load",paint,{once:true});
 const lanes=[124,161];
 const add=(x,y,w,h,lane,angle=0)=>spots.push({x:x-w/2,y:y-h/2,w,h,lane,angle,sp:angle!==0,prog:0,pw:0,auto:spots.length%5===0?AC[spots.length%6]:null,fatto:false});
 for(const x of [49,70,91,112,133,154,175,196,217,238,259])add(x,116.8,17,6,124);
 for(const x of [90,109,128,147,166,185,204,223,242])add(x,185,15,7,161,Math.PI/4);
 const rects=[[0,113,320,131],[0,153,320,173],[23,130,48,154],[272,130,297,154],[0,103,320,115],[80,172,262,193],[66,190,133,200],[14,173,66,190],[263,173,305,190],[51,130,269,153]];
 const arredi=[[57,134,262,148],[25,105,32,111],[47,103,56,110],[103,104,118,112],[121,103,128,111],[190,103,198,111],[202,104,217,112],[230,101,239,109],[288,103,296,111],[55,180,65,201],[266,178,281,200],[28,190,34,197],[285,188,292,195]];
 const inside=(x,y,[a,b,c,d])=>x>=a&&x<=c&&y>=b&&y<=d;
 const solid=(x,y)=>x<2||x>318||y<24||y>238||!rects.some(r=>inside(x,y,r))||arredi.some(r=>inside(x,y,r))||(y>173&&y<193&&(x<80-(y-173)*.7||x>262-(y-173)*.7));
 const aiuole=[{x:150,y:110},{x:40,y:165},{x:155,y:175}].map(a=>({...a,f:false,tm:2+Math.random()*6}));
 return {n,def:{...DEF[3],s:spots.length,pers:5,centro:true,lanes,solido:solid,santa:true},spots,fatti:0,mira:null,fondo:cv,aiuole,solido:solid};}
 const im=immagini[3],cv=document.createElement("canvas"),spots=[];cv.width=1448;cv.height=1086;const c=cv.getContext("2d");const paint=()=>c.drawImage(im,0,0,cv.width,cv.height);if(im.complete&&im.naturalWidth)paint();else im.addEventListener("load",paint,{once:true});
 const lanes=[94,220];
 for(const spine of [44,96,226,278])for(let j=0;j<6;j++)for(const side of [-1,1]){const x=spine+side*8.5,y=133+j*11;spots.push({x:x-8.5,y:y-5.5,w:17,h:11,angle:0,comb:side,sp:false,lot:true,lane:94,prog:0,pw:0,auto:null,fatto:false});}
 const rects=[[0,77,320,110],[0,205,320,234],[145,73,173,240],[3,119,125,202],[195,119,317,202],[0,108,140,126],[180,108,320,126],[0,195,145,207],[175,195,320,207],[125,110,145,205],[173,110,195,205]];
 const obstacles=[[0,108,115,117],[205,108,320,117],[123,119,136,145],[123,158,136,190],[182,119,195,145],[182,158,195,190],[0,127,7,190],[313,127,320,190]];
 const inside=(x,y,[a,b,c,d])=>x>=a&&x<=c&&y>=b&&y<=d;
 const solid=(x,y)=>x<2||x>318||!rects.some(r=>inside(x,y,r))||obstacles.some(r=>inside(x,y,r));
 const aiuole=[{x:160,y:130},{x:70,y:151},{x:252,y:192}].map(a=>({...a,f:false,tm:2+Math.random()*6}));
 return {n,def:{...DEF[4],s:spots.length,pers:5,centro:true,lanes,solido:solid},spots,fatti:0,mira:null,fondo:cv,aiuole,solido:solid};
}
return{crea,DEF};
})();
