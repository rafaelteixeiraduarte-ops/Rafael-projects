// Usa o app como um aluno e confere tudo. Uso: node concursos/app/ferramentas/testar.cjs [pasta-das-imagens]
const {chromium}=require('playwright'),path=require('path'),fs=require('fs'),http=require('http'),assert=require('assert');
const A=path.join(__dirname,'..'),OUT=process.argv[2]||'/tmp/app-telas';fs.mkdirSync(OUT,{recursive:true});
const TP={html:'text/html',css:'text/css',js:'text/javascript',webp:'image/webp',png:'image/png',woff2:'font/woff2',webmanifest:'application/manifest+json'};
const srv=http.createServer((q,r)=>{const f=path.join(A,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':TP[f.split('.').pop()]||'text/plain'});fs.createReadStream(f).pipe(r)});
(async()=>{await new Promise(r=>srv.listen(0,r));const U=`http://localhost:${srv.address().port}/`;const b=await chromium.launch();
const cx=await b.newContext({viewport:{width:360,height:740},deviceScaleFactor:1,locale:'pt-BR',timezoneId:'America/Sao_Paulo'});const p=await cx.newPage();const er=[];p.on('pageerror',e=>er.push(e.message));p.on('console',m=>m.type()==='error'&&er.push(m.text()));p.on('requestfailed',r=>er.push('falhou '+r.url()));
await p.goto(U);await p.evaluate(()=>document.fonts.ready);let n=0;
const foto=async nome=>p.screenshot({path:`${OUT}/${nome}.png`});
const caber=async o=>{const w=await p.evaluate(()=>{const W=innerWidth,m=[];if(document.documentElement.scrollWidth>W)m.push('pagina '+document.documentElement.scrollWidth);document.querySelectorAll('main *,.pe *,.topo *').forEach(e=>{if(e.closest('svg,.rolar,.so'))return;const r=e.getBoundingClientRect();if(r.width&&(r.right>W+1||r.left<-1))m.push(e.tagName+'.'+e.className+' '+Math.round(r.right))});document.querySelectorAll('.rolar').forEach(e=>{if(e.scrollWidth>e.clientWidth+1)m.push('tabela rola '+e.scrollWidth)});document.querySelectorAll('button,a,summary,input:not([type=radio])').forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&r.height<43)m.push('alvo pequeno '+e.textContent.slice(0,20)+' '+Math.round(r.height))});return[...new Set(m)].slice(0,4)});n++;if(w.length)er.push(o+': '+w.join(' | '))};
const go=async h=>{await p.evaluate(h=>{location.hash=h},h);await p.waitForTimeout(25)};
// contas da memoria
const t=await p.evaluate(()=>{const o={},S=V.S,h=V.diaN();const id=D.questoes[0].id,q=D.questoes[0],w=(q.r+1)%4;
 V.anotar(id,w,false,h);o.erro=[S.q[id].p,S.q[id].d-h];V.anotar(id,q.r,false,h);o.mesmoDia=S.q[id].p;V.anotar(id,q.r,false,h+1);o.d1=[S.q[id].p,S.q[id].d-h-1];V.anotar(id,q.r,false,h+8);o.d7=[S.q[id].p,S.q[id].d-h-8];V.anotar(id,q.r,false,h+38);o.fim=S.q[id].p;delete S.q[id];
 let x;o.iv=[];for(let i=0;i<6;i++){x=V.prox(x,2);o.iv.push(x.iv)}o.err=V.prox(x,0).iv;o.ord=[1,2,3].map(g=>V.prox({iv:3,e:2.3},g).iv);
 const f=l=>{S.d={};l.forEach(k=>S.d[h-k]={q:1,c:0,a:0});return V.sequencia()};o.seq=[f([]),f([0]),f([1,2]),f([0,2,3]),f([0,2,4]),f([0,1,2,3,4,5,6,8]),f([2,3])];S.d={};return o});
assert.deepEqual(t.erro,[1,1]);assert.equal(t.mesmoDia,1);assert.deepEqual(t.d1,[2,7]);assert.deepEqual(t.d7,[3,30]);assert.equal(t.fim,0);assert.equal(t.err,0);assert(t.ord[0]<t.ord[1]&&t.ord[1]<t.ord[2]);assert(t.iv.every((v,i,a)=>!i||v>a[i-1]||v===60));console.log('memória',JSON.stringify(t));
// primeiro dia completo
await foto('01-hoje');await caber('hoje');await p.click('#comecar');await p.waitForSelector('#ve');await foto('02-cartao');
let k=0;while(await p.$('#ve')){await p.click('#ve');if(!k){await foto('03-cartao-resposta');await caber('cartao')}await p.click(`[data-g="${k===0?0:2}"]`);k++;assert(k<30)}assert.equal(k,9);
await p.click('#ok');await p.waitForSelector('#li');await foto('04-aula');await p.click('#li');await p.waitForTimeout(40);await p.click('#li');await p.waitForSelector('[data-o]');await foto('05-questao');
for(let i=0;i<10;i++){const c=await p.evaluate(()=>{const s=V.S.ss,q=D.questoes.find(q=>q.id===s.ids[s.i]);return[q.r,q.o?.length||2]});const certa=i%3!==1;await p.click(`[data-o="${certa?c[0]:(c[0]+1)%c[1]}"]`);await p.click('#rp');const tt=await p.textContent('.cm h2');assert.equal(tt.includes('acertou'),certa);await p.waitForTimeout(i<2?450:0);if(i<2)await foto(i?'07-errou':'06-acertou');await caber('questao '+i);if(i===3&&await p.$('#ch')){await p.click('#ch');assert(await p.$('.cm'))}await p.click('#nx');await p.waitForTimeout(20)}
await p.waitForSelector('main h1:has-text("Você acertou 7 de 10")');await foto('08-resultado');await caber('resultado');await p.click('#ok');await p.waitForTimeout(60);assert.match(await p.textContent('main h1'),/feito/);await foto('09-hoje-feito');
await p.reload();await p.waitForSelector('main h1');assert.match(await p.textContent('main h1'),/feito/,'progresso não ficou guardado');
await go('erros');assert.match(await p.textContent('main h1'),/4 erros/);await p.click('summary');await foto('10-erros');await caber('erros');
// dia seguinte
const am=await p.evaluate(()=>{const S=V.S;for(const x of Object.values(S.q))if(x.d)x.d--;for(const x of Object.values(S.c))x.d--;const h=V.diaN();S.d[h-1]=S.d[h];delete S.d[h];location.hash='hoje';V.render();return[document.querySelector('main').innerText,V.questoesDoDia().filter(i=>S.q[i]?.p).length,V.sequencia()]});assert.equal(am[1],4);assert.equal(am[2],1);assert.match(am[0],/4 erros para rever hoje/);await foto('11-dia-seguinte');
// simulado
for(const q of ['s1','s2']){await go('simulado');await caber('simulado');if(q==='s1')await foto('12-simulado');await p.click('#'+q);await p.waitForSelector('#rel');assert.equal(await p.evaluate(()=>new Set(V.S.ss.ids).size),40);for(let i=0;i<40;i++){if(i%4)await p.click('[data-o="0"]');if(i===6&&q==='s1'){await p.click('#gr');await foto('13-folha');await p.click('#fe')}if(i<39)await p.click('#qp')}
if(q==='s1'){await p.waitForTimeout(2100);await go('hoje');await caber('hoje c/ simulado');await p.click('#volta-s');await p.waitForSelector('#rel');assert.notEqual(await p.textContent('#rel'),'3:00:00')}
await p.click('#qp');assert.match(await p.textContent('#dlg'),/10 questões em branco/);await p.click('#dlg-sim');await p.waitForSelector('main h1:has-text("de 40")');const esp=await p.evaluate(()=>V.S.ss.ids.filter((i,k)=>k%4&&D.questoes.find(q=>q.id===i).r===0).length);assert.match(await p.textContent('main h1'),new RegExp(`acertou ${esp} de 40`));if(q==='s1')await foto('14-nota')}
// tempo acaba
await go('simulado');await p.click('#s2');await p.waitForSelector('#rel');await p.evaluate(()=>{V.S.ss.t=10799.5});await p.waitForSelector('text=O tempo acabou',{timeout:5000});
// todas as aulas, mapas e questoes, nos dois tamanhos de letra
await p.evaluate(()=>{V.S.aj.g='1'});
for(const g of ['','1'])
{await go('progresso');await p.evaluate(g=>{document.querySelectorAll('details').forEach(d=>d.open=true);document.querySelector(`[name=tl][value="${g}"]`).click()},g);
const rotas=await p.evaluate(()=>[...['hoje','estudar','treinar','progresso','mapas','simulado','erros'],...D.modulos.flatMap(m=>m.pg.map((_,i)=>`aula-${m.id}-${i}`)),...D.mapas.map((_,i)=>'mapa-'+i)]);
for(const r of rotas){await go(r);await caber((g?'grande ':'')+r)}
for(let i=0;i<432;i+=g?3:1){await p.evaluate(i=>{const q=D.questoes[i];V.S.ss={tipo:'t',ids:[q.id],nome:'x',i:0,r:{[q.id]:(q.r+1)%2}};location.hash='questao';V.render()},i);await caber((g?'grande ':'')+'q'+i)}}
await p.evaluate(()=>{V.S.aj.g='';location.hash='estudar'});await p.reload();await p.waitForTimeout(100);await foto('15-estudar');await go('mapa-10');await foto('16-mapa');await p.click('#me');await foto('17-mapa-memoria');await p.click('[data-x]');assert((await p.$$('.tapa')).length>0);await go('treinar');await foto('18-treinar');await go('progresso');await foto('19-progresso');
// codigo de troca de celular
const cod=await p.evaluate(()=>btoa(unescape(encodeURIComponent(JSON.stringify(V.S)))));await p.evaluate(()=>document.querySelectorAll('details').forEach(d=>d.open=true));await p.fill('#cod','xyz');await p.click('#rc');assert.match(await p.textContent('#cod-e'),/não está completo/);
await p.click('#ap');await p.click('#dlg-sim');await p.waitForTimeout(60);assert.equal(await p.evaluate(()=>Object.keys(V.S.q).length),0);await go('progresso');await p.evaluate(()=>document.querySelectorAll('details').forEach(d=>d.open=true));await p.fill('#cod',cod);await p.click('#rc');await p.click('#dlg-sim');await p.waitForTimeout(60);assert(await p.evaluate(()=>Object.keys(V.S.q).length)>50);
// escuro e computador
await p.emulateMedia({colorScheme:'dark'});for(const [r,f] of [['hoje','20-escuro-hoje'],['mapa-10','21-escuro-mapa'],['progresso','22-escuro-progresso'],['aula-matematica-3','23-escuro-aula']]){await go(r);await foto(f)}
await p.evaluate(()=>{V.S.ss={tipo:'t',ids:['penal-1'],nome:'x',i:0,r:{'penal-1':0}};location.hash='questao'});await p.waitForTimeout(50);await foto('24-escuro-questao');
await p.emulateMedia({colorScheme:'light'});await p.setViewportSize({width:1280,height:800});await go('hoje');await caber('pc');await foto('25-pc');
await b.close();srv.close();console.log(n+' telas medidas');if(er.length){console.log('ERROS',er.length);console.log([...new Set(er)].slice(0,30).join('\n'));process.exit(1)}console.log('tudo certo')})().catch(e=>{console.error(e);process.exit(1)})
