// Primitive di disegno e sprite pixel art (generati da codice, nessuna immagine esterna).
IDDRHA.Disegno=(function(){
function R(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),w,h);}
function T(c,s,x,y,col,sz,al){c.font="bold "+(sz||8)+"px monospace";c.textAlign=al||"left";c.textBaseline="top";if(col!=="#000"){c.lineJoin="round";c.lineWidth=3;c.strokeStyle="#000";c.strokeText(s,x,y);}c.fillStyle=col||"#fff";c.fillText(s,x,y);}
function persona(c,x,y,t,mov,o){
 const p=mov?Math.floor(t*8)%2:0;y-=(!mov&&Math.floor(t*2)%2)?1:0;
 R(c,x-4,y-1,8,2,"rgba(0,0,0,.25)");
 R(c,x-3,y-4+p,2,4-p,o.gambe);R(c,x+1,y-5+p+1-p*0,2,4-(1-p),o.gambe);
 R(c,x-5,y-10,10,6,"#34303b");R(c,x-4,y-10,8,6,o.corpo);R(c,x-3,y-9,1,4,"rgba(255,255,255,.25)");if(o.grembiule)R(c,x-3,y-8,6,4,"#fff");
 R(c,x-3,y-15,6,5,"#f2c19a");R(c,x-2,y-13,1,1,"#44333a");R(c,x+1,y-13,1,1,"#44333a");R(c,x-4,y-16,8,3,o.capelli);if(o.cappello)R(c,x-5,y-16,10,2,o.cappello);
}
function iddrha(c,x,y,t,st){
 const mov=st==="cammina",p=mov?Math.floor(t*8)%2:0;y-=(st==="riposo"&&Math.floor(t*2)%2)?1:0;
 R(c,x-4,y-1,8,2,"rgba(0,0,0,.25)");
 R(c,x-3,y-4+p,2,4-p,"#f2c19a");R(c,x+1,y-4+(1-p),2,4-(1-p),"#f2c19a");
 R(c,x-5,y-12,10,8,"#555b29");R(c,x-4,y-8,8,4,"#929b43");R(c,x-3,y-7,1,3,"#c1c878");R(c,x-4,y-12,8,4,"#a3a84f");
 R(c,x-4,y-12,2,1,"#1fa74a");R(c,x-2,y-11,2,1,"#fff");R(c,x,y-10,2,1,"#e03030");
 R(c,x-3,y-17,6,5,"#f2c19a");R(c,x-2,y-14,1,1,"#493342");R(c,x+1,y-14,1,1,"#493342");R(c,x-5,y-18,10,3,"#c89a42");R(c,x-5,y-16,2,6,"#c89a42");R(c,x+3,y-16,2,6,"#c89a42");
 R(c,x-4,y-18,8,1,"#f6df91");R(c,x-5,y-16,1,4,"#e5bf65");R(c,x+3,y-16,1,4,"#e5bf65");
 c.save();c.beginPath();c.moveTo(x-8,y-31);c.lineTo(x+8,y-31);c.lineTo(x,y-21);c.closePath();c.fillStyle="#ffdf24";c.fill();c.strokeStyle="#332707";c.lineWidth=2;c.stroke();c.restore();
 R(c,x-3,y-15,6,1,"#493342");R(c,x-3,y-14,1,1,"#493342");R(c,x+2,y-14,1,1,"#493342");
 if(st==="dj"){const b=Math.floor(t*10)%2;R(c,x-6,y-15-b,2,3,"#f2c19a");R(c,x+4,y-15-(1-b),2,3,"#f2c19a");R(c,x-5,y-18,10,1,"#222");R(c,x-5,y-17,2,3,"#222");R(c,x+3,y-17,2,3,"#222");return;}
 const pt=st==="dipinge"||st==="bianco",ry=pt?y-5+(Math.floor(t*10)%2?0:3):y-14;
 R(c,x+5,ry+3,1,Math.max(2,y-8-ry-3),"#777");R(c,x+4,ry,4,3,st==="bianco"?"#fff":"#2f6bff");
}
function auto(c,x,y,col,d){
 R(c,x-12,y-5,25,12,"rgba(0,0,0,.28)");R(c,x-12,y-6,24,12,"#292b35");R(c,x-11,y-5,22,10,col);R(c,x-9,y-5,18,1,"rgba(255,255,255,.5)");R(c,x-9,y+4,18,1,"rgba(0,0,0,.3)");R(c,x+(d>0?3:-7),y-4,4,8,"#9fd8ff");R(c,x-4,y-3,6,6,"rgba(0,0,0,.18)");
 [[-9,-6],[5,-6],[-9,4],[5,4]].forEach(w=>R(c,x+w[0],y+w[1],4,2,"#111"));
 R(c,x+(d>0?10:-11),y-4,1,2,"#fff3a0");R(c,x+(d>0?10:-11),y+2,1,2,"#fff3a0");
}
function fumetto(c,s,x,y){
 c.font="bold 8px monospace";const w=Math.ceil(c.measureText(s).width)+6,h=12;
 const bx=Math.max(2,Math.min(318-w,Math.round(x-w/2)));let by=Math.round(y-h-3);if(by<24)by=24;
 R(c,bx-1,by-1,w+2,h+2,"#000");R(c,bx,by,w,h,"#fff");R(c,x-1,by+h,3,3,"#000");R(c,x,by+h,1,2,"#fff");T(c,s,bx+3,by+2,"#000",8);
}
function filobus(c,x,y,d,porta=false){
 R(c,x-23,y-5,47,14,"rgba(0,0,0,.32)");R(c,x-23,y-7,46,14,"#243e39");R(c,x-22,y-6,44,12,"#2aa066");R(c,x-22,y-6,44,2,"#e8f4ec");R(c,x-22,y+3,44,3,"#1b6e47");
 for(let i=0;i<6;i++){R(c,x-20+i*7,y-4,7,7,"#244752");R(c,x-19+i*7,y-3,5,5,"#9fd8ff");R(c,x-19+i*7,y-3,5,1,"#e0f6ff");}R(c,x-19,y+3,38,1,"#dcebd9");R(c,x+(d>0?21:-22),y-4,1,2,"#fff3ad");R(c,x+(d>0?21:-22),y+2,1,2,"#fff3ad");
 R(c,x+(d>0?18:-22),y-4,4,8,"#9fd8ff");
 [[-17,-8],[12,-8],[-17,6],[12,6]].forEach(w=>R(c,x+w[0],y+w[1],6,2,"#111"));
 if(porta){R(c,x-5,y-3,10,9,"#182b29");R(c,x-5,y+5,10,2,"#e8f4ec");}
 R(c,x-10,y-10,1,5,"#222");R(c,x-6,y-10,1,5,"#222");
}
// Vista zenitale: asse longitudinale orizzontale, ruotato dal percorso.
function filobusAlto(c,x,y,d,porta=false){
 c.save();c.translate(x,y);if(d<0)c.rotate(Math.PI);
 R(c,-23,-7,47,16,"rgba(0,0,0,.28)");
 R(c,-22,-7,44,14,"#243e39");R(c,-21,-6,42,12,"#2aa066");
 R(c,-18,-5,35,10,"#e8f4ec");R(c,-17,-4,33,8,"#c9dcd5");
 R(c,17,-5,4,10,"#386779");R(c,18,-4,2,8,"#9fd8ff");
 R(c,-21,-4,3,8,"#386779");
 R(c,-8,-3,9,6,"#829b96");R(c,-7,-2,7,4,"#b7cbc4");
 for(let k=0;k<4;k++)R(c,-6+k*2,-2,1,4,"#667f79");
 R(c,-16,-2,5,4,"#a0b6ad");
 R(c,-15,-2,16,1,"#41484b");R(c,-15,2,16,1,"#41484b");
 R(c,-16,-2,2,1,"#25242b");R(c,-16,2,2,1,"#25242b");
 R(c,20,-5,2,2,"#fff3ad");R(c,20,3,2,2,"#fff3ad");
 R(c,-22,-5,1,2,"#dc4545");R(c,-22,3,1,2,"#dc4545");
 if(porta){R(c,-3,5,9,2,"#182b29");R(c,-3,7,9,1,"#dcebd9");}
 c.restore();
}
return{R,T,persona,iddrha,auto,fumetto,filobus,filobusAlto};
})();
