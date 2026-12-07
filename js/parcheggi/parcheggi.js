// Pittura blu (SPAZIO) e bianca (ALT) dei parcheggi, anche a spina di pesce; particelle e testi.
IDDRHA.Parcheggi=(function(){
const D=IDDRHA.Disegno,R=D.R,A=IDDRHA.Audio;
let part=[],testi=[],snd=0;
function esplodi(x,y){for(let i=0;i<16;i++){const a=Math.random()*6.28,v=20+Math.random()*50;part.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-20,l:0.7,c:["#2f6bff","#fff","#ffd800"][i%3]});}}
function testo(x,y,s,c){testi.push({x,y,s,c:c||"#fff",l:1.4});}
function tick(dt){snd+=dt;if(snd>0.2){snd=0;A.suona("pennello");}}
function cerca(liv,g,f){let b=null,bd=1e9;liv.spots.forEach(s=>{if(s.fatto!==f)return;const dx=Math.abs(g.x-(s.x+s.w/2)),dy=Math.abs(g.y-(s.y+s.h/2));if(dx<=(liv.def.centro?11:26)&&dy<=(liv.def.centro?9:18)&&dx+dy<bd){bd=dx+dy;b=s;}});return b;}
function aggiorna(liv,g,dipinge,bianco,dt){
 liv.mira=null;g.dip=false;g.bia=false;let r=null,tg=null;
 if(bianco){const s=cerca(liv,g,true);if(s){tg=s;liv.mira=s;g.bia=true;s.pw+=dt;tick(dt);
  if(s.pw>=1){s.pw=0;s.fatto=false;s.prog=0;liv.fatti--;esplodi(s.x+16,s.y+8);testo(s.x+16,s.y-4,"+10%","#6cff6c");r={tipo:"bianco",s};}}}
 else if(dipinge){const s=cerca(liv,g,false);if(s){liv.mira=s;g.dip=true;s.prog+=dt/1.2;tick(dt);
  if(s.prog>=1){s.prog=1;s.fatto=true;liv.fatti++;esplodi(s.x+16,s.y+8);testo(s.x+16,s.y-4,"+1 BLU","#fff");r={tipo:"blu",s};}}}
 liv.spots.forEach(s=>{if(s!==tg)s.pw=Math.max(0,s.pw-dt*0.5);});
 part.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=90*dt;p.l-=dt;});part=part.filter(p=>p.l>0);
 testi.forEach(q=>{q.y-=14*dt;q.l-=dt;});testi=testi.filter(q=>q.l>0);
 return r;
}
function righe(c,s,col){
 R(c,s.x,s.y+s.h-2,s.w,2,col);
 if(!s.sp){R(c,s.x,s.y,2,s.h,col);R(c,s.x+s.w-2,s.y,2,s.h,col);R(c,s.x,s.y,s.w,2,col);}
 else for(const offset of [0,20])for(let j=0;j<s.h;j++){const x=s.x+offset+Math.floor(j/2);R(c,x,s.y+s.h-1-j,2,1,col);}
}
function disegna(c,liv){
 liv.spots.forEach(s=>{if(s.poly||s.angle!==undefined||liv.n===2)return;R(c,s.x,s.y,s.w,s.h,liv.def.centro?"#555360":"#353540");});
 liv.spots.forEach(s=>{
  if(s.poly){c.save();c.beginPath();s.poly.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.clip();if(s.fatto||s.prog>0){c.fillStyle="rgba(47,107,255,.55)";c.fillRect(s.x,s.y,s.w*(s.fatto?1:s.prog),s.h);}if(s.pw>0){c.fillStyle="rgba(255,255,255,.55)";c.fillRect(s.x,s.y,s.w*Math.min(1,s.pw),s.h);}c.restore();if(s.fatto||liv.mira===s){c.beginPath();s.poly.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.strokeStyle=s.fatto?"#2f6bff":"#ffd800";c.lineWidth=.8;c.stroke();}return;}
  if(s.angle!==undefined){c.save();c.translate(s.x+s.w/2,s.y+s.h/2);c.rotate(s.angle);if(s.fatto){c.fillStyle="rgba(47,107,255,.35)";c.fillRect(-s.w/2,-s.h/2,s.w,s.h);}if(!s.fatto&&s.prog>0){c.fillStyle="rgba(47,107,255,.6)";c.fillRect(-s.w/2,-s.h/2,s.w*s.prog,s.h);}if(s.pw>0){c.fillStyle="rgba(255,255,255,.55)";c.fillRect(-s.w/2,-s.h/2,s.w*Math.min(1,s.pw),s.h);}c.strokeStyle=s.fatto?"#2f6bff":liv.mira===s?"#ffd800":"#fff";c.lineWidth=.65;if(s.comb!==undefined){const edge=-s.comb*s.w/2;c.beginPath();c.moveTo(-edge,-s.h/2);c.lineTo(edge,-s.h/2);c.lineTo(edge,s.h/2);c.lineTo(-edge,s.h/2);c.stroke();}else c.strokeRect(-s.w/2,-s.h/2,s.w,s.h);c.restore();return;}
  if(s.fatto)R(c,s.x+2,s.y+2,s.sp?18:s.w-4,s.h-4,"rgba(47,107,255,.35)");
  else if(s.prog>0)R(c,s.x+2,s.y+2,Math.floor((s.w-4)*s.prog),s.h-4,"rgba(47,107,255,.6)");
  if(s.pw>0)R(c,s.x+2,s.y+2,Math.floor((s.w-4)*Math.min(1,s.pw)),s.h-4,"rgba(255,255,255,.55)");
  if(liv.def.centro){c.strokeStyle=s.fatto?"#2f6bff":liv.mira===s?"#ffd800":"#fff";c.lineWidth=.65;c.strokeRect(s.x+.3,s.y+.3,s.w-.6,s.h-.6);}else righe(c,s,s.fatto?"#2f6bff":(liv.mira===s?"#ffd800":"#fff"));
  if(s.auto){
   if(!s.fatto&&s.prog>0)R(c,s.x+4,s.y+1,Math.floor((s.w-8)*s.prog),2,"#2f6bff");
   if(s.pw>0)R(c,s.x+4,s.y+1,Math.floor((s.w-8)*Math.min(1,s.pw)),2,"#fff");}
  if(s.fatto)D.T(c,"€",s.x+s.w/2,s.y+(liv.def.centro?.5:4),"#ffd800",liv.def.centro?4:8,"center");else if(!s.sp&&!s.auto)D.T(c,"P",s.x+s.w/2,s.y+(liv.def.centro?.5:4),"#fff",liv.def.centro?4:8,"center");
 });
}
function effetti(c){part.forEach(p=>R(c,p.x,p.y,2,2,p.c));testi.forEach(q=>D.T(c,q.s,q.x,q.y,q.c,8,"center"));}
function pulisci(){part=[];testi=[];}
return{aggiorna,disegna,effetti,pulisci,testo,esplodi};
})();
