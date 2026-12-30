'use strict';
{
/* ---------- dados e memória ---------- */
const D=window.D,I=window.I,$=s=>document.querySelector(s),tela=$('#tela'),topo=$('#topo'),pe=$('#pe'),dlg=$('#dlg');
const QS=Object.fromEntries(D.questoes.map(q=>[q.id,q])),MOD=Object.fromEntries(D.modulos.map(m=>[m.id,m])),MATS=Object.keys(D.materias);
const MAPA_MOD=['crase','concordancia','pontuacao','regencia','pronomes','ortografia','informatica','penal','penal','administrativo','protecao','protecao','protecao','seguranca','seguranca','guarda','leis-resende','leis-resende','cidade'];
const CHAVE='vespera1',novo=()=>({v:1,at:0,q:{},c:{},a:{},d:{},sim:[],aj:{}});
let S=novo(),nuvem=null,tmNuvem;
const valido=x=>x&&typeof x==='object'&&x.v===1&&['q','c','a','d','aj'].every(k=>x[k]&&typeof x[k]==='object')&&Array.isArray(x.sim);
try{const x=JSON.parse(localStorage.getItem(CHAVE));if(valido(x))S=x}catch{}
const salvar=()=>{S.at=Date.now();try{localStorage.setItem(CHAVE,JSON.stringify(S))}catch{}
  if(nuvem){clearTimeout(tmNuvem);tmNuvem=setTimeout(mandar,window.CONTA?4000:1500)}};
let enviando=false,denovo=false;
const mandar=async()=>{if(enviando){denovo=true;return}enviando=true;clearTimeout(tmNuvem);try{await nuvem.set({at:S.at,s:JSON.stringify(S)})}catch{}enviando=false;if(denovo){denovo=false;mandar()}};
/* ---------- datas ---------- */
const diaN=(d=new Date())=>Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);
const deISO=s=>{const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(s||'');return m?Math.floor(Date.UTC(+m[1],m[2]-1,+m[3])/864e5):null};
const dataBR=n=>new Date(n*864e5).toLocaleDateString('pt-BR',{timeZone:'UTC',day:'2-digit',month:'2-digit'});
const reg=()=>S.d[diaN()]??={q:0,c:0,a:0};
const fez=n=>{const x=S.d[n];return!!x&&x.q+x.c+x.a>0};
/* sequência com uma folga a cada 7 dias */
const sequencia=(h=diaN())=>{let n=fez(h)?1:0,folga=-99,i=1;for(;;i++){if(fez(h-i))n++;else if(i-folga>=7&&fez(h-i-1))folga=i;else break}return n};
/* ---------- utilidades ---------- */
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const ic=n=>`<svg class="ic" viewBox="0 0 256 256" aria-hidden="true">${I[n]}</svg>`;
const fg=(i,t)=>`<i class="fg" aria-hidden="true" style="--x:${i%15};--y:${i/15|0}${t?`;--t:${t}`:''}"></i>`;
const pl=(n,a,b)=>`${n} ${n===1?a:b}`;
const mist=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const ir=h=>{if(location.hash==='#'+h)render();else location.hash=h};
const LOGO='<span class="lg" role="img" aria-label="Véspera">v<span class="ac">e</span>spera</span>';
const falar=t=>{$('#fala').textContent='';setTimeout(()=>$('#fala').textContent=t,50)};
const perguntar=(t,p,sim,fn,nao='Voltar')=>{dlg.innerHTML=`<h2 id="dlg-t">${t}</h2><p>${p}</p><div class="linha-bt"><button class="bt" id="dlg-sim">${sim}</button><button class="bt v" id="dlg-nao">${nao}</button></div>`;dlg.showModal();$('#dlg-sim').onclick=()=>{dlg.close();fn()};$('#dlg-nao').onclick=()=>dlg.close()};
/* ---------- questões: memória de erros em 1, 7 e 30 dias ---------- */
const PASSO=[1,7,30];
const anotar=(id,r,chute=false,dia=diaN())=>{const q=QS[id],x=S.q[id]??={a:0,e:0,p:0,d:0,u:0},ok=r===q.r;
  ok?x.a++:x.e++;x.u=ok?1:0;x.t=dia;
  if(!ok){x.p=1;x.d=dia+1}
  else if(x.p&&dia>=x.d){x.p++;if(x.p>3){x.p=0;x.d=0}else x.d=dia+PASSO[x.p-1]}
  return ok};
const chutou=id=>{const x=S.q[id];x.p=1;x.d=diaN()+1;salvar()};
const erros=()=>Object.keys(S.q).filter(i=>QS[i]&&S.q[i].p>0);
const errosHoje=()=>erros().filter(i=>S.q[i].d<=diaN());
const banco=D.questoes.filter(q=>!q.id.startsWith('sim-'));
/* ---------- cartões: repetição espaçada ---------- */
const prox=(x,g)=>{const iv=x?.iv||0,e=x?.e||2.3;
  if(g===0)return{iv:0,e:Math.max(1.4,e-.2)};
  if(!iv)return{iv:[0,1,3,6][g],e};
  const n=[0,Math.max(iv+1,iv*1.25),Math.max(iv+2,iv*e),Math.max(iv+4,iv*e*1.35)][g];
  return{iv:Math.min(60,Math.round(n)),e:Math.min(2.8,Math.max(1.4,e+[0,-.1,0,.1][g]))}};
