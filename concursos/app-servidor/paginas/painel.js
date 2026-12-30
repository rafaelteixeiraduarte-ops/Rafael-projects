'use strict';
{const $=s=>document.querySelector(s);let L=[],msg='';
const pedir=async(r,b)=>{let x;try{x=await fetch('/api/dono/'+r,b?{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b)}:{})}catch{throw new Error('Sem internet. Tente de novo.')}
  const j=await x.json();if(x.status===401&&r!=='entrar')porta();if(!x.ok)throw new Error(j.erro);return j};
const porta=()=>{$('#dentro').hidden=true;$('#porta').hidden=false};
const E=(t,p={},...f)=>{const e=Object.assign(document.createElement(t),p);e.append(...f);return e};
const dia=n=>new Date(n).toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit',year:'numeric'});
const perguntar=(t,p,s,f)=>{$('#dt').textContent=t;$('#dp').textContent=p;$('#ds').textContent=s;$('#ds').onclick=()=>{$('#dlg').close();f()};$('#dlg').showModal()};
$('#dn').onclick=()=>$('#dlg').close();
const agir=async f=>{$('#ec').textContent='';try{await f()}catch(e){$('#ec').textContent=e.message;$('#ec').scrollIntoView({block:'center'})}};
const mostrar=(x,t)=>{$('#ok-t').textContent=t;$('#ok-u').textContent=x.usuario;$('#ok-s').textContent=x.senha;$('#cp').textContent='Copiar mensagem pronta';
  msg=`Oi, ${x.nome.split(' ')[0]}! Seu acesso ao aplicativo da Véspera está pronto.\n\n1. Abra: ${location.origin}\n2. Usuário: ${x.usuario}\n3. Senha: ${x.senha}\n\nO acesso é só seu e vale para 2 aparelhos. Guarde esta mensagem. Bons estudos!`;
  $('#ok').hidden=false;$('#ok').scrollIntoView({block:'center'});$('#ok').focus({preventScroll:true})};
$('#cp').onclick=async()=>{try{await navigator.clipboard.writeText(msg);$('#cp').textContent='Mensagem copiada';$('#fala').textContent='Mensagem copiada'}catch{$('#cp').textContent='Não deu. Copie a senha acima'}};
const desenhar=()=>{const q=$('#bq').value.trim().toLowerCase(),v=L.filter(c=>`${c.nome} ${c.usuario} ${c.obs}`.toLowerCase().includes(q));
  $('#tt').textContent=L.length?`Compradores: ${L.length}`:'Compradores';$('#bx').hidden=L.length<6;
  $('#ls').replaceChildren(...(v.length?v.map(c=>{const b=(t,f,k='bt v')=>E('button',{className:k,textContent:t,onclick:f});
    return E('li',{className:c.ativa?'':'pausa'},E('details',{},E('summary',{},E('strong',{textContent:c.nome}),E('span',{className:'sua',textContent:c.ativa?`${c.usuario}, ${c.aparelhos===1?'1 aparelho':c.aparelhos+' aparelhos'}`:`${c.usuario}, bloqueado`})),
      E('div',{},E('p',{className:'sua',textContent:`Criado em ${dia(c.criada)}. ${c.visto?`Último uso em ${dia(c.visto)}.`:'Ainda sem uso.'}${c.obs?` Pedido ${c.obs}.`:''}`}),
      E('div',{className:'linha-bt'},
        b('Nova senha',()=>perguntar('Criar outra senha?',`A senha atual de ${c.nome} para de funcionar.`,'Criar outra',()=>agir(async()=>{const x=await pedir('senha',{id:c.id});await carregar();mostrar(x,`Senha nova de ${c.nome}`)}))),
        c.ativa?b('Bloquear',()=>perguntar('Bloquear o acesso?',`${c.nome} sai do aplicativo. O progresso fica guardado.`,'Bloquear',()=>agir(async()=>{await pedir('bloquear',{id:c.id});await carregar()}))):b('Liberar',()=>agir(async()=>{await pedir('liberar',{id:c.id});await carregar()}),'bt'),
        b('Apagar',()=>perguntar('Apagar o comprador?',`O acesso e todo o progresso de ${c.nome} somem. Não dá para desfazer.`,'Apagar',()=>agir(async()=>{await pedir('apagar',{id:c.id});await carregar()})))))))}):[E('li',{},E('p',{style:'padding:1rem 0',className:'sua',textContent:L.length?'Ninguém com esse nome.':'Quem você liberar aparece aqui.'}))]))};
$('#bq').oninput=desenhar;
const carregar=async()=>{L=(await pedir('contas')).contas;$('#porta').hidden=true;$('#dentro').hidden=false;desenhar()};
$('#fd').onsubmit=async e=>{e.preventDefault();$('#ed').textContent='';try{await pedir('entrar',{senha:$('#sd').value});$('#sd').value='';await carregar()}catch(x){$('#ed').textContent=x.message}};
$('#fc').onsubmit=e=>{e.preventDefault();const b=$('#fc button');b.disabled=true;agir(async()=>{const x=await pedir('criar',{nome:$('#nm').value,obs:$('#ob').value});$('#fc').reset();await carregar();mostrar(x,`Acesso de ${x.nome} pronto`)}).finally(()=>b.disabled=false)};
carregar().catch(porta)}
