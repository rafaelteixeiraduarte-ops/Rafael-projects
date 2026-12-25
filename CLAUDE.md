# Rafael Projects: estúdio de vídeo

Este repositório é um estúdio para criar vídeos com o Claude Code.
O dono fala português: responda sempre em português do Brasil, de forma simples e sem jargão.
Ele trabalha pelo celular, então mensagens curtas e diretas.

## Ferramentas

- **Remotion** (`remotion`, `@remotion/cli`): vídeos animados escritos em React. É a ferramenta principal.
- **FFmpeg / ffprobe**: cortes, junção de clipes, música, legendas queimadas, conversão de formato e compressão.
- **Node.js 22+** e **npm**.

## Skills instaladas (em `.claude/skills`)

- `remotion-*`: oficiais do Remotion. Use para vídeos em React (como o vídeo Tachi-S).
- `hyperframes`, `hyperframes-cli`, `hyperframes-registry`, `media-use`, `style-sampling`, `reverse-any-video`, `remotion-to-hyperframes`, `slideshow`, `figma`: oficiais da HeyGen (HyperFrames). Vídeos feitos em HTML, com cerca de 450 blocos prontos (transições, títulos, legendas). Rode com `npx hyperframes`.
- `gsap-*`: oficiais da GreenSock. Animações GSAP, usadas junto com o HyperFrames.
- `diagram-design` (cathrynlavery/diagram-design, MIT): diagramas e fluxos bonitos (processos, fluxogramas, organogramas, linhas do tempo, gráficos) em HTML/SVG/PNG. Use para apresentações do dia a dia.
- `unslop` (heydamir/unslop, CC BY 4.0, crédito a Damir Sokolovsky): tira a "cara de IA" de painéis, páginas e telas, dando um visual profissional.
- `impeccable` (pbakaus/impeccable, Apache 2.0): design de telas, sites, painéis e componentes; cria, critica, audita, refina e anima (comandos como `audit`, `critique`, `polish`, `animate`, `bolder`). Os ajudantes dela ficam em `.claude/agents/impeccable-*.md`. A checagem automática de design dela está ligada em `.claude/settings.json`: roda a cada arquivo editado e no fim de cada resposta (o programa dela é baixado do GitHub na primeira vez).
- `viral-hooks`, `viral-short-form`, `viral-short-form-ideas`, `viral-instagram-reels`, `viral-youtube-shorts`, `viral-tiktok-content`, `viral-captions-and-ctas` (vyralcontent/content-skills, MIT): ideias, ganchos dos 3 primeiros segundos, roteiros, legendas e chamadas para Reels, Shorts e TikTok. Use antes de montar o vídeo.
- `humanizer` (blader/humanizer, MIT): tira a "cara de IA" de roteiros, legendas e textos de post.

Skills extras (todas de código aberto, licença MIT salvo indicação no próprio repositório):

- Design: `ui-ux-pro-max`, `design`, `design-system`, `brand`, `banner-design`, `slides`, `ui-styling` (nextlevelbuilder/ui-ux-pro-max-skill); `taste-skill`, `taste-copywriting` (Leonxlnx/taste-skill); `archify` (tt-a1i/archify, diagrama clicável); `understand*` (lum1104/Understand-Anything, mapa visual de código).
- Pesquisa: `graphify` (safishamsi/graphify, mapa consultável dos arquivos; precisa de `pip install graphifyy`).
- Escritório: skills do Superpowers (obra/superpowers: `brainstorming`, `writing-plans`, `systematic-debugging` etc.); `ponytail*` (DietrichGebert/ponytail); `caveman*` (JuliusBrussee/caveman, respostas curtas). Word, Excel, PDF e PowerPoint já vêm nas skills da Anthropic.
- Marketing: coreyhaines31/marketingskills (`copywriting`, `social`, `video`, `ads`, `cro`, `pricing` etc.); `market-*` (zubair-trabzada/ai-marketing-claude); ericosiu/ai-marketing-skills (`short-form-pipeline`, `yt-packaging-page`, `video-clip-pipeline` etc.).
- Experts: `llm-council` (aiwithremy, 5 conselheiros); skills Hormozi (alexsmedile/hormozi-skills: `hormozi-offer`, `hormozi-hooks`, `hormozi-pitch` etc.); `cold-outreach-board`, `alex-hormozi-pitch`, `alex-hormozi-from-zero` (rediumvex).
- Automação: `n8n-*` (czlonkowski/n8n-skills; só úteis com um n8n rodando). Playwright MCP em `.mcp.json` (abre e testa sites com o Chromium local).
- Redes sociais: charlie947/social-media-skills (`hook-generator`, `post-writer`, `youtube-thumbnail` etc.; várias são para LinkedIn).