const cDue=()=>D.cartoes.filter(c=>S.c[c.id]&&S.c[c.id].d<=diaN()).map(c=>c.id);
const cNovos=()=>{const n=Math.max(0,8-(S.d[diaN()]?.cn||0));return D.cartoes.filter(c=>!S.c[c.id]).slice(0,n).map(c=>c.id)};
/* ---------- estudo do dia ---------- */
const PORT=D.modulos.filter(m=>m.m==='por'),RESTO=D.modulos.filter(m=>m.m!=='por');
const lidas=id=>S.a[id]||[];
const feitoM=m=>lidas(m.id).length>=m.pg.length;
const proxPg=(ms,pular=[])=>{for(const m of ms)for(let i=0;i<m.pg.length;i++){const k=m.id+':'+i;if(!lidas(m.id).includes(i)&&!pular.includes(k))return k}};
const plano=()=>{const r=reg();if(!r.au){const a=proxPg(PORT),b=proxPg(RESTO),l=[a,b].filter(Boolean);if(l.length===1){const c=proxPg(a?PORT:RESTO,l);if(c)l.push(c)}r.au=l}return r};
const pgLida=k=>{const[m,i]=k.split(':');return lidas(m).includes(+i)};
const passos=()=>{const r=plano(),nc=cDue().length+cNovos().length,falta=r.au.filter(k=>!pgLida(k)),mods=[...new Set(r.au.map(k=>MOD[k.split(':')[0]].nome))];
  return[{id:'c',n:'Cartões',s:nc?pl(nc,'cartão para lembrar','cartões para lembrar'):'Em dia',ok:!nc||!!r.fc},
  {id:'a',n:'Aula',s:r.au.length?mods.join(' e '):'Você já leu todas as aulas',ok:!falta.length},
  {id:'q',n:'Questões',s:'10 questões, com comentário na hora',ok:!!r.fq}]};
const questoesDoDia=()=>{const r=plano(),mods=r.au.map(k=>k.split(':')[0]),out=errosHoje().slice(0,4),tem=i=>out.includes(i);
  const por=(f,n)=>{for(const q of mist(banco.filter(f))){if(n<=0||out.length>=10)break;if(!tem(q.id)){out.push(q.id);n--}}};
  const nova=q=>!S.q[q.id],mats=new Set(D.modulos.filter(m=>lidas(m.id).length).map(m=>m.m));
  for(const m of new Set(mods))por(q=>nova(q)&&q.id.replace(/-\d+$/,'')===m,3);por(q=>nova(q)&&mats.has(q.m),10);por(nova,10);
  if(out.length<10)for(const q of [...banco].sort((a,b)=>(S.q[a.id]?.t||0)-(S.q[b.id]?.t||0))){if(out.length>=10)break;if(!tem(q.id))out.push(q.id)}
  return mist(out)};
const fazer=id=>{if(id==='c')cartoes(true);else if(id==='a'){const r=plano(),k=r.au.find(k=>!pgLida(k))||r.au[0];ir(k?'aula-'+k.replace(':','-'):'estudar')}else treinar(questoesDoDia(),'Questões de hoje',true)};
const treinar=(ids,nome,dia=false)=>{if(!ids.length)return;S.ss={tipo:'t',ids,nome,dia,i:0,r:{}};salvar();ir('questao')};
const cartoes=dia=>{const ids=[...cDue(),...cNovos()];S.cs={ids:ids.length?ids:mist(D.cartoes.filter(c=>S.c[c.id])).slice(0,10).map(c=>c.id),i:0,v:false,extra:!ids.length,dia};if(!S.cs.ids.length)return;salvar();ir('cartao')};
/* ---------- telas ---------- */
const ABAS=[['hoje','Hoje','calendar-check'],['estudar','Estudar','book-open-text'],['treinar','Treinar','pencil-line'],['progresso','Progresso','list-checks']];
const dentro=(titulo,volta,dir='')=>{document.body.classList.add('dentro');topo.innerHTML=`<button class="bt-i" id="volta" aria-label="Sair desta tela">${ic(volta[1]||'arrow-left')}</button>${titulo}${dir}`;$('#volta').onclick=()=>ir(volta[0])};
const T={};
T.hoje=()=>{const ps=passos(),f=ps.find(p=>!p.ok),n=ps.filter(p=>!p.ok).length,h=diaN(),sq=sequencia(),sem=(new Date().getDay()+6)%7,pv=deISO(S.aj.prova),eh=errosHoje().length;
  salvar();topo.innerHTML=LOGO+`<p class="num">${sq?pl(sq,'dia seguido','dias seguidos'):'Guarda Municipal de Resende'}</p>`;
  const meio=S.ss&&S.ss.tipo==='s';
  tela.innerHTML=`<section class="hoje"><h1 tabindex="-1">${n===3?'Seu estudo de hoje':n?(n===1?'Falta 1 passo hoje':`Faltam ${n} passos hoje`):'Estudo de hoje feito'}</h1>
  <ol>${ps.map(p=>`<li><button data-p="${p.id}"><span class="b${p.ok?' ok':''}">${p.ok?ic('check'):''}</span><span><strong>${p.n}<span class="so">${p.ok?', feito':', a fazer'}</span></strong><small>${p.s}</small></span></button></li>`).join('')}</ol>
  ${f?`<button class="bt am" id="comecar">${n===3?'Começar':'Continuar'}</button>`:`<button class="bt am" id="mais">Fazer mais 10 questões</button>`}</section>
  <section aria-labelledby="hs"><h2 id="hs">Sua semana</h2><ol class="semana">${['seg','ter','qua','qui','sex','sáb','dom'].map((d,i)=>{const k=h-sem+i,ok=fez(k);return`<li class="${i===sem?'hj':i>sem?'fut':''}"><span class="b${ok?' ok':''}">${ok?ic('check'):''}</span><span>${d}<span class="so">${ok?', estudou':i>sem?'':', sem estudo'}</span></span></li>`}).join('')}</ol>
  <p class="sua" style="margin-top:.8rem">Um dia de folga por semana não quebra a sequência.</p></section>
  <ul class="lista">${meio?`<li><button class="li" id="volta-s">${ic('timer')}<span><strong>Continuar o simulado</strong><small>${Object.keys(S.ss.r).length} de ${S.ss.ids.length} respondidas</small></span>${ic('caret-right')}</button></li>`:''}
  ${eh?`<li><a href="#erros">${ic('notebook')}<span><strong>${pl(eh,'erro para rever hoje','erros para rever hoje')}</strong><small>Caderno de erros</small></span>${ic('caret-right')}</a></li>`:''}
  <li><button class="li" id="prova">${ic('exam')}<span><strong>${pv!==null&&pv>=h?(pv===h?'A prova é hoje':`${pv-h===1?'Falta 1 dia':`Faltam ${pv-h} dias`} para a prova`):'Marcar a data da prova'}</strong><small>${pv!==null&&pv>=h?'Toque para mudar a data':'Marque quando o edital sair'}</small></span>${ic('caret-right')}</button></li></ul>`;
  tela.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>fazer(b.dataset.p));
  if(f)$('#comecar').onclick=()=>fazer(f.id);else $('#mais').onclick=()=>treinar(questoesDoDia(),'Mais 10 questões');
  if(meio)$('#volta-s').onclick=()=>ir('questao');
  $('#prova').onclick=()=>{dlg.innerHTML=`<h2 id="dlg-t">Data da prova</h2><div class="cp" style="margin-top:1rem"><label for="dt">Dia da prova</label><input type="date" id="dt" value="${esc(S.aj.prova||'')}"></div><div class="linha-bt"><button class="bt" id="dt-ok">Salvar data</button><button class="bt v" id="dt-no">Limpar</button></div>`;dlg.showModal();$('#dt-ok').onclick=()=>{S.aj.prova=$('#dt').value;salvar();dlg.close();render()};$('#dt-no').onclick=()=>{delete S.aj.prova;salvar();dlg.close();render()}}};
