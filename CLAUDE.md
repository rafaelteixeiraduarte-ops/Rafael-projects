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
- `concurso` (nossa): edital, banca, questões, módulos e conferência de lei. Use em todo material ou post com dado de concurso.
- `vendas-vespera` (nossa): venda no Instagram, direct e lojas brasileiras. Use primeiro; ela indica qual das skills de marketing abaixo chamar.
- Agente `revisor-de-concurso` (nosso): resolve as questões sem ver o gabarito e confere as leis. Serve para conferir material novo antes de liberar.
- `copywriting`, `offers`, `lead-magnets`, `social`, `product-marketing`, `launch`, `customer-research`, `emails` (coreyhaines31/marketingskills, MIT): textos de venda, oferta, material grátis e redes sociais. Leia antes `.agents/product-marketing.md`, que tem os dados da marca Véspera.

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

## Revisão antes de entregar (sempre, sem o dono pedir)

- Rode o `impeccable detect` nos arquivos alterados e corrija até zerar. Ele lê só parte dos arquivos `.tsx`, então olhe também os quadros.
- Vídeo: veja quadros a cada meio segundo e as trocas de cena; procure texto cortado, tela parada ou vazia. O volume deve ficar perto de -14 LUFS.
- Reels: nada importante nos 250 px de cima, nos 430 px de baixo e nos 150 px da direita.
- Posts 4:5: tudo dentro do quadrado central, porque o Instagram pode cortar. Deixe livre o canto de cima à direita desse quadrado: o contador "1/5" cobre essa parte.
- Mande os arquivos soltos, sem zip.
- PDFs de estudo: figurinhas só nos mapas mentais.
- Confira nomes, números e leis na fonte oficial. O concurso é "Guarda Municipal de Resende".
- Junto com cada post ou vídeo, mande: legenda pronta, hashtags, capa, sugestão de horário e resposta para o direct.

## Licença do Remotion

Remotion é grátis para pessoas físicas e empresas com até 3 funcionários. Empresas maiores precisam de licença paga.
