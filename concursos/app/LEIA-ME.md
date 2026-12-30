# Aplicativo Véspera

Site estático: basta hospedar esta pasta (sem `ferramentas/`) em um endereço https. Instala na tela inicial e abre sem internet.

- Mudou um módulo, questão, cartão ou mapa? `python3 concursos/app/ferramentas/extrair.py figs.json`, depois `node concursos/app/ferramentas/figuras.cjs figs.json <pasta @phosphor-icons/core>`.
- Teste completo: `node concursos/app/ferramentas/testar.cjs pasta-das-imagens`.
- A cada versão nova, mude `V` em `sw.js`.
- Não mude os códigos das questões (`crase-1`, `cad-10`, `sim-3`): o progresso do aluno usa esses códigos.
- Para vender, use `../app-servidor`, que tem login. Esta pasta sozinha não tem trava.
