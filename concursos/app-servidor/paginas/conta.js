'use strict';
/* liga o aplicativo à conta do comprador */
{let c={};try{c=JSON.parse(localStorage.getItem('vespera-conta'))||{}}catch{}
const limpar=async()=>{try{for(const k of await caches.keys())if(k.startsWith('vespera-'))await caches.delete(k)}catch{}};
const pedir=async(rota,o)=>{const r=await fetch(rota,o);if(r.status===401){await limpar();location.replace('/entrar');throw new Error('sair')}if(!r.ok)throw new Error('falhou');return r.json()};
window.CONTA={nome:c.nome||'',usuario:c.usuario||'',
  async get(){const x=await pedir('/api/progresso');if(c.id&&x.id!==c.id){localStorage.removeItem('vespera1');localStorage.setItem('vespera-conta',JSON.stringify({id:x.id,nome:x.nome,usuario:x.usuario}));location.reload();throw new Error('troca')}
    this.nome=x.nome;this.usuario=x.usuario;localStorage.setItem('vespera-conta',JSON.stringify({id:x.id,nome:x.nome,usuario:x.usuario}));return{exists:!!x.s,data:()=>x}},
  set(x){const b=JSON.stringify(x);return pedir('/api/progresso',{method:'PUT',headers:{'content-type':'application/json'},body:b,keepalive:b.length<6e4})},
  async sair(){await pedir('/api/sair',{method:'POST'});await limpar();localStorage.removeItem('vespera1');localStorage.removeItem('vespera-conta');location.replace('/entrar')}}}
