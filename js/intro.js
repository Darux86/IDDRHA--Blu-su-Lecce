(()=>{const box=document.getElementById('intro-arcade'),v=document.getElementById('intro-video'),b=document.getElementById('intro-start');let ready=false,started=false;const A=IDDRHA.Audio;
 function finish(){ready=true;b.hidden=false;b.classList.add('ready');b.textContent='START';b.focus();}
 function enter(){box.hidden=true;v.pause();}
 function start(){if(ready){enter();return;}if(started)return;started=true;b.hidden=true;A.musica(true);v.play().catch(()=>{started=false;b.hidden=false;});}
 b.addEventListener('click',start);v.addEventListener('ended',finish);v.addEventListener('error',()=>{ready=true;b.hidden=false;b.textContent='START';});
 window.addEventListener('keydown',e=>{if(notice.hidden&&!box.hidden&&(e.code==='Enter'||e.code==='Space')){e.preventDefault();e.stopImmediatePropagation();start();}},true);
 const notice=document.getElementById('avvertenza'),ok=document.getElementById('avvertenza-ok');
 let closing=false;
 function accept(){if(notice.hidden||closing)return;closing=true;ok.disabled=true;box.hidden=false;
 // Keep the video playback in the original user gesture for mobile audio.
 A.musica(true);
 const content=notice.firstElementChild;
 const opacity=getComputedStyle(content).opacity;
 content.style.opacity=opacity;content.style.animation='none';
 const fade=content.animate([{opacity:Number(opacity)},{opacity:0}],{duration:900,fill:'forwards',easing:'ease-in-out'});
 fade.finished.then(()=>{notice.hidden=true;start();});
 }
 ok.addEventListener('click',accept);
 window.addEventListener('keydown',e=>{if(!notice.hidden){e.stopImmediatePropagation();if(e.code==='Enter'||e.code==='Space'){e.preventDefault();if(!e.repeat)accept();}}},true);

})();