T.estudar=()=>{topo.innerHTML=LOGO;
  const li=m=>{const l=lidas(m.id).length;return`<li><a href="#aula-${m.id}-${Math.max(0,m.pg.findIndex((_,i)=>!lidas(m.id).includes(i)))}"><span class="b${feitoM(m)?' ok':''}">${feitoM(m)?ic('check'):''}</span><span><strong>${m.nome}</strong><small>${feitoM(m)?'Lida':l?`${l} de ${pl(m.pg.length,'página','páginas')}`:pl(m.pg.length,'página','páginas')}</small></span>${ic('caret-right')}</a></li>`};
  const g=[['Português',PORT],['Resende e a Guarda',RESTO.filter(m=>['res','cid','gua'].includes(m.m))],['Leis e Direito',RESTO.filter(m=>['esp','pen','con','adm'].includes(m.m))],['Matemática e Informática',RESTO.filter(m=>['mat','inf'].includes(m.m))]];
  tela.innerHTML=`<h1 tabindex="-1">Estudar</h1><ul class="lista"><li><a href="#mapas">${ic('tree-structure')}<span><strong>Mapas mentais</strong><small>${D.mapas.length} mapas, com modo de memória</small></span>${ic('caret-right')}</a></li></ul>`+g.map(([t,l])=>`<section><h2 style="margin-bottom:.7rem">${t}</h2><ul class="lista">${l.map(li).join('')}</ul></section>`).join('')};
T.aula=(id,n)=>{const m=MOD[id];if(!m)return ir('estudar');n=Math.min(Math.max(0,+n||0),m.pg.length-1);const[t,h]=m.pg[n],ult=n===m.pg.length-1,qs=banco.filter(q=>q.id.startsWith(id+'-')),mp=D.mapas.map((x,i)=>[x,i]).filter(([,i])=>MAPA_MOD[i]===id);
  dentro(`<p style="flex:1">${m.nome}</p>`,['estudar'],`<span class="num" aria-label="Página ${n+1} de ${m.pg.length}">${n+1}/${m.pg.length}</span>`);
  tela.innerHTML=`<article class="cab" style="gap:1.2rem"><h1 tabindex="-1">${t}</h1><div class="aula">${h.replace(/<(\/?)h3/g,"<$1h2")}</div></article>${ult?`<ul class="lista"><li><button class="li" id="qz">${ic('pencil-line')}<span><strong>Treinar esta aula</strong><small>${qs.length} questões</small></span>${ic('caret-right')}</button></li>${mp.map(([x,i])=>`<li><a href="#mapa-${i}">${ic('tree-structure')}<span><strong>Mapa: ${x.t}</strong><small>Para fixar</small></span>${ic('caret-right')}</a></li>`).join('')}</ul>`:''}`;
  tela.querySelectorAll('.aula table').forEach(t=>{const d=document.createElement('div');d.className='rolar';t.replaceWith(d);d.append(t)});
  const r=plano(),k=id+':'+n,doDia=r.au.includes(k)&&!pgLida(k),outra=r.au.find(x=>x!==k&&!pgLida(x));
  pe.innerHTML=`<div>${n?`<button class="bt v" id="ant" aria-label="Página anterior">${ic('arrow-left')}</button>`:''}<button class="bt t" id="li">${doDia?(outra?'Li, ir para a próxima aula':'Li, ir para as questões'):ult?'Terminei esta aula':'Li, próxima página'}</button></div>`;
  if(n)$('#ant').onclick=()=>ir(`aula-${id}-${n-1}`);
  if(ult)$('#qz').onclick=()=>treinar(qs.map(q=>q.id),m.nome);
  $('#li').onclick=()=>{if(!pgLida(k)){(S.a[id]??=[]).push(n);reg().a++;salvar()}
    if(doDia){if(outra)ir('aula-'+outra.replace(':','-'));else if(!reg().fq)fazer('q');else ir('hoje')}else ir(ult?'estudar':`aula-${id}-${n+1}`)}};
