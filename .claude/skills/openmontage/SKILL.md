---
name: openmontage
description: Produz vídeos narrados completos com o OpenMontage (explicativos, curiosidades, listas, dados com gráficos, documentário com imagens livres), usando a voz grátis Kokoro. Use quando pedirem o OpenMontage pelo nome ou um vídeo explicativo narrado do roteiro ao final. Para animação feita do zero com personagem, prefira o Remotion em src/.
---

# OpenMontage neste projeto

Programa de terceiros (OpenMontageInc/OpenMontage, licença AGPL-3.0). Fica em `openmontage/`, fora do Git: não copie o código dele para `src/`.

1. Instalar (uma vez por sessão, 1 a 2 minutos): `bash scripts/openmontage.sh`. Também instala a voz grátis e a liga nele.
2. Ler `openmontage/AGENT_GUIDE.md` e o arquivo do tipo de vídeo em `openmontage/pipeline_defs/`. Rodar as ferramentas de dentro de `openmontage/` com `.venv/bin/python`.
3. Trabalhar em `openmontage/projects/<nome>/`. Ela some quando a sessão acaba: copie o vídeo final para `videos/` e faça commit.

## Regras daqui

- Voz: ferramenta `kokoro_tts` (`voice_id`: galocha, dora, alex, santa). Custo zero.
- O dono quer tudo grátis. Não use ferramenta paga nem peça chave de API sem ele autorizar antes.
- Mostre a ele o roteiro e a ideia em poucas linhas e espere o ok antes de produzir um vídeo longo.
- Confira cada fato na internet antes de narrar.
- Passe `remotion_browser_executable` com o Chrome de `/opt/pw-browsers` e `remotion_concurrency=4`.

## O que aprendemos

- `hero_title` com vídeo de fundo desbota a imagem, e clipe direto em `source` ganha sombra nas bordas. Use `stat_card` ou `text_card` com `backgroundVideo` e `backgroundOverlay=0`.
- Legenda: passe `captionProps={"color": "#FFFFFF"}`. O tempo de cada frase é medido; o de cada palavra é estimado.
- Deixe a voz em -14,5 LUFS antes de montar e a música em volume 0,13.

## Exemplo pronto

`exemplo/` tem o vídeo "Curiosidades da capivara", com a Galocha falando. `clipes.py` mede a boca e corta os fundos feitos com a composição `GalochaNarra` do Remotion; `montar.py` monta o final no OpenMontage. Resultado: `videos/curiosidades-capivara.mp4`.
