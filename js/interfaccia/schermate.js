// Menu, HUD in stile arcade/GTA, pause, vittoria, game over e finale.
IDDRHA.Schermate=(function(){
const D=IDDRHA.Disegno,T=D.T,R=D.R,MY=128;
const stelle=[];for(let i=0;i<40;i++)stelle.push([(i*53)%320,(i*37)%100]);
function cielo(c,t){
 R(c,0,0,320,240,"#101040");stelle.forEach((s,i)=>{if((Math.floor(t*2)+i)%5)R(c,s[0],s[1],1,1,"#fff");});R(c,270,20,14,14,"#fff3a0");
 R(c,60,120,200,80,"#e9cf94");R(c,90,100,140,20,"#d9b878");R(c,130,84,60,16,"#e9cf94");R(c,150,72,20,12,"#d9b878");
 for(let i=0;i<5;i++)R(c,72+i*38,134,14,22,"#2b3a55");R(c,148,160,24,40,"#5a3a22");
 R(c,0,200,320,40,"#3b3b40");for(let x=4;x<320;x+=40){R(c,x,214,28,3,"#2f6bff");R(c,x,226,28,3,"#2f6bff");}
}
function pannello(c,x,y,w,h,col){R(c,x-1,y-1,w+2,h+2,col);R(c,x,y,w,h,"#0b0b16");}
const immagini={};
for(const nome of ["menu","energia","consenso","vittoria",...Array.from({length:5},(_,i)=>"livello-"+(i+1))]){const img=new Image();img.src="assets/"+nome+".jpg";immagini[nome]=img;}
const imgObiettivi=new Image();imgObiettivi.src="assets/obiettivi.png";immagini.obiettivi=imgObiettivi;
for(const nome of ["crediti","istruzioni","bonus-acceso","bonus-spento","consenso-wide","energia-wide","vittoria-wide",...Array.from({length:5},(_,i)=>"livello-wide-"+(i+1))]){const img=new Image();img.src="assets/"+nome+".png";immagini[nome]=img;}
function sfondo(c,nome,y=0,h=240){const img=immagini[nome];if(!img||!img.complete||!img.naturalWidth)return false;c.save();c.imageSmoothingEnabled=true;c.drawImage(img,0,y,320,h);c.restore();return true;}
const righeMenu=[[149.6, 121.199, 208.0, 140.114], [149.6, 140.815, 202.8, 160.431], [150.8, 160.431, 202.8, 179.346], [154.0, 180.047, 200.4, 198.962], [158.0, 199.662, 196.8, 218.578], [153.2, 220.68, 203.2, 238.894]];
for(const nome of ["menu-anteprima-neutro","menu-neutro-acceso","menu-panoramico-crediti","menu-panoramico-istruzioni",...Array.from({length:6},(_,i)=>"menu-sel-"+i)]){const img=new Image();img.src="assets/"+nome+".png";immagini[nome]=img;}
function menu(c,t,v,sel){
 cielo(c,t);const unlocked=IDDRHA.Salvataggi.bonusSbloccato();sfondo(c,unlocked?"menu-neutro-acceso":"menu-anteprima-neutro");
 const r=righeMenu[sel],img=immagini["menu-sel-"+sel];if(r&&img&&img.complete&&img.naturalWidth&&(sel!==5||unlocked)){c.save();c.imageSmoothingEnabled=true;c.drawImage(img,r[0],r[1],r[2]-r[0],r[3]-r[1]);const y=(r[1]+r[3])/2;c.beginPath();c.moveTo(r[0]-6,y-6);c.lineTo(r[0]-1,y);c.lineTo(r[0]-6,y+6);c.closePath();c.fillStyle="#ffdc22";c.strokeStyle="#151526";c.lineWidth=1;c.fill();c.stroke();c.restore();}
}
function voceMenu(x,y,n){return righeMenu.findIndex((r,i)=>i<n&&x>=r[0]&&x<=r[2]&&y>=r[1]&&y<=r[3]);}
function info(c,tipo){if(tipo==="crediti"&&sfondo(c,"menu-panoramico-crediti"))return;cielo(c,0);velo(c);T(c,tipo==="crediti"?"CREDITI":"ARRIVEDERCI!",160,65,"#ffd800",18,"center");T(c,"IDDRHA – BLU SU LECCE",160,100,"#fff",12,"center");T(c,tipo==="crediti"?"Gioco satirico ambientato a Lecce":"Puoi chiudere questa scheda del browser.",160,125,"#fff",8,"center");T(c,"INVIO / TOCCA: torna al menu",160,185,"#ffd800",9,"center");}
function istruzioni(c,t){
 if(sfondo(c,"menu-panoramico-istruzioni"))return;
 cielo(c,t);R(c,0,0,320,240,"rgba(0,0,20,.8)");
 ["ISTRUZIONI","FRECCE / WASD: muovi IDDRHA","SPAZIO: dipingi di blu","ALT: ridipingi di bianco (+10% consenso)","SHIFT: DJ set (+20% consenso)","FUNGHI: +50% consenso, +10 energia","ESC: pausa","","Ogni striscia blu: -10% consenso","Le ricompense si ottengono solo con azioni positive","Consenso o energia a zero: game over","Riposo: +1 energia ogni 3 secondi","Telefono: joystick e tasti a schermo","Premi INVIO per tornare"].forEach((s,i)=>T(c,s,160,8+i*16,i===0?"#ffd800":"#fff",i===0?12:9,"center"));
}
function obiettivi(c,t){
 if(sfondo(c,"obiettivi"))return;
 cielo(c,t);sfondo(c,"menu");R(c,0,0,320,240,"rgba(3,10,35,.91)");
 c.strokeStyle="#d9a83e";c.lineWidth=2;c.strokeRect(4,4,312,232);
 T(c,"IDDRHA – BLU SU LECCE",160,9,"#8fcaff",9,"center");
 T(c,"OBIETTIVI DEL GIOCO",160,22,"#ffe052",16,"center");
 T(c,"Conquista tutti e 5 i quartieri!",160,43,"#fff",9,"center");
 const righe=[
 ["01","DIPINGI TUTTI I PARCHEGGI DI BLU","SPAZIO: -10% consenso","#5daaff"],
 ["02","RICONQUISTA I CITTADINI","ALT: +10% consenso","#e9edf7"],
 ["03","FAI BALLARE IL QUARTIERE","SHIFT: +20% consenso","#f98bff"],
 ["04","RACCOGLI I FUNGHI LUMINOSI","+50% consenso / +10 energia","#ffe052"],
 ["05","PROTEGGI LA TUA ENERGIA","Azioni: -3/sec | Auto: -15 | Riposo: +1/3s","#79e5a0"]];
 righe.forEach((a,i)=>{const y=58+i*25;R(c,12,y,296,23,"#11264a");R(c,12,y,3,23,a[3]);T(c,a[0],19,y+6,a[3],11);T(c,a[1],40,y+2,a[3],9);T(c,a[2],40,y+13,"#fff",8);});
 T(c,"Una barra a zero = GAME OVER",160,186,"#ff7777",9,"center");
 T(c,"Le barre restano tra i livelli. Prendi il filobus!",160,197,"#fff",7.5,"center");
 R(c,52,207,216,24,"#174a9d");c.strokeStyle="#ffe052";c.lineWidth=1.5;c.strokeRect(52,207,216,24);
 T(c,"INIZIA LA MISSIONE",160,210,"#ffe052",12,"center");T(c,"INVIO / SPAZIO / TOCCA",160,223,"#fff",7,"center");
}
function barra(c,x,y,w,v,col){R(c,x-1,y-1,w+2,9,"#65758b");R(c,x,y,w,7,"#202b3d");const f=Math.max(0,Math.min(w,Math.round(w*v/100)));R(c,x,y,f,7,col);R(c,x,y,f,1,"rgba(255,255,255,.55)");R(c,x,y+6,f,1,"rgba(0,0,0,.28)");}
function hud(c,n,nome,f,tot,K){
 R(c,0,0,320,22,"#152135");R(c,0,10,320,1,"#34465b");R(c,0,21,320,1,"#d7ad68");
 T(c,"LIV."+n+" "+nome,3,1,"#fff",8);T(c,"PARCHEGGI "+f+"/"+tot,317,1,"#6cff6c",8,"right");
 T(c,"CONSENSO",3,12,"#ffd800",8);barra(c,55,12,75,K.consenso,"#ffd800");T(c,Math.ceil(K.consenso)+"%",133,12,"#fff",8);
 T(c,"ENERGIA",166,12,"#4fc3ff",8);barra(c,210,12,78,K.energia,K.riposo>0?"#888":"#4fc3ff");T(c,String(Math.ceil(K.energia)),317,12,"#fff",8,"right");
}
function controlli(c,j,touch){
 if(!touch)return;c.globalAlpha=0.55;
 if(j.on){c.strokeStyle="#fff";c.lineWidth=2;c.beginPath();c.arc(j.ox,j.oy,24,0,6.28);c.stroke();c.fillStyle="#fff";c.beginPath();c.arc(Math.max(j.ox-24,Math.min(j.ox+24,j.x)),Math.max(j.oy-24,Math.min(j.oy+24,j.y)),9,0,6.28);c.fill();}
 [[275,205,24,"#2f6bff"],[236,216,14,"#999"],[300,168,14,"#a02ad8"],[302,38,14,"#222"]].forEach(b=>{c.fillStyle=b[3];c.beginPath();c.arc(b[0],b[1],b[2],0,6.28);c.fill();});
 c.globalAlpha=1;T(c,"DIPINGI",275,201,"#fff",8,"center");T(c,"BIA",236,212,"#fff",8,"center");T(c,"DJ",300,164,"#fff",8,"center");T(c,"II",302,34,"#fff",8,"center");
}
function velo(c){R(c,0,0,320,240,"rgba(0,0,30,.75)");}
function pausa(c,msg){velo(c);R(c,48,48,224,151,"#101d32");T(c,"PAUSA",160,57,"#ffd800",18,"center");["RIPRENDI PARTITA","SALVA PARTITA","SALVA ED ESCI"].forEach((v,i)=>{const y=83+i*31;R(c,65,y,190,25,"#233c60");c.strokeStyle="#ffd15a";c.lineWidth=1;c.strokeRect(65,y,190,25);T(c,v,160,y+8,"#fff",10,"center");});T(c,msg||"",160,181,"#ffd800",8,"center");}
function completo(c,n,nome,K,prox,t){
 if(!sfondo(c,"livello-wide-"+n)){cielo(c,t);T(c,"LIVELLO SUPERATO!",160,8,"#ffd800",18,"center");T(c,nome,160,32,"#fff",12,"center");}
 // Overlay only the interior of the original results panel, retaining its frame.
 const x=n===3?190:194, y=n===3?73:69, w=n===3?55:52, h=n===3?72:59;
 c.save();c.fillStyle="#071844";c.fillRect(x,y,w,h);
 [["ENERGIA",K.energia,"#32ed37"],["CONSENSO",K.consenso,"#f64ce8"]].forEach((a,i)=>{
 const yy=y+5+i*(h/2);const v=Math.max(0,Math.min(100,a[1]));
 c.font="bold 5.2px sans-serif";c.textBaseline="top";c.textAlign="left";c.fillStyle="#fff";c.fillText(a[0],x+3,yy);c.textAlign="right";c.fillText(Math.ceil(v)+"%",x+w-3,yy);
 c.fillStyle="#27375c";c.fillRect(x+3,yy+9,w-6,5);c.fillStyle=a[2];c.fillRect(x+3,yy+9,(w-6)*v/100,5);c.strokeStyle="#fff";c.lineWidth=.35;c.strokeRect(x+3,yy+9,w-6,5);
 });c.restore();
}
function ritorno(c){R(c,76,225,168,13,"#071844");c.strokeStyle="#ffd15a";c.lineWidth=1;c.strokeRect(76,225,168,13);T(c,"INVIO / TOCCA: TORNA AL MENU",160,228,"#fff",7,"center");}
function over(c,t,K){
 const causa=K.consenso<=0?"consenso":"energia";
 if(!sfondo(c,causa+"-wide")){cielo(c,t);T(c,"GAME OVER",160,30,"#ff5050",20,"center");T(c,causa.toUpperCase()+" ESAURITI",160,100,"#fff",12,"center");}ritorno(c);
}
function finale(c,t,fin){
 if(!sfondo(c,"vittoria-wide")){cielo(c,t);T(c,"HA PITTATO TUTTAH LECCEH!",160,30,"#ffd800",16,"center");R(c,84,198,146,29,"#153858");T(c,"GIOCA AL BONUS",157,208,"#ffd800",9,"center");}
}
return{menu,voceMenu,info,istruzioni,obiettivi,hud,controlli,pausa,completo,over,finale};
})();