T.mapas=()=>{dentro('<p style="flex:1">Mapas mentais</p>',['estudar']);tela.innerHTML=`<h1 tabindex="-1">Mapas mentais</h1><ul class="lista">${D.mapas.map((m,i)=>`<li><a href="#mapa-${i}">${fg(m.f,'2.6rem')}<span><strong>${m.t}</strong><small>${m.r.slice(0,3).map(r=>r[0]).join(', ')}</small></span>${ic('caret-right')}</a></li>`).join('')}</ul>`};
let memo=false;
T.mapa=i=>{const m=D.mapas[i=+i];if(!m)return ir('mapas');dentro(`<p style="flex:1">Mapa mental</p>`,['mapas']);
  tela.innerHTML=`<div class="mm"><div class="miolo">${fg(m.f,'4.2rem')}<h1 tabindex="-1">${m.t}</h1></div><ul class="ramos">${m.r.map(([t,c,f,ls])=>`<li class="ramo" style="--cor:${c}"><span class="selo">${fg(f)}</span><div class="cx"><h2>${t}</h2><ul>${ls.map(([g,x])=>`<li>${memo?`<button data-x="${esc(x)}">${fg(g,'1.8rem')}<span class="tapa"></span><span class="so">Mostrar resposta</span></button>`:`${fg(g,'1.8rem')}<span>${x}</span>`}</li>`).join('')}</ul></div></li>`).join('')}</ul></div>`;
  tela.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{const s=document.createElement('span');s.innerHTML=b.dataset.x;s.tabIndex=-1;const p=b.parentElement;p.replaceChildren(b.firstElementChild,s);s.focus({preventScroll:true})});
  pe.innerHTML=`<div><button class="bt t" id="me">${ic(memo?'eye':'eye-slash')}${memo?'Mostrar tudo':'Testar a memória'}</button>${i<D.mapas.length-1?`<a class="bt v" href="#mapa-${i+1}">Próximo</a>`:''}</div>`;
  $('#me').onclick=()=>{memo=!memo;T.mapa(i);if(memo)falar('Respostas escondidas. Toque em cada linha para conferir.')}};
const Fil={q:'10',t:'nova'};
T.treinar=()=>{topo.innerHTML=LOGO;const er=erros().length,nc=cDue().length+cNovos().length,vistos=Object.keys(S.c).length;
  tela.innerHTML=`<h1 tabindex="-1">Treinar</h1><ul class="lista">
  <li><button class="li" id="ct">${ic('cards')}<span><strong>Cartões</strong><small>${nc?`${nc} para hoje`:vistos?'Em dia. Toque para um treino extra':''}</small></span>${ic('caret-right')}</button></li>
  <li><a href="#erros">${ic('notebook')}<span><strong>Caderno de erros</strong><small>${er?`${pl(er,'questão guardada','questões guardadas')}`:'O que você errar vem para cá sozinho'}</small></span>${ic('caret-right')}</a></li>
  <li><a href="#simulado">${ic('timer')}<span><strong>Simulado</strong><small>40 questões, 3 horas, com relógio</small></span>${ic('caret-right')}</a></li></ul>
  <section class="cab" style="gap:1.1rem"><h2>Questões por matéria</h2>
  <fieldset class="seg"><legend>Quantas</legend>${[['10','10'],['20','20'],['999','Todas']].map(([v,t])=>`<label><input type="radio" name="fq" value="${v}"${Fil.q===v?' checked':''}><span>${t}</span></label>`).join('')}</fieldset>
  <fieldset class="seg"><legend>Quais</legend>${[['nova','Novas'],['erro','Que errei'],['tudo','Misturadas']].map(([v,t])=>`<label><input type="radio" name="ft" value="${v}"${Fil.t===v?' checked':''}><span>${t}</span></label>`).join('')}</fieldset>
  <ul class="lista" id="lm"></ul></section>`;
  const pega=m=>banco.filter(q=>(m==='*'||q.m===m)&&(Fil.t==='tudo'||(Fil.t==='nova'?!S.q[q.id]:S.q[q.id]?.p>0)));
  const lista=()=>{$('#lm').innerHTML=[['*','Todas as matérias'],...Object.entries(D.materias)].map(([k,n])=>{const c=pega(k).length;return`<li><button class="li" data-m="${k}"${c?'':' disabled'}><span><strong>${n}</strong><small>${c?pl(c,'questão','questões'):Fil.t==='nova'?'Você já fez todas':'Nenhuma aqui'}</small></span>${c?ic('caret-right'):''}</button></li>`}).join('');
    document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>treinar(mist(pega(b.dataset.m)).slice(0,+Fil.q).map(q=>q.id),b.dataset.m==='*'?'Todas as matérias':D.materias[b.dataset.m]))};
  lista();tela.querySelectorAll('[name=fq]').forEach(x=>x.onchange=()=>Fil.q=x.value);tela.querySelectorAll('[name=ft]').forEach(x=>x.onchange=()=>{Fil.t=x.value;lista()});
  $('#ct').onclick=()=>cartoes(false)};
const letra=(q,i)=>q.o?'ABCDE'[i]:i?'E':'C',opcoes=q=>q.o||['Certo','Errado'];
const itemErro=(id,ex='')=>{const q=QS[id];return`<li><details><summary>${q.e}</summary><div>${q.t?`<div class="aula aviso">${q.t}</div>`:''}<p><strong>Resposta: ${q.o?letra(q,q.r)+'. ':''}${opcoes(q)[q.r]}</strong></p><p>${q.c}</p>${ex}</div></details></li>`};
T.erros=()=>{const e=erros().sort((a,b)=>S.q[a].d-S.q[b].d),h=errosHoje();dentro('<p style="flex:1">Caderno de erros</p>',['treinar']);
  tela.innerHTML=`<div class="cab"><h1 tabindex="-1">${e.length?pl(e.length,'erro para vencer','erros para vencer'):'Nenhum erro guardado'}</h1><p class="sua">${e.length?'Cada questão volta em 1, 7 e 30 dias. Acertou nas três vezes, ela sai daqui.':'Quando errar uma questão, ou marcar que chutou, ela aparece aqui com o comentário.'}</p></div>${e.length?`<ul class="lista er">${e.map(i=>itemErro(i,`<p class="sua">${D.materias[QS[i].m]}. ${S.q[i].d<=diaN()?'Rever hoje':'Volta em '+dataBR(S.q[i].d)}.</p>`)).join('')}</ul>`:`<a class="bt" href="#treinar" style="justify-self:start">Escolher questões</a>`}`;
  if(e.length){pe.innerHTML=`<div><button class="bt t" id="re">${h.length?`Refazer ${pl(h.length,'questão','questões')} de hoje`:'Refazer todas agora'}</button></div>`;$('#re').onclick=()=>treinar(mist(h.length?h:e),'Caderno de erros')}};
