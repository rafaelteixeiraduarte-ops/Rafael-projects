// Testa o login de ponta a ponta com o servidor local. Uso: npm run testar [pasta-das-imagens]
import{spawn}from'node:child_process';import{createRequire}from'node:module';import assert from'node:assert';import fs from'node:fs';import os from'node:os';import path from'node:path';
const{chromium}=createRequire(import.meta.url)('playwright'),OUT=process.argv[2]||'/tmp/conta-telas';fs.mkdirSync(OUT,{recursive:true});
const SD='painel-de-teste-123',PT=8799,U=`http://localhost:${PT}`,dir=fs.mkdtempSync(path.join(os.tmpdir(),'vespera-'));
const w=spawn('npx',['wrangler','dev','--port',PT,'--persist-to',dir,'--var','SENHA_DONO:'+SD,'--show-interactive-dev-session=false'],{cwd:import.meta.dirname,detached:true,env:{...process.env,WRANGLER_SEND_METRICS:'false'}});let log='';w.stdout.on('data',d=>log+=d);w.stderr.on('data',d=>log+=d);
let b;const fim=c=>{try{process.kill(-w.pid)}catch{}process.exit(c)};
try{
let ok=0;for(let i=0;i<100&&!ok;i++){await new Promise(r=>setTimeout(r,300));ok=await fetch(U+'/entrar').then(r=>r.ok,()=>0)}assert(ok,'servidor não abriu\n'+log);
const H={'content-type':'application/json',origin:U};
const p=(r,x,ck='',m='POST')=>fetch(U+r,{method:m,headers:{...H,...(ck&&{cookie:ck})},body:m==='GET'?undefined:JSON.stringify(x||{})});
const ck=r=>r.headers.get('set-cookie')?.split(';')[0];
// sem conta, nada do conteúdo sai
for(const f of ['/','/index.html','/app.js','/dados.js','/figuras.webp','/icones.js','/conta.js','/nada','//dados.js','/%64ados.js','/fontes/../dados.js','/fontes/%2e%2e/dados.js','/fontes/..%2fdados.js','/icones/..%2f..%2fdados.js']){const r=await fetch(U+f,{redirect:'manual'});assert.notEqual(r.status,200,f);assert(!(await r.text()).includes('"questoes"'),f)}
let r=await fetch(U+'/',{redirect:'manual',headers:{accept:'text/html'}});assert.equal(r.status,302);assert.equal(r.headers.get('location'),'/entrar');
for(const f of ['/api/progresso','/api/dono/contas'])assert.equal((await fetch(U+f)).status,401,f);
assert.equal((await p('/api/dono/criar',{nome:'Intruso'})).status,401);
assert.equal((await fetch(U+'/api/entrar',{method:'POST',headers:{origin:'https://outro.com'},body:'{}'})).status,403,'outro site');
// dono
assert.equal((await p('/api/dono/entrar',{senha:'errada'})).status,401);
const D=ck(r=await p('/api/dono/entrar',{senha:SD}));assert(D&&/HttpOnly; Secure/.test(r.headers.get('set-cookie')));
const cria=async n=>(await p('/api/dono/criar',{nome:n},D)).json();
const a=await cria('João da Silva'),a2=await cria('João Silva'),x=await cria('<img src=x onerror=alert(1)>');
assert.equal(a.usuario,'joao.silva');assert.equal(a2.usuario,'joao.silva2');assert.match(a.senha,/^[A-Z2-9]{5}-[A-Z2-9]{5}$/);
// aluno: aceita minúscula, espaço e sem traço
const E1=ck(await p('/api/entrar',{usuario:' JOAO.silva ',senha:a.senha.toLowerCase().replace('-',' ')}));assert(E1);
for(const f of ['/','/dados.js','/app.js','/figuras.webp']){const q=await fetch(U+f,{headers:{cookie:E1}});assert.equal(q.status,200,f);assert.match(q.headers.get('cache-control'),/private/)}
assert.equal((await p('/api/dono/contas',0,E1.replace('aluno','dono'),'GET')).status,401,'aluno não vira dono');
assert.equal((await fetch(U+'/',{headers:{cookie:D.replace('dono','aluno')},redirect:'manual'})).status,401,'dono não vira aluno');
// progresso separado e o mais novo vence
const E2=ck(await p('/api/entrar',{usuario:a2.usuario,senha:a2.senha}));
await p('/api/progresso',{at:100,s:'novo'},E1,'PUT');await p('/api/progresso',{at:50,s:'velho'},E1,'PUT');
assert.equal((await(await p('/api/progresso',0,E1,'GET')).json()).s,'novo');assert.equal((await(await p('/api/progresso',0,E2,'GET')).json()).s,undefined);
// terceiro aparelho derruba o primeiro
const v=()=>p('/api/entrar',{usuario:a.usuario,senha:a.senha}),B=ck(await v()),C=ck(await v());const st=async c=>(await p('/api/progresso',0,c,'GET')).status;
assert.deepEqual([await st(E1),await st(B),await st(C)],[401,200,200]);
// bloquear, liberar, senha nova, apagar
let L=(await(await p('/api/dono/contas',0,D,'GET')).json()).contas,id=L.find(c=>c.usuario===a.usuario).id;assert.equal(L.find(c=>c.id===id).aparelhos,2);assert(!JSON.stringify(L).includes('sal"'));
await p('/api/dono/bloquear',{id},D);assert.equal(await st(C),401);assert.equal((await v()).status,403);await p('/api/dono/liberar',{id},D);assert.equal((await v()).status,200);
const n=await(await p('/api/dono/senha',{id},D)).json();assert.equal((await v()).status,401);assert.equal((await p('/api/entrar',{usuario:a.usuario,senha:n.senha})).status,200);
await p('/api/dono/apagar',{id},D);assert.equal((await p('/api/entrar',{usuario:a.usuario,senha:n.senha})).status,401);
assert.equal((await p('/api/dono/bloquear',{id:'1 OR 1'},D)).status,404);
// chute de senha trava
let s;for(let i=0;i<9;i++)s=(await p('/api/entrar',{usuario:'maria',senha:'X'+i})).status;assert.equal(s,429);
console.log('servidor certo');
// no navegador, como dono e como aluno
b=await chromium.launch();const er=[];const pag=async(o={})=>{const cx=await b.newContext({viewport:{width:360,height:740},locale:'pt-BR',timezoneId:'America/Sao_Paulo',permissions:['clipboard-read','clipboard-write'],...o});const g=await cx.newPage();g.on('pageerror',e=>er.push(e.message));g.on('console',m=>m.type()==='error'&&!/status of 40[13]/.test(m.text())&&er.push(m.text()));return g};
const caber=async(g,o)=>{const m=await g.evaluate(()=>{const W=innerWidth,m=[];document.querySelectorAll('main *,.topo *,.fora *,dialog[open] *').forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&(r.right>W+1||r.left<-1))m.push(e.tagName+' '+Math.round(r.right))});document.querySelectorAll('button,input,summary').forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&r.height<43)m.push('pequeno '+e.textContent+r.height)});return m.slice(0,3)});if(m.length)er.push(o+': '+m)};
const foto=async(g,o)=>{await caber(g,o);await g.screenshot({path:`${OUT}/${o}.png`,fullPage:true})};
const d=await pag();await d.goto(U+'/painel');await d.fill('#sd','errada');await d.click('#fd button');await d.waitForSelector('#ed:not(:empty)');await d.fill('#sd',SD);await foto(d,'1-painel-porta');await d.click('#fd button');await d.waitForSelector('#dentro:not([hidden])');
await d.fill('#nm','Maria Aparecida Souza');await d.fill('#ob','AB12');await d.click('#fc button');await d.waitForSelector('#ok:not([hidden])');const mu=await d.textContent('#ok-u'),ms=await d.textContent('#ok-s');await d.click('#cp');const men=await d.evaluate(()=>navigator.clipboard.readText());assert(men.includes(ms)&&men.includes(mu));await foto(d,'2-painel-pronto');await d.click('.contas summary');await foto(d,'3-painel-lista');
const e=await pag();await e.goto(U+'/');assert(e.url().endsWith('/entrar'));await e.fill('#u',mu);await e.fill('#s','errada');await e.click('#b');await e.waitForSelector('#e:not(:empty)');await foto(e,'4-entrar-erro');await e.fill('#s',ms);await e.click('#v');await foto(e,'5-entrar');await e.click('#b');await e.waitForSelector('.hoje');await e.waitForTimeout(600);await foto(e,'6-app');
await e.evaluate(()=>{const q=D.questoes[0];V.anotar(q.id,q.r,false,V.diaN());V.S.d[V.diaN()]={q:1,c:0,a:0};V.S.aj.g='1'});await e.click('.hoje .bt');await e.waitForTimeout(4700);
await e.evaluate(()=>location.hash='desempenho');await e.waitForTimeout(100);const abas=await e.$$eval('#abas a',x=>x.map(a=>a.getAttribute('href')));await e.evaluate(h=>location.hash=h,abas.at(-1));await e.click('summary:has-text("Sua conta")');await foto(e,'7-conta');
// segundo aparelho recebe o progresso
const g=await pag();await g.goto(U+'/entrar');await g.fill('#u',mu);await g.fill('#s',ms);await g.click('#b');await g.waitForSelector('.hoje');await g.waitForTimeout(800);assert.equal(await g.evaluate(()=>Object.keys(V.S.q).length),1,'progresso no segundo aparelho');
// sem internet abre pelo aparelho
await e.evaluate(()=>navigator.serviceWorker.ready);await e.waitForTimeout(500);await e.context().setOffline(true);await e.goto(U+'/');await e.waitForSelector('.hoje');console.log('abre sem internet');await e.context().setOffline(false);er.splice(0,er.length,...er.filter(x=>!/ERR_INTERNET|Failed to load/.test(x)));
// sair guarda o progresso e limpa o aparelho
await e.goto(U+'/'+abas.at(-1));await e.click('summary:has-text("Sua conta")');await e.click('#sa');await e.waitForURL('**/entrar');assert.deepEqual(await e.evaluate(async()=>[localStorage.length,(await caches.keys()).length]),[0,0]);await e.goto(U+'/');assert(e.url().endsWith('/entrar'),'saiu mesmo');
// bloqueado: ao abrir de novo cai no login e o conteúdo guardado some
await g.evaluate(()=>navigator.serviceWorker.ready);L=(await(await p('/api/dono/contas',0,D,'GET')).json()).contas;await p('/api/dono/bloquear',{id:L.find(c=>c.usuario===mu).id},D);await g.goto(U+'/').catch(()=>{});await g.waitForURL('**/entrar');assert.equal(await g.evaluate(async()=>(await caches.keys()).length),0);
const k=await pag({viewport:{width:1280,height:800}});await k.goto(U+'/entrar');await foto(k,'8-entrar-computador');
assert.deepEqual(er,[]);console.log('navegador certo');await b.close();fim(0)
}catch(e){console.error(e,log.slice(-1500));await b?.close();fim(1)}
