// Consenso ed energia: recupero soltanto tramite azioni positive.
IDDRHA.Consenso=(function(){
const K={
 consenso:100, energia:100, rabbia:0, riposo:0, tend:0, da:99, pausaEnergia:0,
 reset(){K.consenso=100;K.energia=100;K.rabbia=0;K.riposo=0;K.tend=0;K.da=99;K.pausaEnergia=0;},
 limita(){K.consenso=Math.max(0,Math.min(100,K.consenso));},
 blu(){K.consenso-=10;K.rabbia=Math.min(100,K.rabbia+12);K.limita();K.tend=-1;},
 bianco(){K.consenso+=10;K.rabbia=Math.max(0,K.rabbia-15);K.limita();K.tend=1;},
 fungo(){K.energia=Math.min(100,K.energia+10);K.consenso+=50;K.rabbia=Math.max(0,K.rabbia-25);K.limita();K.tend=1;},
 djset(){K.consenso+=20;K.rabbia=Math.max(0,K.rabbia-20);K.limita();K.tend=1;},
 aggiorna(dt,dip,dj,mov){
  K.tend=0;
  if(dip||dj){K.pausaEnergia=0;K.energia=Math.max(0,K.energia-3*dt);if(K.energia<1e-8)K.energia=0;}
  else if(mov||K.energia>=100){K.pausaEnergia=0;}
  else {K.pausaEnergia+=dt;while(K.pausaEnergia>=3-1e-9){K.pausaEnergia=Math.max(0,K.pausaEnergia-3);K.energia=Math.min(100,K.energia+1);}}
 }
};
return K;})();