/* ---------- questão e simulado ---------- */
const tempo=s=>`${s/3600|0}:${String((s%3600)/60|0).padStart(2,'0')}:${String(s%60|0).padStart(2,'0')}`;
const LIM=3*3600;
let relogio;
const sair=()=>{const s=S.ss;if(s?.tipo==='s')return'treinar';return s?.dia?'hoje':'treinar'};
T.questao=()=>{const s=S.ss;if(!s||!s.ids.every(i=>QS[i]))return ir('treinar');if(s.i>=s.ids.length)return ir('resultado');
  const id=s.ids[s.i],q=QS[id],sim=s.tipo==='s',dada=s.r[id],resp=!sim&&dada!==undefined,ops=opcoes(q);
  dentro(sim?`<p class="num" style="flex:1;text-align:center" id="rel" role="timer">${tempo(LIM-s.t)}</p>`:`<span class="trilho" role="progressbar" aria-label="Questões feitas" aria-valuemin="0" aria-valuemax="${s.ids.length}" aria-valuenow="${s.i}"><i style="width:${(s.i+(resp?1:0))/s.ids.length*100}%"></i></span>`,[sair(),'x'],sim?`<button class="bt-i" id="gr" aria-label="Abrir folha de respostas">${ic('grid-nine')}</button>`:`<span class="num">${s.i+1}/${s.ids.length}</span>`);
  tela.innerHTML=`<p class="sua" style="margin-bottom:-1.2rem">${sim?`Questão ${s.i+1} de ${s.ids.length}. `:''}${D.materias[q.m]}</p>${q.t?`<details class="apoio" open><summary>Texto de apoio</summary><div>${q.t}</div></details>`:''}<h1 class="enun" tabindex="-1">${q.e}</h1>
  <div class="ops" role="group" aria-label="Alternativas">${ops.map((o,i)=>{const c=resp?(i===q.r?' certa':i===dada?' errada':''):'';return`<button class="op${c}" data-o="${i}" ${resp?'disabled':`aria-pressed="${(sim?dada:s.sel)===i}"`}><span class="b">${resp&&i===q.r?ic('check'):resp&&i===dada?ic('x'):letra(q,i)}</span><span>${o}${resp&&i===q.r?'<span class="so"> (resposta certa)</span>':''}</span></button>`}).join('')}</div>
  ${resp?`<section class="cm"><h2 class="${dada===q.r?'ok':'no'}">${dada===q.r?'Você acertou':`A resposta é ${q.o?letra(q,q.r):ops[q.r]}`}</h2><p>${q.c}</p><p class="sua" style="font-family:Gabarito" id="nt">${dada!==q.r?'Foi para o caderno de erros. Volta amanhã.':s.ch===id?'Guardada no caderno de erros. Volta amanhã.':''}</p></section>`:''}`;
  const pos=()=>{const y=scrollY;render(false);scrollTo(0,y)};
  tela.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{const o=+b.dataset.o;if(sim){if(s.r[id]===o)delete s.r[id];else s.r[id]=o}else s.sel=o;salvar();const y=scrollY;T.questao();scrollTo(0,y);tela.querySelector(`[data-o="${o}"]`).focus({preventScroll:true})});
  if(sim){const ult=s.i===s.ids.length-1;pe.innerHTML=`<div>${s.i?`<button class="bt v" id="qa" aria-label="Questão anterior">${ic('arrow-left')}</button>`:''}<button class="bt t" id="qp">${ult?'Entregar a prova':dada===undefined?'Deixar em branco e seguir':'Próxima questão'}</button></div>`;
    if(s.i)$('#qa').onclick=()=>{s.i--;salvar();render()};$('#qp').onclick=()=>{if(ult)entregar();else{s.i++;salvar();render()}};$('#gr').onclick=folha;marcar()}
  else if(!resp){pe.innerHTML=`<div><button class="bt t" id="rp" ${s.sel===undefined?'disabled':''}>Responder</button></div>`;$('#rp').onclick=()=>{s.r[id]=s.sel;delete s.sel;const ok=anotar(id,s.r[id]);reg().q++;salvar();pos();falar(ok?'Você acertou.':'Resposta errada.');tela.querySelector('.cm').scrollIntoView({block:'end',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}}
  else{pe.innerHTML=`<div>${dada===q.r&&s.ch!==id&&!S.q[id]?.p?'<button class="bt v" id="ch">Chutei</button>':''}<button class="bt t" id="nx">${s.i===s.ids.length-1?'Ver resultado':'Próxima questão'}</button></div>`;
    if($('#ch'))$('#ch').onclick=()=>{chutou(id);s.ch=id;salvar();pos();falar('Guardada no caderno de erros.')};
    $('#nx').onclick=()=>{s.i++;if(s.i>=s.ids.length&&s.dia)reg().fq=1;salvar();s.i>=s.ids.length?ir('resultado'):render()}}};
const marcar=()=>{clearInterval(relogio);let ant=Date.now();relogio=setInterval(()=>{const s=S.ss,ag=Date.now();if(s?.tipo!=='s'||location.hash!=='#questao'||document.hidden){ant=ag;return}
  s.t+=Math.min(5,(ag-ant)/1000);ant=ag;const r=$('#rel');if(r)r.textContent=tempo(Math.max(0,LIM-s.t));if((s.t|0)%10===0)salvar();if(s.t>=LIM)fechar(true)},1000)};
const folha=()=>{const s=S.ss,n=Object.keys(s.r).length;dlg.innerHTML=`<h2 id="dlg-t">Folha de respostas</h2><p class="sua">${n} de ${s.ids.length} respondidas</p><div class="grade">${s.ids.map((i,k)=>`<button data-k="${k}" class="num${s.r[i]!==undefined?' f':''}" ${k===s.i?'aria-current="true"':''} aria-label="Questão ${k+1}, ${s.r[i]!==undefined?'respondida':'em branco'}">${k+1}</button>`).join('')}</div><div class="linha-bt"><button class="bt" id="en">Entregar a prova</button><button class="bt v" id="fe">Voltar à questão</button></div>`;dlg.showModal();dlg.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{s.i=+b.dataset.k;salvar();dlg.close();render()});$('#en').onclick=()=>{dlg.close();entregar()};$('#fe').onclick=()=>dlg.close()};
const entregar=()=>{const b=S.ss.ids.length-Object.keys(S.ss.r).length;perguntar('Entregar a prova?',b?`Você deixou ${pl(b,'questão em branco','questões em branco')}. Elas contam como erradas.`:'Você respondeu tudo. Depois de entregar, não dá para mudar.','Entregar',()=>fechar())};
const fechar=(fim=false)=>{clearInterval(relogio);if(dlg.open)dlg.close();const s=S.ss,m={};let ok=0;for(const id of s.ids){const q=QS[id],r=s.r[id],x=m[q.m]??=[0,0];x[1]++;if(r!==undefined){const c=anotar(id,r);reg().q++;if(c){ok++;x[0]++}}else{const e=S.q[id]??={a:0,e:0,p:0,d:0,u:0};e.p=1;e.d=diaN()+1;e.u=0;e.t=diaN()}}
  S.sim.push({d:diaN(),n:s.nome,ok,tot:s.ids.length,t:Math.round(s.t),m});s.i=s.ids.length;s.fim=fim;s.tipo='f';salvar();ir('resultado')};
