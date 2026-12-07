// Suoni e musichetta 8 bit (stile pizzica salentina, originale) sintetizzati con Web Audio.
IDDRHA.Audio=(function(){
let ac=null,on=true,mus=null,voluta=false,n=0,modo="normale";
const brani=["mieru.mp3","lacoppula.mp3","luprosperu.mp3","la-luna.mp3","arcutepratu.mp3"];
let livello=1;
const bg=new Audio("assets/"+brani[0]);bg.loop=true;bg.preload="auto";bg.volume=0.55;
function cambiaLivello(v){if(!Number.isInteger(v)||v<0||v>brani.length)return;bg.pause();if(v!==livello){livello=v;bg.src="assets/"+(v===0?"canta-la-funtana-noscia.mp3":brani[v-1]);}else{try{bg.currentTime=0;}catch(e){}}}
const djTrack=new Audio("assets/locked-iron.mp3");djTrack.loop=true;djTrack.preload="auto";djTrack.volume=0.55;
const fr=s=>440*Math.pow(2,s/12);
const LEAD=[[0,3,7,12,7,3],[2,5,10,5,2,-2],[3,7,12,15,12,7],[7,11,14,11,7,null],[12,null,12,7,3,7],[10,null,10,5,2,5],[8,12,15,12,8,3],[7,11,14,11,7,2]];
const BASS=[-24,-26,-24,-29,-24,-26,-28,-29];
function ctx(){if(!ac){try{ac=new(window.AudioContext||window.webkitAudioContext)();}catch(e){}}if(ac&&(ac.state==="suspended"||ac.state==="interrupted"))ac.resume().catch(()=>{});return ac;}
function nota(f,d,tipo,vol,rit){if(!on)return;const c=ctx();if(!c)return;try{const o=c.createOscillator(),g=c.createGain(),t0=c.currentTime+(rit||0);
 o.type=tipo||"square";o.frequency.value=f;g.gain.setValueAtTime(vol||0.05,t0);g.gain.exponentialRampToValueAtTime(0.0001,t0+d);
 o.connect(g);g.connect(c.destination);o.start(t0);o.stop(t0+d);}catch(e){}}
const S={applauso(){for(let i=0;i<8;i++)nota(900+Math.random()*900,0.04,"square",0.025,i*0.05);},
 dj(){nota(70,0.14,"sine",0.14);nota(2200,0.03,"square",0.015,0.12);},
 filobus(){nota(240,0.25,"sawtooth",0.04);nota(320,0.3,"sawtooth",0.04,0.3);},
 pennello(){nota(180+Math.random()*60,0.06,"sawtooth",0.03);},
 completato(){[523,659,784,1047].forEach((f,i)=>nota(f,0.12,"square",0.06,i*0.07));},
 clacson(){nota(420,0.3,"sawtooth",0.05);nota(530,0.3,"sawtooth",0.05);},
 protesta(){nota(140,0.1,"square",0.05);nota(110,0.15,"square",0.05,0.1);},
 caloConsenso(){nota(200,0.25,"triangle",0.06);nota(120,0.3,"triangle",0.06,0.15);},
 vittoria(){[523,659,784,659,784,1047].forEach((f,i)=>nota(f,0.15,"square",0.06,i*0.12));},
 sconfitta(){[392,330,262,196].forEach((f,i)=>nota(f,0.25,"triangle",0.07,i*0.2));}};
const DJ=[[0,7,12,7,3,7],[0,0,7,12,7,0],[3,10,15,10,3,10],[5,12,17,12,5,12],[0,7,12,15,12,7],[3,10,15,19,15,10],[5,12,17,12,5,12],[0,7,12,7,3,0]];
const WIN=[[0,4,7,12,7,4],[2,5,9,14,9,5],[4,7,11,16,11,7],[7,11,14,19,14,11],[12,16,19,24,19,16],[7,11,14,19,14,11],[4,7,11,16,11,7],[0,4,7,12,7,4]];
function passo(){const b=Math.floor(n/6)%8,s=n%6;const seq=modo==="dj"?DJ:modo==="fine"?WIN:LEAD,m=seq[b][s];
 if(m!==null)nota(fr(m),modo==="dj"?0.16:0.12,modo==="dj"?"sawtooth":"square",modo==="dj"?0.045:0.03);
 if(s%3===0)nota(fr(BASS[b]+(s?12:0)),0.28,modo==="dj"?"square":"triangle",modo==="dj"?0.035:0.06);
 if(s===2||s===5)nota(modo==="dj"?1800:5000,0.02,"square",modo==="dj"?0.025:0.01);n++;}
function avviaMus(){clearInterval(mus);mus=null;
 if(!voluta||!on){bg.pause();djTrack.pause();return;}
 if(modo==="normale"){djTrack.pause();djTrack.currentTime=0;bg.play().catch(()=>{});}
 else if(modo==="dj"){bg.pause();djTrack.play().catch(()=>{});}
 else{bg.pause();djTrack.pause();djTrack.currentTime=0;mus=setInterval(passo,125);}}

// Safari richiede un gesto reale per autorizzare la riproduzione.
let unlocked=false;
function unlock(){if(!on)return;ctx();if(unlocked){if(voluta&&modo!=="fine"){const a=modo==="dj"?djTrack:bg;if(a.paused)a.play().catch(()=>{});}return;}unlocked=true;for(const a of [bg,djTrack]){const v=a.volume;a.muted=true;const q=a.play();if(q)q.then(()=>{if(!voluta||(modo==="dj"?a!==djTrack:modo!=="normale"||a!==bg))a.pause();a.muted=false;a.volume=v;}).catch(()=>{a.muted=false;unlocked=false;});}}
document.addEventListener("touchend",unlock,{passive:true});document.addEventListener("click",unlock);document.addEventListener("keydown",unlock);
return{livello:cambiaLivello,suona(k){if(S[k])S[k]();},musica(v){if(typeof v==="string")modo=v;else if(v)modo="normale";voluta=!!v||typeof v==="string";n=0;avviaMus();},attivo:()=>on,commuta(){on=!on;avviaMus();return on;}};
})();
