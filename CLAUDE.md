# Rafael Projects: estúdio de vídeo

Este repositório é um estúdio para criar vídeos com o Claude Code.
O dono fala português: responda sempre em português do Brasil, de forma simples e sem jargão.
Ele trabalha pelo celular, então mensagens curtas e diretas.

## Ferramentas

- **Remotion** (`remotion`, `@remotion/cli`): vídeos animados escritos em React. É a ferramenta principal.
- **FFmpeg / ffprobe**: cortes, junção de clipes, música, legendas queimadas, conversão de formato e compressão.
- **Node.js 22+** e **npm**.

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