const COTA=[['por',10],['mat',10],['res',8],['cid',2],['gua',7],['con',3]];
T.simulado=()=>{dentro('<p style="flex:1">Simulado</p>',['treinar']);const meio=S.ss?.tipo==='s';
  tela.innerHTML=`<div class="cab"><h1 tabindex="-1">40 questões em 3 horas</h1><p>O comentário só aparece no fim, como na prova. Se precisar sair, o relógio para e a prova fica guardada.</p></div>
  <ul class="lista">${meio?`<li><button class="li" id="sc">${ic('arrow-right')}<span><strong>Continuar a prova</strong><small>${Object.keys(S.ss.r).length} de 40 respondidas, restam ${tempo(Math.max(0,LIM-S.ss.t))}</small></span>${ic('caret-right')}</button></li>`:''}
  <li><button class="li" id="s1">${ic('exam')}<span><strong>Prova 1</strong><small>40 questões que só aparecem aqui</small></span>${ic('caret-right')}</button></li>
  <li><button class="li" id="s2">${ic('arrow-counter-clockwise')}<span><strong>Prova sorteada</strong><small>Uma prova diferente a cada vez, com questões do banco</small></span>${ic('caret-right')}</button></li></ul>
  <div class="aviso"><p><strong>O edital de Resende ainda não saiu.</strong> O formato segue o que a banca IGECS anunciou para a Guarda Municipal de Monte Mor (SP). A divisão por matéria é nossa.</p></div>
  ${S.sim.length?`<section><h2 style="margin-bottom:.7rem">Provas feitas</h2><ul class="lista">${[...S.sim].reverse().slice(0,10).map(x=>`<li><div class="li" style="display:flex;justify-content:space-between;padding:.85rem 0"><span>${esc(x.n)}<small>${dataBR(x.d)}, em ${tempo(x.t)}</small></span><strong class="num">${x.ok} de ${x.tot}</strong></div></li>`).join('')}</ul></section>`:''}`;
  const ini=(ids,n)=>{const f=()=>{S.ss={tipo:'s',ids,nome:n,i:0,r:{},t:0};salvar();ir('questao')};meio?perguntar('Começar outra prova?','A prova que está no meio será apagada.','Começar outra',f):f()};
  if(meio)$('#sc').onclick=()=>ir('questao');
  $('#s1').onclick=()=>ini(D.questoes.filter(q=>q.id.startsWith('sim-')).map(q=>q.id),'Prova 1');
  $('#s2').onclick=()=>ini(COTA.flatMap(([m,n])=>mist(banco.filter(q=>q.m===m&&q.o?.length===4)).slice(0,n)).map(q=>q.id),'Prova sorteada')};
T.resultado=()=>{const s=S.ss;if(!s||s.i<s.ids.length)return ir('treinar');const sim=s.tipo==='f',m={};let ok=0;const er=[];for(const id of s.ids){const q=QS[id],x=m[q.m]??=[0,0];x[1]++;if(s.r[id]===q.r){ok++;x[0]++}else er.push(id)}
  const p=passos().find(p=>!p.ok);dentro(`<p style="flex:1">${esc(s.nome)}</p>`,[sair(),'x']);
  tela.innerHTML=`<div class="cab"><h1 tabindex="-1" class="num">Você acertou ${ok} de ${s.ids.length}</h1>${s.fim?'<p>O tempo acabou e a prova foi entregue.</p>':''}${sim?`<p class="sua">Tempo de prova: ${tempo(S.sim.at(-1)?.t||0)}</p>`:''}</div>
  <section style="display:grid;gap:1rem">${Object.entries(m).map(([k,[a,t]])=>`<div><div style="display:flex;justify-content:space-between;gap:1rem"><strong>${D.materias[k]}</strong><span class="num">${a} de ${t}</span></div><div class="barra"><i style="width:${a/t*100}%"></i></div></div>`).join('')}</section>
  ${er.length?`<section><h2 style="margin-bottom:.7rem">Reveja o que errou</h2><ul class="lista er">${er.map(i=>itemErro(i)).join('')}</ul></section>`:'<p>Nenhum erro desta vez.</p>'}`;
  pe.innerHTML=`<div><button class="bt t" id="ok">${s.dia&&p?`Continuar: ${p.n}`:'Concluir'}</button></div>`;$('#ok').onclick=()=>s.dia&&p?fazer(p.id):ir(sair())};
