---
name: canal-youtube
description: Planeja e produz um canal no YouTube sem aparecer (canal dark / faceless), do nicho ao vídeo pronto. Use quando pedirem para avaliar um nicho, analisar um canal concorrente, criar títulos, gancho, roteiro de narração, briefing de thumbnail, calendário de 30 dias, identidade do canal, palavras-chave (SEO) ou plano de crescimento e monetização no YouTube.
---

# Canal no YouTube sem aparecer

Fale em português do Brasil, simples e curto: o dono lê no celular.

## Escolha o caminho

| Pedido | Faça |
|---|---|
| "Quero um canal sobre X" | Fluxo completo, abaixo |
| Nicho, concorrente, identidade, palavras-chave, calendário, crescimento | Só essa etapa de `references/estrategia.md` |
| Título, gancho, roteiro, thumbnail | Só essa etapa de `references/video.md` |
| "Faz o vídeo" | `references/video.md`, depois Produção |

Leia só o arquivo de que precisar. Se faltar o nicho, pergunte. O resto (frequência, duração, tom), decida, avise e siga. Padrão: 2 vídeos por semana, 8 a 10 minutos.

## Fluxo completo

1. Procure `canais/<nome-do-canal>/`. Se existir, leia e continue de onde parou.
2. Nicho: pesquise, dê a nota e o veredito. **Pare e espere o dono confirmar.** Se a nota for baixa, sugira 2 ou 3 recortes melhores.
3. Concorrentes: analise 2 ou 3 canais e ache a lacuna.
4. Identidade, palavras-chave e calendário de 30 dias. Mostre um resumo e pergunte qual vídeo fazer primeiro, recomendando um.
5. Título, thumbnail, gancho e roteiro desse vídeo. **Pare e espere o dono aprovar o roteiro** antes de produzir.
6. Produção.

## Números: pesquise, nunca invente

- Ganho por mil visualizações, volume de buscas, inscritos, visualizações e tendências vêm de pesquisa na web, feita na hora. Cite a fonte e a data.
- Marque cada número como **dado** (com fonte) ou **estimativa** (com o motivo). Sem fonte, escreva "não encontrei" ou use alto, médio ou baixo.
- Não diga que assistiu a um vídeo ou viu uma thumbnail se não conseguiu abrir. Se o YouTube estiver bloqueado, peça prints dos vídeos mais vistos do canal.
- CPM é o que o anunciante paga; RPM é o que chega ao criador. Não misture. Diga o país e a moeda.
- Não prometa ganhos nem prazos.

## Regras de conteúdo

- Concorrente serve para entender o padrão. Não copie roteiro, título, thumbnail, marca nem trechos de vídeo.
- Confira cada fato do roteiro e liste as fontes no fim do arquivo. O gancho pode ser forte, mas precisa ser verdade.
- O YouTube não monetiza conteúdo repetitivo ou feito em massa. Usar IA é permitido, mas cada vídeo precisa de pesquisa e ângulo próprios, e não só trocar o tema de um molde.
- Conteúdo realista criado ou alterado por IA precisa ser declarado na publicação. Avise quando for o caso.
- Use só música, imagem e clipe com licença para uso comercial. Anote a origem.
- Saúde, dinheiro e leis: fontes confiáveis e nada de conselho individual.

## Onde salvar

```
canais/<nome-do-canal>/
  canal.md          nicho, concorrentes, identidade, palavras-chave, crescimento
  calendario.md     30 dias, com a situação de cada vídeo
  videos/01-nome-do-video.md    título, thumbnail, roteiro, fontes, descrição
```

Mostre no chat só o resumo e a decisão pedida. Atualize o calendário quando um vídeo ficar pronto.

## Produção

Siga o `CLAUDE.md` do projeto para criar, renderizar, conferir e entregar.

1. **Voz:** pergunte se o dono vai gravar ou se prefere voz de IA. Voz de IA pode gastar créditos: diga o serviço e peça autorização antes.
2. **Duração:** meça o áudio final e ajuste as cenas a ele. Não confie na estimativa do roteiro.
3. **Vídeo:** use as skills `remotion-*` (principal) ou `hyperframes`. YouTube é 1920x1080; Shorts é 1080x1920. Mude algo na tela a cada troca de ideia e use legendas.
4. **Thumbnail:** faça em 1280x720 (`npx remotion still`), veja a imagem também em tamanho pequeno e confirme que o texto continua legível.
5. **Publicação:** entregue título, descrição, capítulos reais e palavras-chave. Quem publica é o dono.

Se a skill `criterio-de-edicao` estiver disponível, use-a para ritmo, volume e revisão.

---
Temas inspirados em um carrossel de @matheushunoff; instruções reescritas e ampliadas para este projeto.
