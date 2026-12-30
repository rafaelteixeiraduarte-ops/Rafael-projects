// Gera as imagens de divulgacao/posts.html. Uso: node concursos/base/posts.cjs
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');
(async()=>{const d=path.join(__dirname,'../divulgacao');fs.mkdirSync(d+'/marca',{recursive:true});const b=await chromium.launch();const p=await b.newPage({viewport:{width:1700,height:1400}});
await p.goto('file://'+d+'/'+(process.argv[2]||'posts.html'));await p.evaluate(()=>document.fonts.ready);
for(const s of await p.$$('.s')){const a=await s.getAttribute('data-a');
const r=await s.evaluate(e=>{const pe=e.querySelector('.pe');if(!pe)return 99;const l=pe.getBoundingClientRect().top;return Math.round(l-Math.max(...[...e.children].filter(x=>x!==pe&&!x.matches(".foto,.painel")).map(x=>x.getBoundingClientRect().bottom)))});
// tudo precisa caber no quadrado central: o Instagram pode cortar 4:5 em 1:1
const fora=await s.evaluate(e=>{if(!e.querySelector('.pe'))return 0;const t=e.getBoundingClientRect().top;return [...e.children].filter(x=>!x.matches(".foto,.painel")).some(x=>{const q=x.getBoundingClientRect();return q.top-t<135+30||q.bottom-t>1215-30})});
if(fora){console.log('FORA DO QUADRADO',a);process.exitCode=1}
if(r<20){console.log('APERTADO',a,r);process.exitCode=1}await s.screenshot({path:path.join(d,'posts',a+'.png')})}await b.close()})()
