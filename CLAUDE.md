# Rafael Projects: estúdio de projetos

Este repositório é um estúdio para vários tipos de projeto com o Claude Code: sites e páginas,
apresentações, diagramas, painéis, documentos, design e também vídeos. Vídeo é só uma das áreas:
não trate todo pedido como vídeo nem puxe o assunto para vídeo.
O dono fala português: responda sempre em português do Brasil, de forma simples e sem jargão.
Ele trabalha pelo celular, então mensagens curtas e diretas.

## Ferramentas

- **Node.js 22+** e **npm**: base de tudo (sites, scripts e vídeos).

Ferramentas de vídeo (usadas só quando o projeto for vídeo):

- **Remotion** (`remotion`, `@remotion/cli`): vídeos animados escritos em React. É a ferramenta principal.
- **FFmpeg / ffprobe**: cortes, junção de clipes, música, legendas queimadas, conversão de formato e compressão.

## Skills instaladas (em `.claude/skills`)

Sites, páginas e design:

- `design-taste-frontend` (Leonxlnx/taste-skill, MIT): "taste skill". Cria e refina sites e páginas com visual de empresa de verdade (sem cara de template), e confere o resultado num navegador real.
- `unslop` (heydamir/unslop, CC BY 4.0, crédito a Damir Sokolovsky): tira a "cara de IA" de painéis, páginas e telas, dando um visual profissional.

Apresentações e diagramas:

- `diagram-design` (cathrynlavery/diagram-design, MIT): diagramas e fluxos bonitos (processos, fluxogramas, organogramas, linhas do tempo, gráficos) em HTML/SVG/PNG. Use para apresentações do dia a dia.
- `slideshow`: apresentações em HTML para mostrar ao vivo.

Vídeo:

- `remotion-*`: oficiais do Remotion. Use para vídeos em React (como o vídeo Tachi-S).
- `hyperframes`, `hyperframes-cli`, `hyperframes-registry`, `media-use`, `style-sampling`, `reverse-any-video`, `remotion-to-hyperframes`, `figma`: oficiais da HeyGen (HyperFrames). Vídeos feitos em HTML, com cerca de 450 blocos prontos (transições, títulos, legendas). Rode com `npx hyperframes`.
- `gsap-*`: oficiais da GreenSock. Animações GSAP, usadas no HyperFrames e também em sites e páginas.

Ao instalar uma skill nova, coloque-a no grupo certo acima (ou crie um grupo novo).

Os projetos do Remotion ficam em `src/`. Projetos HyperFrames ficam cada um na sua pasta dentro de `hyperframes/`.
Antes de usar o HyperFrames, rode `npx hyperframes telemetry disable` para desligar o envio de estatísticas de uso.
Algumas funções do `media-use` (voz, música gerada, avatar) precisam de chave de API da HeyGen ou do Google: peça ao dono antes de usar.

Se `node_modules` não existir, rode `npm install` antes de tudo.
Se `ffmpeg` não estiver instalado, rode `bash scripts/setup.sh`.

## Estrutura (projetos de vídeo)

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

## Entregando outros projetos

Sites, páginas e apresentações: faça commit dos arquivos e, quando der, publique uma página para ele abrir pelo celular.

## Licença do Remotion

Remotion é grátis para pessoas físicas e empresas com até 3 funcionários. Empresas maiores precisam de licença paga.