/* ---------- cartões ---------- */
T.cartao=()=>{const s=S.cs;if(!s)return ir('treinar');const fim=s.i>=s.ids.length,volta=s.dia?'hoje':'treinar';
  if(fim){const p=s.dia&&passos().find(p=>!p.ok);dentro('<p style="flex:1">Cartões</p>',[volta,'x']);tela.innerHTML=`<div class="cab"><h1 tabindex="-1">Cartões em dia</h1><p>Cada um volta na data certa: os difíceis antes, os fáceis depois.</p></div>`;pe.innerHTML=`<div><button class="bt t" id="ok">${p?`Continuar: ${p.n}`:'Concluir'}</button></div>`;$('#ok').onclick=()=>p?fazer(p.id):ir(volta);return}
  const c=D.cartoes.find(c=>c.id===s.ids[s.i]),x=S.c[c.id],tot=s.ids.length;
  dentro(`<span class="trilho" role="progressbar" aria-label="Cartões feitos" aria-valuemin="0" aria-valuemax="${tot}" aria-valuenow="${s.i}"><i style="width:${s.i/tot*100}%"></i></span>`,[volta,'x'],`<span class="num">${s.i+1}/${tot}</span>`);
  tela.innerHTML=`<p class="sua" style="margin-bottom:-1.2rem">${c.m}</p><div class="cartao"><h1 tabindex="-1">${c.f}</h1>${s.v?`<div class="vv" tabindex="-1">${c.v}</div>`:''}</div>${s.v?'<p class="sua">Você lembrou antes de ver?</p>':'<p class="sua">Responda em voz alta ou de cabeça. Depois confira.</p>'}`;
  if(!s.v){pe.innerHTML='<div><button class="bt t" id="ve">Ver resposta</button></div>';$('#ve').onclick=()=>{s.v=true;salvar();render(false);tela.querySelector('.vv').focus()};return}
  const di=n=>n===0?'já, já':n===1?'amanhã':`${n} dias`;
  pe.innerHTML=`<div class="notas">${['Errei','Difícil','Lembrei','Fácil'].map((t,g)=>`<button data-g="${g}">${t}<small>${s.extra?(g?'&nbsp;':'de novo'):di(prox(x,g).iv)}</small></button>`).join('')}</div>`;
  pe.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{const g=+b.dataset.g,r=reg();if(!s.extra){if(!x)r.cn=(r.cn||0)+1;const n=prox(x,g);S.c[c.id]={...n,d:diaN()+n.iv}}
    r.c++;if(g===0)s.ids.push(c.id);s.i++;s.v=false;if(s.i>=s.ids.length)r.fc=1;salvar();render()})};
/* ---------- progresso ---------- */
T.progresso=()=>{topo.innerHTML=LOGO;const rs=Object.entries(S.q).filter(([i])=>QS[i]),n=rs.length,ok=rs.filter(([,x])=>x.u).length;
  const pm=MATS.map(m=>{const qs=D.questoes.filter(q=>q.m===m),f=qs.filter(q=>S.q[q.id]);return{m,qs,f:f.length,ok:f.filter(q=>S.q[q.id].u).length}});
  const fr=pm.filter(x=>x.f>=8&&x.ok/x.f<.7).sort((a,b)=>a.ok/a.f-b.ok/b.f)[0];
  tela.innerHTML=`<div class="cab"><h1 tabindex="-1">${n?`${n} de ${D.questoes.length} questões na folha`:'Sua folha de respostas'}</h1><p>${n?`Você acertou ${Math.round(ok/n*100)}% na última tentativa de cada uma.`:'Cada bolinha é uma questão. Ela é preenchida quando você responde.'}</p></div>
  ${fr?`<div class="aviso cab" style="gap:.8rem"><p><strong>Reforce ${D.materias[fr.m]}.</strong> Você acertou ${fr.ok} de ${fr.f}.</p><button class="bt" id="rf" style="justify-self:start">Treinar 10 questões</button></div>`:''}
  <section class="folha"><p class="leg bol" style="gap:.4rem 1.1rem"><span><i class="a"></i>Acertou</span><span><i class="e"></i>Errou</span><span><i></i>Falta fazer</span></p>${pm.map(x=>`<div><h2>${D.materias[x.m]}<span class="num">${x.f?`${x.ok} de ${x.f} certas`:`${x.qs.length} questões`}</span></h2><div class="bol" role="img" aria-label="${x.ok} certas, ${x.f-x.ok} erradas, ${x.qs.length-x.f} por fazer">${x.qs.map(q=>{const r=S.q[q.id];return`<i${r?` class="${r.u?'a':'e'}"`:''}></i>`}).join('')}</div></div>`).join('')}</section>
  <div><details class="mais"><summary>Ajustes</summary><div><fieldset class="seg"><legend>Tamanho da letra</legend>${[['','Normal'],['1','Maior']].map(([v,t])=>`<label><input type="radio" name="tl" value="${v}"${(S.aj.g||'')===v?' checked':''}><span>${t}</span></label>`).join('')}</fieldset><fieldset class="seg"><legend>Cor da tela</legend>${[['','Do celular'],['light','Clara'],['dark','Escura']].map(([v,t])=>`<label><input type="radio" name="tc" value="${v}"${(S.aj.t||'')===v?' checked':''}><span>${t}</span></label>`).join('')}</fieldset></div></details></div>
  ${window.CONTA?`<div style="margin-top:-1.75rem"><details class="mais" style="border-top:0"><summary>Sua conta</summary><div><p>Acesso de <strong>${esc(CONTA.nome)}</strong>, usuário ${esc(CONTA.usuario)}. Vale para 2 aparelhos, e o progresso vai junto.</p><p id="sa-e" role="alert" style="color:var(--caneta)"></p><button class="bt v" id="sa" style="justify-self:start">Sair deste aparelho</button><button class="bt v" id="ap" style="justify-self:start">Apagar tudo e recomeçar</button></div></details></div>`:`<div style="margin-top:-1.75rem"><details class="mais" style="border-top:0"><summary>Guardar ou trocar de celular</summary><div><p>Copie o código e guarde em uma conversa com você mesmo. No outro celular, cole aqui.</p><button class="bt v" id="cp" style="justify-self:start">${ic('copy')}Copiar meu código</button><div class="cp"><label for="cod">Código guardado</label><textarea id="cod" rows="3" spellcheck="false"></textarea><p id="cod-e" role="alert" style="color:var(--caneta)"></p><button class="bt" id="rc">Recuperar progresso</button></div><button class="bt v" id="ap" style="justify-self:start">Apagar tudo e recomeçar</button></div></details></div>`}
  <div style="margin-top:-1.75rem"><details class="mais" style="border-top:0"><summary>Sobre este aplicativo</summary><div><p>Material independente, sem ligação com a Prefeitura de Resende nem com a banca. O edital ainda não saiu. Quando sair, confira o programa oficial.</p><p>As leis mudam. Conteúdo conferido em dezembro de 2026.</p><p class="sua">Figuras: Fluent Emoji (Microsoft, MIT). Ícones: Phosphor (MIT). Letras: Gabarito e Literata (OFL).</p></div></details></div>`;
  if(fr)$('#rf').onclick=()=>{const b=banco.filter(q=>q.m===fr.m);treinar([...mist(b.filter(q=>S.q[q.id]?.p)),...mist(b.filter(q=>!S.q[q.id])),...mist(b.filter(q=>S.q[q.id]&&!S.q[q.id].p))].slice(0,10).map(q=>q.id),D.materias[fr.m])};
  tela.querySelectorAll('[name=tl]').forEach(x=>x.onchange=()=>{S.aj.g=x.value;salvar();aparencia()});tela.querySelectorAll('[name=tc]').forEach(x=>x.onchange=()=>{S.aj.t=x.value;salvar();aparencia()});
  if(window.CONTA)$('#sa').onclick=async()=>{$('#sa').disabled=true;try{clearTimeout(tmNuvem);await CONTA.set({at:S.at,s:JSON.stringify(S)});await CONTA.sair()}catch{const b=$('#sa');if(b){b.disabled=false;$('#sa-e').textContent='Sem internet. Conecte para guardar o progresso antes de sair.'}}};
  else{$('#cp').onclick=async()=>{const c=btoa(unescape(encodeURIComponent(JSON.stringify(S))));try{await navigator.clipboard.writeText(c);$('#cp').lastChild.textContent='Código copiado';falar('Código copiado')}catch{$('#cod').value=c;$('#cod').select();$('#cod-e').textContent='Não deu para copiar sozinho. Selecione o código acima e copie.'}};
  $('#rc').onclick=()=>{let x;try{x=JSON.parse(decodeURIComponent(escape(atob($('#cod').value.trim()))))}catch{}if(!valido(x)){$('#cod-e').textContent='Este código não está completo. Copie de novo no outro celular e cole inteiro.';return}perguntar('Trocar o progresso?','O progresso deste celular será trocado pelo do código.','Trocar',()=>{S=x;salvar();aparencia();ir('hoje')})}}
  $('#ap').onclick=()=>perguntar('Apagar tudo?','Respostas, cartões e provas feitas serão apagados. Não dá para desfazer.','Apagar tudo',()=>{S=novo();salvar();aparencia();ir('hoje')})};
