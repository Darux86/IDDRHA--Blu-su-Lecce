// Commercianti, cittadini, turisti (a piedi) e automobilisti, con fumetti di protesta.
IDDRHA.Personaggi=(function(){
const D=IDDRHA.Disegno,A=IDDRHA.Audio;
const FR={commerciante:["Così i clienti scappano!","Chiudo bottega!","Niente più clienti!"],
 automobilista:["Ancora parcheggi a pagamento?!","Dove parcheggio ora?!","Che vergogna! BIP BIP!"],
 cittadino:["Non se ne può più!","Mi hanno rubato il posto!","Ma che Lecce è questa?!"],
 turista:["Anche qui si paga?!","Wow, parcheggio blu!","Si paga pure per sostare?!"]};
const COL={commerciante:{corpo:"#a0522d",gambe:"#3a3a5a",capelli:"#4a2c10",grembiule:1},
 cittadino:{corpo:"#5a8f5a",gambe:"#3a3a5a",capelli:"#333"},
 turista:{corpo:"#ff7a3c",gambe:"#2a6ab0",capelli:"#c07a30",cappello:"#f2e3a0"}};
const YS=[40,104,120,168,184,232],CORSIE=[72,88,200,216],AC=["#d33","#3a8fd9","#e8a020","#2aa066","#ccc","#8a2be2"];
const rnd=(a,b)=>a+Math.random()*(b-a),sc=a=>a[Math.floor(Math.random()*a.length)];
function crea(d,spots=[]){
 const l=[];
 l.santa=d.santa;l.route=d.route;l.lanes=d.lanes||[38,151];l.spots=spots;l.centro=d.centro;l.solido=d.solido;
 for(let i=0;i<d.pers;i++)["commerciante","cittadino","turista"].forEach(tp=>{
  const x=rnd(16,300);l.push({k:"p",tp,x,y:d.centro?sc(d.lanes?d.lanes.map(y=>y-8):[30,132,157,210]):tp==="commerciante"?38:sc(YS),hx:x,tx:x,v:rnd(14,24),pa:rnd(0,2),mov:false,f:null,ft:0,t:rnd(0,9),cd:rnd(3,8)});});
 for(let i=0;i<d.auto;i++){const y=d.centro?l.lanes[i%2]:CORSIE[i%4];l.push({k:"a",x:rnd(0,320),y,dir:(i%4)%2?-1:1,v:rnd(40,70),col:sc(AC),f:null,ft:0,cd:rnd(4,9)});}
 spots.forEach(s=>{if(s.auto){const col=s.auto;s.auto=null;const o={k:"a",x:s.x+s.w/2,y:s.y+s.h/2,dir:1,v:48,col,f:null,ft:0,cd:5,st:"park",spot:s,wait:rnd(8,20)};o.lane=corsia(s);o.dir=o.lane===88||o.lane===216||o.lane===151?-1:1;s.auto=o;l.push(o);}});
 l.push({k:"b",att:false,tm:rnd(6,12),x:0,y:0,dir:1,v:55});
 if(l.route){l.filter(o=>o.k==="p").forEach((o,i)=>{o.y=125+i%5*12;o.x=145+i%3*12;o.tx=o.x;});l.filter(o=>o.k==="a"&&!o.spot).forEach((o,i)=>{o.side=i%2;o.y=60+i*30;o.x=l.route(o.side,o.y);});} if(l.santa)l.filter(o=>o.k==="p").forEach((o,i)=>{o.y= i%2?110:169;for(let j=0;j<320&&l.solido(o.x,o.y);j++)o.x=12+(o.x+7)%296;o.tx=o.x;o.hx=o.x;}); if(d.centro)l.forEach(o=>o.piccolo=true);return l;
}
function corsia(s){if(s.lane!==undefined)return s.lane;return ({48:72,96:88,176:200,224:216})[s.corsiaY??s.y];}
function libera(o,protesta=false){if(!o.spot)return;const s=o.spot;if(s.auto===o)s.auto=null;if(s.riserva===o)s.riserva=null;o.st="exit";o.wait=0;if(protesta){o.f="Non pago! Me ne vado!";o.ft=2.5;A.suona("clacson");}}
function blu(l,s){const o=s.auto||s.riserva;if(o)libera(o,!!s.auto);}
function guida(o,l,dt){
 const s=o.spot;
 if(l.route){if(o.st==="park"){if(s.fatto|| (o.wait-=dt)<=0)libera(o,s.fatto);return;}if(o.st==="exit"){o.side=s.side;const target=l.route(o.side,o.y);o.x+=Math.sign(target-o.x)*Math.min(Math.abs(target-o.x),20*dt);if(Math.abs(target-o.x)<.01){o.st="drive";o.spot=null;}return;}if(o.st==="enter"){const target=s.x+s.w/2;o.x+=Math.sign(target-o.x)*Math.min(Math.abs(target-o.x),20*dt);if(Math.abs(target-o.x)<.01){o.st="park";s.auto=o;s.riserva=null;o.wait=15;}return;}o.y+=o.dir*o.v*dt;if(o.y>238)o.y=48;if(o.y<48)o.y=238;o.x=l.route(o.side,o.y);const t=l.spots.find(s=>s.side===o.side&&!s.fatto&&!s.auto&&!s.riserva&&Math.abs(s.y+s.h/2-o.y)<2);if(t){o.y=t.y+t.h/2;o.spot=t;t.riserva=o;o.st="enter";}return;}
 if(o.st==="park"){if(s.fatto)libera(o,true);else if((o.wait-=dt)<=0)libera(o);return;}
 if(o.st==="enter"||o.st==="exit"){
  if(o.st==="enter"&&s.fatto)libera(o);
  const target=o.st==="enter"?s.y+s.h/2:o.lane,dy=target-o.y;
  o.y+=Math.sign(dy)*Math.min(Math.abs(dy),28*dt);
  if(Math.abs(target-o.y)<0.01){if(o.st==="enter"){s.riserva=null;s.auto=o;o.st="park";o.wait=rnd(8,20);}else{o.st="drive";o.spot=null;o.wait=4;}}
  return;
 }
 o.wait=(o.wait||0)-dt;
 const nx=o.x+o.dir*o.v*dt;
 if(o.wait<=0){const target=l.spots.find(s=>!s.lot&&!s.fatto&&!s.auto&&!s.riserva&&corsia(s)===o.y&&(s.x+s.w/2-o.x)*o.dir>=0&&(s.x+s.w/2-nx)*o.dir<=0);if(target){o.x=target.x+target.w/2;o.spot=target;o.lane=o.y;target.riserva=o;o.st="enter";return;}}
 o.x=nx;if(o.x>340)o.x=-20;if(o.x<-20)o.x=340;
}
function dire(o){o.f=sc(FR[o.tp||"automobilista"]);o.ft=2.4;}
const reg=y=>y<130?0:1;
// Percorso condiviso verso la pista: ricerca su griglia, evitando muri e auto.
function pista(l,dj){
 const W=320,H=240, R=dj.r||75, ok=(x,y)=>x>=4&&x<316&&y>=22&&y<238&&(!l.solido||!l.solido(x,y))&&!ostacolo(l,x,y);
 const people=l.filter(o=>o.k==="p"&&Math.hypot(o.x-dj.x,o.y-dj.y)<=R);
 const used=[];
 for(const o of people){
  if(o.djMeta&&ok(o.djMeta.x,o.djMeta.y)){used.push(o.djMeta);continue;}
  const sx=Math.round(o.x),sy=Math.round(o.y),start=sy*W+sx,prev=new Int32Array(W*H).fill(-2),q=[start];prev[start]=-1;
  let best=-1,score=Infinity;
  for(let i=0;i<q.length;i++){const k=q[i],x=k%W,y=Math.floor(k/W),d=Math.hypot(x-dj.x,y-dj.y);
   if(ok(x,y)&&d>=15&&d<=35&&used.every(p=>Math.hypot(x-p.x,y-p.y)>=9)){const v=Math.abs(d-22)+i/5000;if(v<score){score=v;best=k;}}
   for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const a=x+dx,b=y+dy,j=b*W+a;if(a<4||a>=316||b<22||b>=238||prev[j]!==-2||Math.hypot(a-dj.x,b-dj.y)>R+12||!ok(a,b))continue;prev[j]=k;q.push(j);}
  }
  if(best<0)continue;const path=[];for(let k=best;k!==-1;k=prev[k])path.push({x:k%W,y:Math.floor(k/W)});o.djPath=path.reverse();o.djMeta={x:best%W,y:Math.floor(best/W)};used.push(o.djMeta);
 }
}
function aggiorna(l,dt,rab,dj){
 l.festa=!!(dj&&dj.r>1e8);
 if(dj&&!l.festa){l.djTimer=(l.djTimer||0)-dt;if(l.djTimer<=0){pista(l,dj);l.djTimer=.75;}}else l.djTimer=0;
 l.forEach(o=>{
  if(o.k==="b"){if(l.route)return;
   if(!o.att){o.tm-=dt;if(o.tm<=0){o.att=true;o.dir=Math.random()<0.5?1:-1;const q=Math.random()<0.5?0:1;o.y=l.centro?l.lanes[q]:o.dir>0?[72,200][q]:[88,216][q];o.x=o.dir>0?-50:370;A.suona("filobus");}}
   else{o.x+=o.dir*o.v*dt;if(o.x<-60||o.x>380){o.att=false;o.tm=14+Math.random()*12;}}
   return;}
  if(o.f){o.ft-=dt;if(o.ft<=0)o.f=null;}
  o.cd=Math.max(0,o.cd-dt);
  if(o.k==="a"){guida(o,l,dt);return;}
  o.t+=dt;
  if(dj&&(o.djMeta||Math.hypot(o.x-dj.x,o.y-dj.y)<=(dj.r||75))){
   o.ap=null;o.cl=false;o.mov=false;
   if(o.djPath&&o.djPath.length){let budget=45*dt;o.ballo=false;while(budget>0&&o.djPath.length){const p=o.djPath[0],dx=p.x-o.x,dy=p.y-o.y,d=Math.hypot(dx,dy);if(d<.001){o.djPath.shift();continue;}const step=Math.min(d,budget),x=o.x+dx/d*step,y=o.y+dy/d*step;if((l.solido&&l.solido(x,y))||ostacolo(l,x,y)){o.djMeta=null;o.djPath=null;break;}o.x=x;o.y=y;o.mov=true;budget-=step;if(step===d)o.djPath.shift();}return;}
   if(o.djMeta||l.festa){if(!o.ballo){o.f=sc(["Che musica!","Si balla!","Alza il volume!"]);o.ft=2;}o.ballo=true;}return;
  }
  if(o.djMeta||o.ballo){o.tx=o.x;o.hx=o.x;o.pa=.5;}o.djMeta=null;o.djPath=null;o.ballo=false;
  if(o.ap){const dx=o.ap.x-o.x,dy=o.ap.y-o.y,m=Math.hypot(dx,dy);
   if(m>3){o.mov=true;o.cl=false;const nx=o.x+dx/m*45*dt,ny=o.y+dy/m*45*dt;if(l.solido&&l.solido(nx,ny)){o.ap=null;o.mov=false;}else{o.x=nx;o.y=ny;}}
   else{o.mov=false;o.cl=true;o.ap.t-=dt;if(!o.f){o.f=sc(["BRAVA IDDRHA!","Bravissima!","Un fungo!"]);o.ft=1.5;}
    if(o.ap.t<=0){o.ap=null;o.cl=false;o.hx=o.x;o.tx=o.x;o.pa=1;}}
   return;}
  if(o.pa>0){o.pa-=dt;o.mov=false;return;}
  const dx=o.tx-o.x;
  if(Math.abs(dx)<2){o.mov=false;o.pa=rnd(1,3);o.tx=o.tp==="commerciante"?Math.max(12,Math.min(308,o.hx+rnd(-40,40))):rnd(12,308);}
  else{o.mov=true;const nx=o.x+Math.sign(dx)*o.v*dt;if(l.solido&&l.solido(nx,o.y)){o.tx=o.x;o.pa=1;}else o.x=nx;}
 });
}
function applaudi(l,x,y){
 l.filter(o=>o.k==="p"&&!o.ballo&&reg(o.y)===reg(y)&&Math.hypot(o.x-x,o.y-y)<48)
  .sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y)).slice(0,3)
  .forEach((o,i)=>{o.ap={x:Math.max(12,Math.min(308,x+(i%2?1:-1)*(14+i*8))),y,t:4};o.f=null;});
}
function reagisci(l,x,y,positivo=false,spot=null){
 const vicini=l.filter(o=>(o.k==="p"||(!positivo&&o.k==="a"&&o!==spot?.auto&&o!==spot?.riserva))&&Math.hypot(o.x-x,o.y-y)<=48&&!o.ballo&&!o.ap)
 .sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y)).slice(0,3);
 let p=false,a=false;
 vicini.forEach(o=>{if(positivo){o.f=sc(["Finalmente!","Brava IDDRHA!","Grazie!"]);o.ft=2.4;}else dire(o);if(o.k==="p"){o.pa=Math.max(o.pa,1);p=true;}else a=true;});
 if(a)A.suona("clacson");if(p&&!positivo)A.suona("protesta");
}
function angolo(o){if(o.side!==undefined||o.spot?.side!==undefined)return Math.atan2(1,(o.side??o.spot.side)===0?.55:-.55);if(!o.spot||!o.spot.sp)return 0;const cy=o.spot.y+o.spot.h/2,span=Math.abs(cy-o.lane);return (o.spot.angle??-Math.atan2(16,8))*(o.st==="park"?1:Math.max(0,Math.min(1,1-Math.abs(o.y-cy)/(span||1))));}
function contatto(o,x,y){const a=angolo(o),dx=x-o.x,dy=y-3-o.y,u=dx*Math.cos(a)+dy*Math.sin(a),v=-dx*Math.sin(a)+dy*Math.cos(a);return Math.abs(u)<(o.piccolo?6.5:16)&&Math.abs(v)<(o.piccolo?3.5:10);}
function ostacolo(l,x,y){return l.some(o=>o.k==="a"&&contatto(o,x,y));}
function investimento(l,x,y){return l.find(o=>o.k==="a"&&o.st!=="park"&&contatto(o,x,y));}
function disegna(c,l,dialoghi=true){
 if(!l.route)(l.centro?l.lanes:[72,88,200,216]).forEach(y=>D.R(c,0,y-(l.centro?5:11),320,1,"rgba(30,30,30,.7)"));
 if(l.route){for(let side=0;side<2;side++){c.beginPath();c.moveTo(l.route(side,48),48);c.lineTo(l.route(side,238),238);c.strokeStyle="#25242b";c.lineWidth=.65;c.stroke();}}
 l.filter(o=>o.k==="a").forEach(o=>{if(l.route){c.save();c.translate(o.x,o.y);c.rotate(o.spot&&o.st==="park"?o.spot.angle:Math.atan2(1,(o.side??o.spot?.side)===0?.55:-.55));c.scale(.48,.48);D.auto(c,0,0,o.col,o.dir);c.restore();return;}if(o.spot&&o.spot.sp){const cy=o.spot.y+o.spot.h/2,span=Math.abs(cy-o.lane);const f=o.st==="park"?1:Math.max(0,Math.min(1,1-Math.abs(o.y-cy)/(span||1)));c.save();c.translate(o.x,o.y);c.rotate(angolo(o));if(l.centro)c.scale(.48,.48);D.auto(c,0,0,o.col,o.dir);c.restore();}else if(l.centro){c.save();c.translate(o.x,o.y);c.scale(.48,.48);D.auto(c,0,0,o.col,o.dir);c.restore();}else D.auto(c,o.x,o.y,o.col,o.dir);});
 l.filter(o=>o.k==="b"&&o.att).forEach(o=>{if(l.centro){c.save();c.translate(o.x,o.y);c.scale(.48,.48);D.filobus(c,0,0,o.dir);c.restore();}else D.filobus(c,o.x,o.y,o.dir);});
 l.filter(o=>o.k==="p").sort((a,b)=>a.y-b.y).forEach(o=>{
  const b=o.ballo?Math.abs(Math.sin(o.t*10))*3:0,m=Math.floor(o.t*8)%2;
  if(l.centro){c.save();c.translate(o.x,o.y);c.scale(.48,.48);D.persona(c,0,-b,o.t,o.mov||o.ballo,COL[o.tp]);c.restore();}else D.persona(c,o.x,o.y-b,o.t,o.mov||o.ballo,COL[o.tp]);
  if(!l.centro&&o.cl&&m){D.R(c,o.x-7,o.y-13,2,3,"#f2c19a");D.R(c,o.x+5,o.y-13,2,3,"#f2c19a");}
  if(!l.centro&&o.ballo&&m){D.R(c,o.x-7,o.y-18-b,2,3,"#f2c19a");D.R(c,o.x+5,o.y-18-b,2,3,"#f2c19a");}});
 if(dialoghi)l.forEach(o=>{if(o.f)D.fumetto(c,o.f,o.x,o.y-(o.k==="p"?19:9));});
}
return{crea,aggiorna,blu,reagisci,applaudi,disegna,ostacolo,investimento,COL};
})();
