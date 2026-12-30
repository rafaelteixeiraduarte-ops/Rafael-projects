// Servidor do aplicativo Véspera: contas de compradores, limite de aparelhos, progresso e painel do dono.
import ARQUIVOS from './arquivos.js'; // gerado pelo montar.mjs

const DIA = 864e5, APARELHOS = 2, VALIDADE = 90 * DIA, JANELA = 15 * 6e4;
const LIVRES = new Set(['/entrar.js', '/painel.js', '/conta.css', '/app.css', '/app.webmanifest', '/sw.js']);
const TABELAS = [
  'CREATE TABLE IF NOT EXISTS contas(id INTEGER PRIMARY KEY AUTOINCREMENT,usuario TEXT UNIQUE NOT NULL,nome TEXT NOT NULL,obs TEXT NOT NULL,sal TEXT NOT NULL,senha TEXT NOT NULL,ativa INTEGER NOT NULL DEFAULT 1,criada INTEGER NOT NULL)',
  'CREATE TABLE IF NOT EXISTS sessoes(token TEXT PRIMARY KEY,conta INTEGER NOT NULL,criada INTEGER NOT NULL,visto INTEGER NOT NULL)',
  'CREATE INDEX IF NOT EXISTS sessoes_conta ON sessoes(conta)',
  'CREATE TABLE IF NOT EXISTS progresso(conta INTEGER PRIMARY KEY,at INTEGER NOT NULL,s TEXT NOT NULL)',
  'CREATE TABLE IF NOT EXISTS tentativas(chave TEXT NOT NULL,quando INTEGER NOT NULL)',
  'CREATE INDEX IF NOT EXISTS tentativas_chave ON tentativas(chave,quando)',
];
let pronto;
const banco = env => (pronto ??= env.DB.batch(TABELAS.map(t => env.DB.prepare(t))).catch(e => { pronto = null; throw e }));

