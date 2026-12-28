// Uso: node concursos/base/gerar.cjs concursos/portugues/01-crase
// Cópia com o nome do comprador: acrescente --comprador "Nome, CPF 000.000.000-00" (sai em out/, fora do Git)
// Para trocar o nome da marca em todos os materiais: edite base/marca.json e gere de novo.
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');
(async()=>{const d=path.resolve(process.argv[2]);const i=process.argv.indexOf('--comprador');const dono=i>0?process.argv[i+1]:'';
const marca=JSON.parse(fs.readFileSync(path.join(__dirname,'marca.json')));
const b=await chromium.launch();const p=await b.newPage();
await p.goto('file://'+d+'/modulo.html');
await p.evaluate(({marca,dono})=>{const lg=()=>{const s=document.createElement('span');s.className='lg';
const k=marca.nome.indexOf('é');if(k<0)s.textContent=marca.nome;else{const e=document.createElement('span');e.className='ac';e.textContent='e';s.append(marca.nome.slice(0,k),e,marca.nome.slice(k+1))}return s};
document.querySelectorAll('.capa').forEach(c=>c.append(lg()));document.querySelectorAll('.pe').forEach(c=>c.append(lg()));
if(dono)document.querySelectorAll('.pg').forEach(g=>{const x=document.createElement('div');x.className='dono';x.textContent='Cópia de '+dono+'. Uso pessoal. Compartilhar ou revender é proibido.';g.append(x)})},{marca,dono});
await p.evaluate(()=>{const w=document.createTreeWalker(document.body,4);while(w.nextNode())w.currentNode.data=w.currentNode.data.replace(/R\$ (?=\d)/g,'R$\u00a0').replace(/(nº|art\.|arts\.|Art\.|§) (?=\d)/g,'$1\u00a0');return document.fonts.ready});
const ruins=await p.evaluate(()=>[...document.querySelectorAll('.pg')].map((g,i)=>{const pe=g.querySelector('.pe');const lim=pe?pe.getBoundingClientRect().top:g.getBoundingClientRect().bottom;
const m=Math.max(...[...g.children].filter(x=>x!==pe&&x.tagName!=='svg'&&!x.matches('.lg,.dono')).map(x=>x.getBoundingClientRect().bottom));
const largo=[...g.querySelectorAll('h1,h2,h3,p,td,th,li,.conta,.k')].some(x=>x.scrollWidth>x.clientWidth+1||x.getBoundingClientRect().right>g.getBoundingClientRect().right-20)||[...g.querySelectorAll('.k')].some(x=>x.scrollHeight>x.clientHeight+1)||[...g.querySelectorAll('.col')].some(x=>x.scrollHeight>x.clientHeight+1);
return {pagina:i+1,sobra_px:Math.round(lim-m),estouro:largo}}));
const semLinha=await p.evaluate(()=>[...document.querySelectorAll('.mapa:not(.capa)')].filter(g=>g.querySelectorAll('.galhos path').length!==6).length);if(semLinha){console.error('Mapa sem as linhas: '+semLinha);process.exitCode=1}
const mau=ruins.filter(r=>r.sobra_px<8||r.estouro);console.log(path.basename(d),ruins.length+' páginas','menor sobra '+Math.min(...ruins.map(r=>r.sobra_px)),mau.length?mau:'ok');if(mau.length)process.exitCode=1;
const saida=dono?path.resolve('out',path.basename(d)+'-'+dono.split(',')[0].trim().toLowerCase().replace(/\W+/g,'-')+'.pdf'):path.join(d,path.basename(d)+'.pdf');fs.mkdirSync(path.dirname(saida),{recursive:true});
await p.pdf({path:saida,preferCSSPageSize:true,printBackground:true});await b.close()})()
