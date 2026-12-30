'use strict';
{const $=s=>document.querySelector(s);
$('#v').onclick=()=>{const i=$('#s'),m=i.type==='password';i.type=m?'text':'password';$('#v').textContent=m?'Ocultar':'Ver';$('#v').setAttribute('aria-label',m?'Ocultar a senha':'Mostrar a senha')};
$('#f').onsubmit=async e=>{e.preventDefault();const b=$('#b');b.disabled=true;b.textContent='Entrando';$('#e').textContent='';
  try{const r=await fetch('/api/entrar',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({usuario:$('#u').value,senha:$('#s').value})}),x=await r.json();
    if(!r.ok)throw new Error(x.erro);
    // outro aluno neste aparelho: o progresso do anterior não pode se misturar
    const a=JSON.parse(localStorage.getItem('vespera-conta')||'null');if(a?.id!==x.id)localStorage.removeItem('vespera1');
    localStorage.setItem('vespera-conta',JSON.stringify({id:x.id,nome:x.nome,usuario:x.usuario}));location.replace('/');return
  }catch(er){$('#e').textContent=er instanceof TypeError?'Sem internet. Confira a conexão e tente de novo.':er.message}
  b.disabled=false;b.textContent='Entrar'}}