const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
const resumo = async t => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)));
const aleatorio = n => hex(crypto.getRandomValues(new Uint8Array(n)));
const igual = (a, b) => { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0 };
const json = (x, status = 200, h = {}) => new Response(JSON.stringify(x), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', ...h } });
const erro = (t, s = 400) => json({ erro: t }, s);

// Senha sorteada pelo servidor (cerca de 50 bits), sem letras que confundem. Por ser sorteada, um resumo com sal basta.
const LETRAS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const sortearSenha = () => { let s = ''; while (s.length < 10) for (const b of crypto.getRandomValues(new Uint8Array(16))) if (b < 248 && s.length < 10) s += LETRAS[b % 31]; return s.slice(0, 5) + '-' + s.slice(5) };
const limparSenha = s => String(s ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '');
const limparUsuario = s => String(s ?? '').trim().toLowerCase().normalize('NFD').replace(/[^a-z0-9.]/g, '');

const cookie = (nome, v, idade) => `__Host-${nome}=${v}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${idade}`;
const lerCookie = (req, nome) => (req.headers.get('cookie') || '').split(/;\s*/).find(c => c.startsWith(`__Host-${nome}=`))?.split('=')[1];

async function sessao(req, env, nome) {
  const t = lerCookie(req, nome); if (!t) return null;
  const token = await resumo(t), agora = Date.now();
  const s = nome === 'dono'
    ? await env.DB.prepare('SELECT token,visto FROM sessoes WHERE token=? AND conta=0 AND criada>?').bind(token, agora - DIA).first()
    : await env.DB.prepare('SELECT s.token,s.visto,c.id,c.nome,c.usuario FROM sessoes s JOIN contas c ON c.id=s.conta WHERE s.token=? AND c.ativa=1 AND s.visto>?').bind(token, agora - VALIDADE).first();
  if (s && agora - s.visto > 36e5) await env.DB.prepare('UPDATE sessoes SET visto=? WHERE token=?').bind(agora, token).run();
  return s;
}
async function abrir(env, conta, nome, idade) {
  const t = aleatorio(32), agora = Date.now();
  const fila = [env.DB.prepare('INSERT INTO sessoes VALUES(?,?,?,?)').bind(await resumo(t), conta, agora, agora)];
  // o terceiro aparelho derruba o que está parado há mais tempo
  if (conta) fila.push(env.DB.prepare('DELETE FROM sessoes WHERE conta=?1 AND token NOT IN(SELECT token FROM sessoes WHERE conta=?1 ORDER BY visto DESC,criada DESC,rowid DESC LIMIT ?2)').bind(conta, APARELHOS));
  await env.DB.batch(fila);
  return cookie(nome, t, Math.floor(idade / 1000));
}
const ip = req => req.headers.get('cf-connecting-ip') || 'local';
async function travado(env, chave, max) {
  const r = await env.DB.prepare('SELECT COUNT(*) n FROM tentativas WHERE chave=? AND quando>?').bind(chave, Date.now() - JANELA).first();
  return r.n >= max;
}
const errou = (env, ...chaves) => env.DB.batch([
  ...chaves.map(c => env.DB.prepare('INSERT INTO tentativas VALUES(?,?)').bind(c, Date.now())),
  env.DB.prepare('DELETE FROM tentativas WHERE quando<?').bind(Date.now() - JANELA),
]);
const MUITAS = () => erro('Muitas tentativas. Espere 15 minutos e tente de novo.', 429);

async function novoUsuario(env, nome) {
  const p = nome.toLowerCase().normalize('NFD').replace(/[^a-z\s]/g, '').split(/\s+/).filter(Boolean);
  const base = ([p[0], p.length > 1 ? p.at(-1) : ''].filter(Boolean).join('.') || 'aluno').slice(0, 30);
  const r = await env.DB.prepare('SELECT usuario FROM contas WHERE usuario>=? AND usuario<?').bind(base, base + '~').all();
  const tem = new Set(r.results.map(x => x.usuario)); let u = base, n = 2; while (tem.has(u)) u = base + n++;
  return u;
}

async function api(req, env, rota) {
  if (req.method !== 'GET' && req.headers.get('origin') !== new URL(req.url).origin) return erro('Pedido recusado.', 403);
  const chave = `${req.method} ${rota}`;
  let corpo = {};
  if (req.method !== 'GET') {
    const t = await req.text(); if (t.length > 6e5) return erro('Arquivo grande demais.', 413);
    try { corpo = JSON.parse(t || '{}') } catch { return erro('Pedido inválido.') }
    if (!corpo || typeof corpo !== 'object') return erro('Pedido inválido.');
  }

  if (chave === 'POST /api/entrar') {
    const u = limparUsuario(corpo.usuario).slice(0, 40), kIp = 'ip ' + ip(req), kU = `${ip(req)} ${u}`;
    if (await travado(env, kIp, 40) || await travado(env, kU, 8)) return MUITAS();
    const c = await env.DB.prepare('SELECT * FROM contas WHERE usuario=?').bind(u).first();
    const h = await resumo((c?.sal || 'x') + limparSenha(corpo.senha));
    if (!c || !igual(h, c.senha)) { await errou(env, kIp, kU); return erro('Usuário ou senha não conferem. Veja a mensagem que você recebeu.', 401) }
    if (!c.ativa) return erro('Este acesso está pausado. Fale com a Véspera no Instagram.', 403);
    return json({ id: c.id, nome: c.nome, usuario: c.usuario }, 200, { 'set-cookie': await abrir(env, c.id, 'aluno', VALIDADE) });
  }
  if (chave === 'POST /api/dono/entrar') {
    if (!env.SENHA_DONO || env.SENHA_DONO.length < 12) return erro('Falta criar a senha do dono (SENHA_DONO, com 12 letras ou mais) na Cloudflare.', 503);
    const k = 'dono ' + ip(req); if (await travado(env, k, 6)) return MUITAS();
    if (!igual(await resumo(String(corpo.senha ?? '')), await resumo(env.SENHA_DONO))) { await errou(env, k); return erro('Senha errada.', 401) }
    return json({ ok: 1 }, 200, { 'set-cookie': await abrir(env, 0, 'dono', DIA) });
  }

  if (rota.startsWith('/api/dono/')) {
    if (!await sessao(req, env, 'dono')) return erro('Entre de novo.', 401);
    if (chave === 'GET /api/dono/contas') {
      const r = await env.DB.prepare('SELECT c.id,c.usuario,c.nome,c.obs,c.ativa,c.criada,COUNT(s.token) aparelhos,MAX(s.visto) visto FROM contas c LEFT JOIN sessoes s ON s.conta=c.id GROUP BY c.id ORDER BY c.id DESC').all();
      return json({ contas: r.results });
    }
    if (chave === 'POST /api/dono/criar') {
      const nome = String(corpo.nome ?? '').trim().replace(/\s+/g, ' ').slice(0, 80), obs = String(corpo.obs ?? '').trim().slice(0, 80);
      if (nome.length < 2) return erro('Escreva o nome do comprador.');
      const senha = sortearSenha(), sal = aleatorio(16), usuario = await novoUsuario(env, nome);
      await env.DB.prepare('INSERT INTO contas(usuario,nome,obs,sal,senha,criada) VALUES(?,?,?,?,?,?)').bind(usuario, nome, obs, sal, await resumo(sal + limparSenha(senha)), Date.now()).run();
      return json({ nome, usuario, senha });
    }
    const id = Number(corpo.id), c = Number.isInteger(id) && id > 0 && await env.DB.prepare('SELECT id,nome,usuario FROM contas WHERE id=?').bind(id).first();
    if (!c) return erro('Comprador não encontrado.', 404);
    const sair = env.DB.prepare('DELETE FROM sessoes WHERE conta=?').bind(id);
    if (chave === 'POST /api/dono/senha') {
      const senha = sortearSenha(), sal = aleatorio(16);
      await env.DB.batch([env.DB.prepare('UPDATE contas SET sal=?,senha=? WHERE id=?').bind(sal, await resumo(sal + limparSenha(senha)), id), sair]);
      return json({ nome: c.nome, usuario: c.usuario, senha });
    }
    if (chave === 'POST /api/dono/bloquear') { await env.DB.batch([env.DB.prepare('UPDATE contas SET ativa=0 WHERE id=?').bind(id), sair]); return json({ ok: 1 }) }
    if (chave === 'POST /api/dono/liberar') { await env.DB.prepare('UPDATE contas SET ativa=1 WHERE id=?').bind(id).run(); return json({ ok: 1 }) }
    if (chave === 'POST /api/dono/apagar') { await env.DB.batch([sair, env.DB.prepare('DELETE FROM progresso WHERE conta=?').bind(id), env.DB.prepare('DELETE FROM contas WHERE id=?').bind(id)]); return json({ ok: 1 }) }
    return erro('Não existe.', 404);
  }

  const s = await sessao(req, env, 'aluno');
  if (chave === 'POST /api/sair') { if (s) await env.DB.prepare('DELETE FROM sessoes WHERE token=?').bind(s.token).run(); return json({ ok: 1 }, 200, { 'set-cookie': cookie('aluno', '', 0) }) }
  if (!s) return erro('Entre de novo.', 401);
  if (chave === 'GET /api/progresso') return json({ id: s.id, nome: s.nome, usuario: s.usuario, ...await env.DB.prepare('SELECT at,s FROM progresso WHERE conta=?').bind(s.id).first() });
  if (chave === 'PUT /api/progresso') {
    if (!Number.isFinite(corpo.at) || typeof corpo.s !== 'string') return erro('Pedido inválido.');
    await env.DB.prepare('INSERT INTO progresso VALUES(?1,?2,?3) ON CONFLICT(conta) DO UPDATE SET at=?2,s=?3 WHERE at<=?2').bind(s.id, corpo.at, corpo.s).run();
    return json({ ok: 1 });
  }
  return erro('Não existe.', 404);
}

const CSP = "default-src 'none';script-src 'self';style-src 'self' 'unsafe-inline';img-src 'self' data:;font-src 'self';connect-src 'self';manifest-src 'self';worker-src 'self';base-uri 'none';form-action 'self';frame-ancestors 'none'";
const pegar = (req, rota) => {
  const a = ARQUIVOS.get(rota); if (!a) return new Response('Não existe.', { status: 404 });
  const h = { 'content-type': a[1], etag: a[2], 'cache-control': 'public, max-age=0, must-revalidate' };
  return (req.headers.get('if-none-match') || '').includes(a[2]) ? new Response(null, { status: 304, headers: h }) : new Response(a[0], { headers: h });
};
const proteger = (r, privado) => {
  const x = new Response(r.body, r);
  x.headers.set('content-security-policy', CSP); x.headers.set('x-content-type-options', 'nosniff'); x.headers.set('referrer-policy', 'no-referrer');
  x.headers.set('x-robots-tag', 'noindex'); if (privado) x.headers.set('cache-control', 'private, no-cache');
  return x;
};
export default {
  async fetch(req, env) {
    const u = new URL(req.url), rota = u.pathname;
    try {
      if (LIVRES.has(rota) || /^\/(fontes|icones)\/[\w.-]+$/.test(rota)) return proteger(pegar(req, rota));
      if (rota === '/entrar' || rota === '/painel') return proteger(pegar(req, rota + '.html'), true);
      await banco(env);
      if (rota.startsWith('/api/')) return proteger(await api(req, env, rota));
      if (!await sessao(req, env, 'aluno')) {
        // só a abertura de página vai para o login; arquivos recebem 401, para o app nunca guardar a página errada
        if ((req.headers.get('accept') || '').includes('text/html')) return new Response(null, { status: 302, headers: { location: '/entrar', 'cache-control': 'no-store' } });
        return erro('Entre de novo.', 401);
      }
      return proteger(pegar(req, rota === '/' ? '/index.html' : rota), true);
    } catch (e) {
      console.error(e); return proteger(erro('Algo falhou aqui. Tente de novo em um minuto.', 500));
    }
  },
};
