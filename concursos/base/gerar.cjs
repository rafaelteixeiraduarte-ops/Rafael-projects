// Uso: node concursos/base/gerar.cjs concursos/portugues/01-crase
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');
(async()=>{const d=path.resolve(process.argv[2]);const b=await chromium.launch();const p=await b.newPage();
await p.goto('file://'+d+'/modulo.html');await p.evaluate(()=>document.fonts.ready);
const ruins=await p.evaluate(()=>[...document.querySelectorAll('.pg')].map((g,i)=>{const pe=g.querySelector('.pe');const lim=pe?pe.getBoundingClientRect().top:g.getBoundingClientRect().bottom;
const m=Math.max(...[...g.children].filter(x=>x!==pe).map(x=>x.getBoundingClientRect().bottom));return {pagina:i+1,sobra_px:Math.round(lim-m)}}));
console.log(ruins);if(ruins.some(r=>r.sobra_px<8)){console.error('Texto passou do limite da página');process.exitCode=1}
await p.pdf({path:path.join(d,path.basename(d)+'.pdf'),preferCSSPageSize:true,printBackground:true});await b.close()})()
