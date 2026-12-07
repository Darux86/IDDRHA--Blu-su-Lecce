// Movimento e disegno di IDDRHA (cammina, dipinge blu, dipinge bianco, DJ set).
IDDRHA.Giocatore=(function(){
const D=IDDRHA.Disegno,g={x:136,y:120,t:0,mov:false,dip:false,bia:false,dj:false,rip:false};
function libero(liv,x,y,pl){return !(liv.solido(x-(liv.def.centro?2:4),y)||liv.solido(x+(liv.def.centro?2:4),y)||liv.solido(x-(liv.def.centro?2:4),y-(liv.def.centro?2:4))||liv.solido(x+(liv.def.centro?2:4),y-(liv.def.centro?2:4)))&&(!pl||!IDDRHA.Personaggi.ostacolo(pl,x,y)||IDDRHA.Personaggi.investimento(pl,g.x,g.y)&&!IDDRHA.Personaggi.ostacolo(pl.filter(o=>o.st==="park"),x,y));}
// Recupera una posizione valida se un ostacolo dinamico o un bordo ha inglobato il giocatore.
function liberaPosizione(liv,pl,dx,dy){
 if(libero(liv,g.x,g.y,pl))return true;
 const ox=g.x,oy=g.y;let best=null;
 for(let r=1;r<=24;r++){
  for(let i=0;i<32;i++){
   const a=i*Math.PI/16,x=ox+Math.cos(a)*r,y=oy+Math.sin(a)*r;
   if(!libero(liv,x,y,pl))continue;
   const spazio=[[1,0],[-1,0],[0,1],[0,-1]].filter(([u,v])=>libero(liv,x+u*2,y+v*2,pl)).length;
   if(!spazio)continue;
   const score=r-.25*(Math.cos(a)*dx+Math.sin(a)*dy)-.1*spazio;
   if(!best||score<best.score)best={x,y,score};
  }
  if(best){g.x=best.x;g.y=best.y;return true;}
 }
 return false;
}
// Punto di sbarco con spazio libero per muoversi in tutte le direzioni.
function sbarco(liv,pl,x=132,y=120){
 const sicuro=(a,b)=>[[0,0],[-8,0],[8,0],[0,-8],[0,8]].every(([dx,dy])=>libero(liv,a+dx,b+dy,pl)&&!IDDRHA.Personaggi.ostacolo(pl,a+dx,b+dy));
 const candidati=[];if(liv.def.lanes){for(let b=liv.def.lanes[0]-3;b<=liv.def.lanes[0]+4;b++)for(let a=140;a<=165;a++)candidati.push({x:a,y:b});}for(let b=112;b<=124;b+=2)for(let a=116;a<=140;a+=2)candidati.push({x:a,y:b});
 candidati.sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y));
 for(let b=32;b<232;b+=2)for(let a=12;a<308;a+=2)candidati.push({x:a,y:b});
 return candidati.find(p=>sicuro(p.x,p.y))||null;
}
// Ricerca del percorso sulla stessa geometria usata dal movimento manuale.
function percorsoFilobus(liv,pl){
 const W=320,H=240, valid=(x,y)=>libero(liv,x,y,null)&&!IDDRHA.Personaggi.ostacolo(pl,x,y);
 const sx=Math.round(g.x),sy=Math.round(g.y),start=sy*W+sx;
 const prev=new Int32Array(W*H).fill(-2),dist=new Int32Array(W*H),q=[start];prev[start]=-1;
 for(let i=0;i<q.length;i++){const k=q[i],x=k%W,y=Math.floor(k/W);for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const a=x+dx,b=y+dy,j=b*W+a;if(a<0||a>=W||b<0||b>=H||prev[j]!==-2||!valid(a,b))continue;prev[j]=k;dist[j]=dist[k]+1;q.push(j);}}
 let best=null;
 if(liv.def.route){
  for(let side=0;side<2;side++)for(let y=78;y<=205;y++){
   const x=liv.def.route(side,y),a=Math.atan2(1,side===0?.55:-.55),sign=side===0?1:-1;
   const dx=Math.sin(a)*sign,dy=-Math.cos(a)*sign;
   const px=Math.round(x+dx*6),py=Math.round(y+dy*6),k=py*W+px;
   if(prev[k]===-2)continue;
   let clear=true;for(let u=-12;u<=12&&clear;u+=2)for(let v=-4;v<=4;v+=2){const xx=x+Math.cos(a)*u+dx*v,yy=y+Math.sin(a)*u+dy*v;if(liv.solido(xx,yy)||IDDRHA.Personaggi.ostacolo(pl,xx,yy)){clear=false;break;}}
   if(clear&&(!best||dist[k]<best.score))best={x,y,side,angle:a,doorX:px,door:py,k,score:dist[k]};
  }
  if(!best)return null;const path=[];for(let k=best.k;k!==-1;k=prev[k])path.push({x:k%W,y:Math.floor(k/W)});best.path=path.reverse();return best;
 }

 for(const lane of liv.def.lanes||[80])for(let x=15;x<=305;x++){const y=lane+(liv.def.centro?7:12),k=y*W+x;if(prev[k]===-2)continue;
 const half=liv.def.centro?12:24;let clear=true;
 for(let a=x-half;a<=x+half&&clear;a+=2)for(let b=lane-3;b<=lane+3;b+=2)if(liv.solido(a,b)||IDDRHA.Personaggi.ostacolo(pl,a,b)){clear=false;break;}
 for(let b=lane;b<=y&&clear;b++)if(!valid(x,b))clear=false;
 if(!clear)continue;const score=dist[k]+Math.abs(lane-g.y)*.25;if(!best||score<best.score)best={x,y:lane,door:y,k,score};}
 if(!best)return null;const path=[];for(let k=best.k;k!==-1;k=prev[k])path.push({x:k%W,y:Math.floor(k/W)});path.reverse();best.path=path;return best;
}
function camminaPercorso(dt,liv,pl,path){let budget=70*dt;g.mov=false;while(path.length&&budget>0){const p=path[0],dx=p.x-g.x,dy=p.y-g.y,d=Math.hypot(dx,dy);if(d<.001){path.shift();continue;}const step=Math.min(d,budget),x=g.x+dx/d*step,y=g.y+dy/d*step;if(!libero(liv,x,y,null)||IDDRHA.Personaggi.ostacolo(pl,x,y))return false;g.x=x;g.y=y;g.mov=true;g.t+=dt;budget-=step;if(step===d)path.shift();}return true;}
return{g,sbarco,percorsoFilobus,camminaPercorso,
 reset(){g.x=136;g.y=120;g.mov=g.dip=g.bia=g.dj=g.rip=false;},
 aggiorna(dt,liv,d,blocca,dj,pl){
  g.piccolo=!!liv.def.centro;g.t+=dt;g.mov=false;g.rip=blocca;g.dj=!!dj;if(blocca||dj)return;
  const m=Math.hypot(d.x,d.y);
  if(m>0.1){
   if(!liberaPosizione(liv,pl,d.x/m,d.y/m))return;
   const k=70*dt/Math.max(1,m),steps=Math.max(1,Math.ceil(Math.hypot(d.x*k,d.y*k)/.5)),dx=d.x*k/steps,dy=d.y*k/steps;
   for(let i=0;i<steps;i++){
    if(dx&&libero(liv,g.x+dx,g.y,pl)){g.x+=dx;g.mov=true;}
    if(dy&&libero(liv,g.x,g.y+dy,pl)){g.y+=dy;g.mov=true;}
   }
  }
 },
 disegna(c){
  if(g.dj){c.globalAlpha=0.2;c.fillStyle=["#ff3df2","#3df2ff","#ffe23d"][Math.floor(g.t*6)%3];c.beginPath();c.arc(g.x,g.y-6,75,0,6.28);c.fill();c.globalAlpha=1;}
  if(g.piccolo){c.save();c.translate(g.x,g.y);c.scale(.48,.48);}D.iddrha(c,g.piccolo?0:g.x,g.piccolo?0:g.y,g.t,g.dj?"dj":g.bia?"bianco":g.dip?"dipinge":(g.mov?"cammina":"riposo"));
  if(g.piccolo)c.restore();
  if(g.dj){D.R(c,g.x-11,g.y,22,6,"#222");for(let i=0;i<3;i++)D.R(c,g.x-8+i*7,g.y+1,4,2,["#f0f","#0ff","#ff0"][(i+Math.floor(g.t*6))%3]);}
 }};
})();
