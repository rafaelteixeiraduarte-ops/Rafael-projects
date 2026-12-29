// Gera divulgacao/capas/*.png (com fundo) e *-sem-fundo.png. Rode capas.py antes.
const {chromium}=require('playwright'),path=require('path');
(async()=>{const d=path.join(__dirname,'../divulgacao');const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1080}});
await p.goto('file://'+d+'/capas.html');await p.evaluate(()=>document.fonts.ready);
for(const f of await p.$$eval('.f',x=>x.map(e=>e.scrollHeight-e.clientHeight+Math.max(0,...[...e.children].map(c=>c.scrollWidth-c.clientWidth)))))if(f>0){console.log('TEXTO NAO CABE',f);process.exitCode=1}
const fotos=async s=>{for(const c of await p.$$('.c'))await c.screenshot({path:`${d}/capas/${await c.getAttribute('data-a')}${s}.png`,omitBackground:!!s})};
await fotos('');await p.addStyleTag({content:'body,.c{background:none!important}.pdf{display:none}'});await fotos('-sem-fundo');await b.close()})()