/* ---------- rotas ---------- */
const aparencia=()=>{const r=document.documentElement;r.classList.toggle('grande',!!S.aj.g);if(S.aj.t){r.dataset.theme=S.aj.t;r.dataset.meu='1'}else if(r.dataset.meu){delete r.dataset.theme;delete r.dataset.meu}};
let antes='';
const render=(foco=true)=>{const h=location.hash.slice(1)||'hoje';if(dlg.open)dlg.close();if(h!=='questao')clearInterval(relogio);
  document.body.classList.remove('dentro');pe.className='';pe.innerHTML='';
  let r;if((r=/^aula-(.+)-(\d+)$/.exec(h)))T.aula(r[1],r[2]);else if((r=/^mapa-(\d+)$/.exec(h)))T.mapa(r[1]);else(Object.hasOwn(T,h)&&!['aula','mapa'].includes(h)?T[h]:T.hoje)();
  pe.className=pe.innerHTML?'pe':'';if(window.CONTA?.nome)tela.insertAdjacentHTML('beforeend',`<p class="sua" style="font-size:.88rem">Acesso de ${esc(CONTA.nome)}</p>`);
  const aba=ABAS.some(a=>a[0]===h)?h:'';$('#abas').innerHTML=ABAS.map(([k,t,i])=>`<li><a href="#${k}"${k===(aba||'hoje')?' aria-current="page"':''}>${ic(i)}${t}</a></li>`).join('');
  if(foco){scrollTo(0,0);if(antes)tela.querySelector('h1')?.focus({preventScroll:true})}antes=h};
addEventListener('hashchange',()=>render());
addEventListener('keydown',e=>{if(dlg.open||location.hash!=='#questao'||e.ctrlKey||e.metaKey||e.altKey)return;const q=QS[S.ss?.ids[S.ss.i]];if(!q)return;const i=(q.o?'abcde':'ce').indexOf(e.key.toLowerCase());if(e.key.length===1&&i>=0)tela.querySelector(`[data-o="${i}"]:not([disabled])`)?.click()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(S.ss?.tipo==='s')salvar();if(window.CONTA&&nuvem)mandar()}else if(['','#hoje'].includes(location.hash))render(false)});
/* ---------- início ---------- */
const comecar=d=>{if(valido(d?.S)&&d.S.at>S.at)S=d.S;aparencia();render()};
const hot=window.claude?.hot;hot?.snapshot?.(()=>({S}));
hot?.ready?hot.ready(comecar):comecar(hot?.data);
/* cópia do progresso na conta do comprador, ou na do Claude quando aberto lá */
const puxar=async()=>{try{let doc=window.CONTA;if(!doc){if(!window.claude?.use)return;const[db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;doc=db.doc(`data/users/${id}/progresso`)}const s=await doc.get();if(s.metadata?.fromCache)return;
  if(s.exists){const x=JSON.parse(s.data().s);if(valido(x)&&x.at>S.at||!Object.keys(S.d).some(k=>fez(+k))&&valido(x)){S=x;try{localStorage.setItem(CHAVE,JSON.stringify(S))}catch{}aparencia();render()}}
  nuvem=doc;if(Object.keys(S.d).some(k=>fez(+k)))mandar()}catch{}};puxar();
if(window.CONTA)document.addEventListener('visibilitychange',()=>{if(!document.hidden)puxar()});
if('serviceWorker'in navigator&&!window.claude&&(location.protocol==='https:'||window.CONTA))navigator.serviceWorker.register('sw.js').catch(()=>{});
/* para os testes */
window.V={get S(){return S},set S(x){S=x},prox,anotar,sequencia,diaN,questoesDoDia,render};
}
