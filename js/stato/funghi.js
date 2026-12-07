// Funghi nelle aiuole: raccoglierli fa applaudire i passanti e migliora un poco il consenso.
IDDRHA.Funghi=(function(){
const D=IDDRHA.Disegno,P=IDDRHA.Parcheggi,A=IDDRHA.Audio;
return{
 aggiorna(liv,g,dt,K,pl){
  const att=liv.aiuole.filter(a=>a.f).length;
  liv.aiuole.forEach(a=>{
   if(!a.f){a.tm-=dt;if(a.tm<=0){if(att<2)a.f=true;else a.tm=2;}}
   else if(Math.hypot(g.x-(a.x+8),g.y-4-(a.y+8))<10){
    a.f=false;a.tm=10+Math.random()*8;K.fungo();
    P.testo(a.x+8,a.y-2,"FUNGO! +50%","#ffd800");P.esplodi(a.x+8,a.y+8);A.suona("applauso");IDDRHA.Personaggi.applaudi(pl,g.x,g.y);}
  });
 },
 disegna(c,liv,t){
  liv.aiuole.forEach(a=>{if(!a.f)return;const x=a.x+8,y=a.y+10+(Math.floor(t*3)%2?0:-1);
   const pulse=(Math.sin(t*5)+1)/2;
   c.save();
   const glow=c.createRadialGradient(x,y-2,2,x,y-2,10+pulse*3);
   glow.addColorStop(0,"rgba(255,230,60,.75)");glow.addColorStop(.55,"rgba(255,190,20,.40)");glow.addColorStop(1,"rgba(255,190,20,0)");
   c.fillStyle=glow;c.fillRect(x-14,y-16,28,28);
   // Bordo pixel dorato e sagoma scura, leggibili anche sulle aiuole chiare.
   D.R(c,x-4,y-8,8,2,"#fff49a");D.R(c,x-6,y-6,12,5,"#ffdf36");D.R(c,x-3,y-1,6,5,"#ffdf36");
   D.R(c,x-3,y-7,6,2,"#62251c");D.R(c,x-5,y-5,10,4,"#62251c");D.R(c,x-2,y-1,4,4,"#62251c");
   D.R(c,x-3,y-6,6,2,"#ff4848");D.R(c,x-4,y-4,8,2,"#e52d32");D.R(c,x-2,y-5,2,2,"#fff");D.R(c,x+2,y-4,1,1,"#fff");D.R(c,x-1,y-1,2,3,"#fff0c8");
   c.globalAlpha=.55+.45*pulse;
   for(let i=0;i<3;i++){const angle=t*1.6+i*Math.PI*2/3;const sx=x+Math.round(Math.cos(angle)*9),sy=y-2+Math.round(Math.sin(angle)*9);D.R(c,sx-1,sy,3,1,"#fff7b0");D.R(c,sx,sy-1,1,3,"#fff7b0");}
   c.restore();});
 }};
})();
