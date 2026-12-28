// Divide em páginas A4 as seções class="fluxo" de um modulo.html e numera os rodapés.
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');
(async()=>{const f=path.resolve(process.argv[2],'modulo.html');const b=await chromium.launch(),p=await b.newPage();await p.goto('file://'+f);await p.evaluate(()=>document.fonts.ready);
const n=await p.evaluate(()=>{const nova=()=>{const s=document.createElement('section');s.className='pg';s.innerHTML='<div class="pe"><span>Caderno de questões</span><span></span></div>';return s};
document.querySelectorAll('.fluxo').forEach(fx=>{const t=fx.querySelector('h2').textContent,bl=[...fx.querySelectorAll('.bl')];let pgs;
const monta=justa=>{let g,depois=fx;pgs=[];const abre=h=>{g=nova();if(justa)g.classList.add('justa');depois.after(g);depois=g;pgs.push(g);const e=document.createElement('h2');e.textContent=h;g.prepend(e)};abre(t);
for(const x of bl){const pe=g.querySelector('.pe');pe.before(x);const fim=(x.querySelector('.q')||x).getBoundingClientRect().bottom;if(fim>pe.getBoundingClientRect().top-24){abre(t+', continuação');g.querySelector('.pe').before(x)}}};
monta(false);if(pgs.length>1&&pgs.at(-1).querySelectorAll('.bl').length<3){const v=pgs;monta(true);v.forEach(g=>g.remove())}fx.remove()});
const r=[...document.querySelectorAll('.pg')];r.forEach((g,i)=>{const s=g.querySelector('.pe span:last-child');if(s)s.textContent=i+1});return r.length});
fs.writeFileSync(f,'<!doctype html>'+await p.evaluate(()=>document.documentElement.outerHTML)+'\n');console.log(n,'páginas');await b.close()})()