Algumas skills de marketing e redes sociais usam serviços pagos (Gemini, Apify, Notion e outros): peça a chave ao dono antes.

`biblioteca/` guarda coleções grandes de ajudantes que NÃO carregam sozinhos: `agency-agents` (msitarzewski) e `voltagent-subagents` (VoltAgent). Quando precisar de um especialista, copie o arquivo `.md` dele para `.claude/agents/`. Já ativos: `short-video-editing-coach`, `tiktok-strategist`, `instagram-curator`, `video-optimization-specialist`, `multi-platform-publisher`, `studio-producer`.

Os projetos do Remotion ficam em `src/`. Projetos HyperFrames ficam cada um na sua pasta dentro de `hyperframes/`.
Antes de usar o HyperFrames, rode `npx hyperframes telemetry disable` para desligar o envio de estatísticas de uso.
Algumas funções do `media-use` (voz, música gerada, avatar) precisam de chave de API da HeyGen ou do Google: peça ao dono antes de usar.

Se `node_modules` não existir, rode `npm install` antes de tudo.
Se `ffmpeg` não estiver instalado, rode `bash scripts/setup.sh`.

## Estrutura

- `src/index.ts`: ponto de entrada do Remotion.
- `src/Root.tsx`: lista de vídeos (cada `<Composition>` é um vídeo).
- `src/compositions/`: um arquivo por vídeo.
- `public/`: imagens, músicas e clipes usados nos vídeos (acesse com `staticFile("nome.ext")`).
- `out/`: vídeos renderizados (não vão para o Git).

## Como criar um vídeo novo

1. Crie `src/compositions/NomeDoVideo.tsx`.
2. Registre em `src/Root.tsx` com `id`, `fps` (30), `width`, `height` e `durationInFrames`.
3. Formatos: 1920x1080 para YouTube; 1080x1920 para Reels, Shorts e TikTok; 1080x1080 para feed.
4. Rode `npx tsc --noEmit` para checar erros.
5. Renderize: `npx remotion render src/index.ts NomeDoVideo out/nome-do-video.mp4`.
   Se o render falhar ao baixar o Chrome (rede bloqueada), procure um Chrome já instalado
   (`which google-chrome chromium`, ou `ls /opt/pw-browsers`) e passe `--browser-executable=CAMINHO`.
6. Confira o resultado: extraia alguns quadros com `npx remotion still src/index.ts NomeDoVideo out/quadro.png --frame=N`
   ou `ffmpeg -ss 2 -i out/video.mp4 -frames:v 1 out/quadro.png`, e olhe as imagens antes de dizer que está pronto.

## Regras do Remotion

- Toda animação vem de `useCurrentFrame()` com `interpolate()` ou `spring()`. Nunca use animações CSS, `transition` ou `setTimeout`: elas não aparecem no vídeo renderizado.
- Use `<Sequence from={...} durationInFrames={...}>` para cenas em sequência e `<Series>` para cenas uma após a outra.
- Use `<Img>`, `<Video>` / `<OffthreadVideo>` e `<Audio>` do Remotion, nunca as tags HTML puras.
- Sempre use `extrapolateLeft: "clamp"` e `extrapolateRight: "clamp"` no `interpolate()` quando o valor não deve passar dos limites.
- Textos grandes e legíveis no celular; deixe margem de segurança nas bordas no formato 9:16.

## Entregando o vídeo

O dono não tem computador aberto. Depois de renderizar:

- Faça commit do código (não do vídeo, `out/` está no `.gitignore`).
- Para ele assistir, copie o `.mp4` final para `videos/` (se tiver menos de 50 MB) e faça commit, ou explique onde baixar.

## Licença do Remotion

Remotion é grátis para pessoas físicas e empresas com até 3 funcionários. Empresas maiores precisam de licença paga.
