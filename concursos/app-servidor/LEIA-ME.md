# Login do aplicativo Véspera

Servidor na Cloudflare (Workers + banco D1). Cada comprador tem usuário e senha sorteados, em até 2 aparelhos. Sem conta, nenhum conteúdo é entregue.

- `/` aplicativo, `/entrar` login, `/painel` painel do dono (liberar, trocar senha, bloquear, apagar).
- Testar: `npm install && npm run testar`.
- No ar: https://app.vesperaconcursos.workers.dev (Worker `app`, publicado em 30/12/2026).
- Publicar: `node montar.mjs && CLOUDFLARE_API_TOKEN=proxy-injected npx wrangler deploy` (a chave fica no ambiente, vence em 30/03/2027). Os arquivos vão embutidos no servidor, porque o envio separado de `assets` não funciona com a chave guardada no ambiente. O banco é criado sozinho. Depois crie o segredo `SENHA_DONO` (12 letras ou mais): `npx wrangler secret put SENHA_DONO`.
- `publico/` é gerada pelo `montar.mjs` a partir de `../app` e `paginas/`. Não edite nela.
- Preço sugerido: R$ 67, ou R$ 57 para os 20 primeiros. Pagamento único, acesso até a prova.
- Ainda manual: depois da venda na Kiwify, o dono cria o acesso no painel e manda a mensagem pronta.
