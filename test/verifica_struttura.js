// Controlla che ogni script di index.html esista e abbia sintassi valida. Uso: node test/verifica_struttura.js
const fs=require("fs"),path=require("path"),vm=require("vm"),r=path.join(__dirname,"..");
let e=0;const html=fs.readFileSync(path.join(r,"index.html"),"utf8");
[...html.matchAll(/<script src="([^"]+)"/g)].forEach(m=>{const f=path.join(r,m[1]);
 try{new vm.Script(fs.readFileSync(f,"utf8"),{filename:f});console.log("[OK]  "+m[1]);}catch(x){e++;console.log("[ERR] "+m[1]+": "+x.message);}});
process.exit(e?1:0);
