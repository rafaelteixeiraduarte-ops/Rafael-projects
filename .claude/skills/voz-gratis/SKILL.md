---
name: voz-gratis
description: Gera voz e narração grátis em português do Brasil com o Kokoro, sem conta e sem limite mensal, incluindo a voz da personagem Galocha. Use quando pedirem voz, fala, narração, locução, dublagem ou "colocar para falar" em qualquer vídeo, antes de pensar em HeyGen ou outro serviço pago.
---

# Voz grátis (Kokoro)

Roda aqui mesmo, sem placa de vídeo. Licença Apache 2.0, uso comercial liberado.

## Passos

1. Instalar (só na primeira vez de cada sessão, cerca de 1 minuto): `bash .claude/skills/voz-gratis/scripts/instalar.sh`
2. Gerar: `python3 .claude/skills/voz-gratis/scripts/falar.py "Oi! Eu sou a Galocha!" --voz galocha -o public/fala.wav`
3. Sai o `.wav` (48 kHz) e um `.json` com início e fim de cada frase, em segundos. Use o `.json` para as legendas.

| Voz | Como é |
|---|---|
| `galocha` | personagem: a Dora mais aguda e animada |
| `dora` | feminina, natural |
| `alex` | masculina |
| `santa` | masculina, estilo Papai Noel |

Opções: `--velocidade 0.9` (mais calma), `--pausa 0.4` (segundos entre frases), `--arquivo roteiro.txt`.

## Dicas

- Frases curtas, com ponto. Escreva números, siglas e palavras estrangeiras como se fala ("dois mil e vinte e seis").
- Palavra lida errado: mude a grafia só no texto da voz e mantenha a legenda correta.
- Boca do personagem: meça o volume do `.wav` a cada quadro (exemplo em `scripts/pisa-na-poca.py`, variável `q`).
- Para cantar, veja `scripts/voz/cantar.py`.
- O Claude não ouve o áudio. Diga isso e peça ao dono para escutar.
- Não use para imitar a voz de pessoas reais.
