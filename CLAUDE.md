# Rafael Projects: estúdio de vídeo

Responda em português do Brasil, simples e curto (o dono usa o celular).

## Ferramentas
- **Remotion** (principal): projetos em `src/`, um arquivo por vídeo em `src/compositions/`, registrar em `src/Root.tsx`.
- **HyperFrames** (`npx hyperframes`): cada projeto numa pasta em `hyperframes/`. Antes, rode `npx hyperframes telemetry disable`.
- **FFmpeg**: cortes, música, legendas, compressão.
- Skills em `.claude/skills`. Chaves de API (HeyGen, Google): peça ao dono antes.
- Sem `node_modules`: `npm install`. Sem `ffmpeg`: `bash scripts/setup.sh`.

## Vídeo novo (Remotion)
1. Formatos (30 fps): 1920x1080 YouTube, 1080x1920 Reels/Shorts/TikTok, 1080x1080 feed.
2. Cheque com `npx tsc --noEmit`.
3. Renderize: `npx remotion render src/index.ts Nome out/nome.mp4` (se o Chrome não baixar, use `--browser-executable=/opt/pw-browsers/...`).
4. Olhe alguns quadros antes de dizer que está pronto.

## Regras do Remotion
- Animação só com `useCurrentFrame()` + `interpolate()`/`spring()` (com `clamp`). Nada de CSS animation, `transition` ou `setTimeout`.
- Use `<Sequence>`/`<Series>`, `<Img>`, `<OffthreadVideo>`, `<Audio>` do Remotion.
- Texto grande; margem de segurança no 9:16.

## Entrega
Commit do código (`out/` não vai pro Git). Vídeo com menos de 50 MB: copie para `videos/` e faça commit.
