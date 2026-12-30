// Junta o aplicativo com as páginas de login em publico/ (pasta gerada, não vai para o Git).
import fs from 'node:fs';import path from 'node:path';import{createHash}from'node:crypto';
const A=import.meta.dirname,APP=path.join(A,'../app'),P=path.join(A,'publico');
fs.rmSync(P,{recursive:true,force:true});fs.mkdirSync(P);
for(const f of ['app.css','app.js','app.webmanifest','dados.js','figuras.webp','icones.js','fontes','icones'])fs.cpSync(path.join(APP,f),path.join(P,f),{recursive:true});
fs.cpSync(path.join(A,'paginas'),P,{recursive:true});
const troca=(f,de,para)=>{const t=fs.readFileSync(path.join(APP,f),'utf8');if(!t.includes(de))throw new Error('não achei '+de+' em '+f);fs.writeFileSync(path.join(P,f),t.replace(de,para))};
troca('index.html','<script src="app.js">','<script src="conta.js"></script>\n<script src="app.js">');
const h=createHash('sha256');for(const f of ['index.html','app.css','app.js','conta.js','dados.js','icones.js','figuras.webp'])h.update(fs.readFileSync(path.join(P,f)));
troca('sw.js',"V='vespera-1',F=[",`V='vespera-${h.digest('hex').slice(0,10)}',F=['conta.js',`);
console.log('publico/ pronto');
