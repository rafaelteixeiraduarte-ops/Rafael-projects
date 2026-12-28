from kit import *
menor=' style="font-size:46pt"'
modulo('portugues/02-concordancia','Português para concursos, módulo 2','Concordância','ões','Ache o sujeito, acerte o verbo. Com 10 questões inéditas comentadas.',[
('O verbo segue o sujeito',
 '<p>Quase toda questão de concordância verbal se resolve em dois passos: achar o sujeito e olhar o seu núcleo, a palavra principal.</p><div class="conta" style="font-size:20pt">núcleo no plural = verbo no <span class="c">plural</span></div>'
 +'<h3>Teste 1: pergunte “quem?” ou “o quê?” ao verbo</h3><p>“Chegaram os resultados.” O que chegou? Os resultados. Plural.</p>'
 +'<h3>Teste 2: corte o que está no meio</h3><p>A banca afasta o sujeito do verbo para você errar.</p>'
 +tab([['A <b>lista</b> dos candidatos aprovados <b class="c">saiu</b> ontem.','Quem saiu foi a lista, não os candidatos.'],['Os <b>dados</b> da pesquisa <b class="c">mostram</b> melhora.','Quem mostra são os dados, não a pesquisa.']])
 +'<h3>Teste 3: troque “haver” por “existir”</h3><p>Se a troca funciona, “haver” fica no <b>singular</b>. Já “existir” concorda com o sujeito.</p>'
 +tab([['<b class="c">Havia</b> dez vagas.','<b class="c">Existiam</b> dez vagas.'],['<b class="c">Deve</b> haver recursos.','<b class="c">Devem</b> existir recursos.']])),
('Casos do verbo',
 tab([
 ['“Fazer” indicando tempo','<b class="c">Faz</b> dois anos que estudo. <b class="c">Vai</b> fazer dois anos.'],
 ['Faltar, sobrar, bastar, ocorrer','<b class="c">Faltam</b> dois dias. <b class="c">Ocorreram</b> falhas.'],
 ['Verbo + “se” sem preposição','<b class="c">Vendem-se</b> casas. (Casas são vendidas.)'],
 ['Verbo + “se” + preposição','<b class="c">Precisa-se</b> de motoristas.'],
 ['Mais de um','Mais de um candidato <b class="c">faltou</b>.'],
 ['Fui eu que','Fui eu que <b class="c">fiz</b>. Fomos nós que <b class="c">fizemos</b>.'],
 ['Nome de lugar no plural','Com artigo: Os Estados Unidos <b class="c">assinaram</b>. Sem artigo: Minas Gerais <b class="c">cresceu</b>.'],
 ['Horas','<b class="c">São</b> duas horas. <b class="c">É</b> uma hora. <b class="c">Deram</b> três horas.']],['Situação','Forma correta'],40)
 +'<h3>Aqui as duas formas estão certas</h3>'
 +tab([['A maioria de, grande parte de','A maioria dos alunos <b>passou</b> (ou <b>passaram</b>).'],
 ['Sujeito composto depois do verbo','<b>Chegou</b> (ou <b>chegaram</b>) o diretor e a secretária.'],
 ['Fui eu quem','Fui eu quem <b>fez</b> (ou <b>fiz</b>).']],['Situação','Exemplo'],40)
 +'<p style="margin-top:4mm">Sujeito composto <b>antes</b> do verbo, em regra, pede plural: o diretor e a secretária <b>chegaram</b>.</p>'),
('Concordância do nome',
 '<p>Artigo, adjetivo, numeral e pronome acompanham o substantivo em gênero e número. As exceções caem na prova.</p>'
 +tab([
 ['É proibido, é necessário, é bom','É <b>proibido</b> entrada. É <b class="c">proibida a</b> entrada.','Só varia com artigo ou outro determinante'],
 ['Anexo, incluso','Seguem <b class="c">anexas</b> as cópias.','Varia. “Em anexo” não varia'],
 ['Meio','Ela está <b class="c">meio</b> cansada.','Sentido de “um pouco”: não varia'],
 ['Meia','Meio-dia e <b class="c">meia</b>.','Sentido de metade: varia'],
 ['Bastante','<b class="c">Bastantes</b> motivos. Estão <b class="c">bastante</b> cansados.','Troque por “muitos” ou “muito”'],
 ['Menos, alerta','<b class="c">Menos</b> pessoas. Ficaram <b class="c">alerta</b>.','“Menos” nunca varia. “Alerta”, como advérbio, também não'],
 ['Obrigado, mesmo, próprio, quite','Ela <b class="c">mesma</b> disse: “<b class="c">obrigada</b>”.','Variam'],
 ['Só','Ficaram <b class="c">sós</b>. <b>Só</b> eles ficaram.','“Sozinhos” varia. “Somente” não']],['Palavra','Exemplo','Regra'],29)
 +av('Resumo para a véspera',['“Haver” no sentido de existir e “fazer” indicando tempo: singular.','“Se” sem preposição: o verbo segue o que vem depois.','“Se” com preposição: singular.','“A maioria de” mais plural: as duas formas.'])),
],[
('Assinale a frase correta.',['Haviam muitos candidatos na sala.','Fazem três meses que o edital saiu.','*Existem dúvidas sobre o resultado.','Devem haver outras vagas.'],'“Existir” concorda com “dúvidas”. O correto nas outras seria “havia”, “faz” e “deve haver”.'),
('Complete: “A lista dos documentos exigidos ___ no edital, e ___ apenas dois dias para a entrega.”',['*está, faltam','estão, faltam','está, falta','estão, falta'],'O núcleo do primeiro sujeito é “lista”. No segundo caso, quem falta são “dois dias”.'),
('em “Precisam-se de atendentes com experiência”, a concordância está correta.',False,'Há preposição (“de”). O verbo fica no singular: precisa-se de atendentes.'),
('Em qual frase o verbo pode ficar no singular ou no plural?',['Os servidores chegaram cedo.','Existem falhas no sistema.','Alugam-se salas.','*A maioria dos inscritos compareceu à prova.'],'Com “a maioria de” mais plural, valem “compareceu” e “compareceram”.'),
('Assinale a frase em que a concordância nominal está correta.',['Ela ficou meia nervosa antes da prova.','*Seguem anexas as certidões solicitadas.','Havia menas pessoas na fila.','É proibido a entrada de animais.'],'“Anexas” acompanha “certidões”. O correto nas outras: “meio nervosa”, “menos pessoas” e “é proibida a entrada”.'),
('a frase “Vendem-se terrenos neste bairro” está correta, pois equivale a “Terrenos são vendidos neste bairro”.',True,'Sem preposição, “terrenos” é o sujeito. Por isso, o verbo vai para o plural.'),
('Assinale a frase em que “bastante” está empregado corretamente.',['Há bastante motivos para o recurso.','Os alunos estavam bastantes cansados.','*Recebemos bastantes pedidos de revisão.','As provas foram bastantes difíceis.'],'Troque por “muitos”: muitos pedidos, logo “bastantes pedidos”. Antes de adjetivo, equivale a “muito” e não varia.'),
('Passe “Houve um problema na inscrição” para o plural de “problema”.',['Houveram problemas na inscrição.','*Houve problemas na inscrição.','Haviam problemas na inscrição.','Houveram-se problemas na inscrição.'],'No sentido de existir ou acontecer, “haver” não tem sujeito e fica no singular.'),
('em “Mais de um candidato deixaram a sala”, a concordância segue a norma-padrão.',False,'“Mais de um” leva o verbo ao singular: mais de um candidato deixou a sala.'),
('Assinale a frase correta.',['*Fui eu que escrevi o relatório.','Fui eu que escreveu o relatório.','Os Estados Unidos assinou o acordo.','Deu duas horas no relógio da praça.'],'Com “que”, o verbo segue a palavra anterior: eu escrevi. Nas outras: “assinaram” e “deram duas horas”.'),
],[5,10],extra=menor,letra_css=' style="font-size:245pt;height:112mm"')

T1='''<div class="aviso" style="margin-top:0;margin-bottom:6mm"><h3 style="margin-top:0">Texto 1</h3><p>A biblioteca do bairro reabriu na segunda-feira, depois de quase um ano fechada. O prédio ganhou rampa, iluminação nova e uma sala para crianças. O acervo, porém, continua o mesmo: boa parte dos livros tem mais de vinte anos.</p><p>“A reforma trouxe as pessoas de volta”, conta a bibliotecária. “Agora precisamos dar a elas um motivo para ficar.”</p></div>'''
T2='''<div class="aviso" style="margin-top:0;margin-bottom:6mm"><h3 style="margin-top:0">Texto 2</h3><p>Meu vizinho comprou um relógio que conta passos, mede o sono e avisa quando é hora de beber água. Perguntei se estava mais saudável. “Não sei”, respondeu, “mas nunca estive tão bem informado sobre o meu cansaço.”</p></div>'''
modulo('portugues/03-interpretacao','Português para concursos, módulo 3','Interpretação<br>de texto','“”','Como achar a resposta no texto e fugir das alternativas falsas. Com 10 questões inéditas.',[
('Dois tipos de pergunta',
 tab([['<b>Compreensão</b>','“Segundo o texto”, “o autor afirma”','Está escrita. Volte e localize.'],['<b>Interpretação</b>','“Infere-se”, “conclui-se”, “depreende-se”','Não está escrita, mas o texto dá a prova.']],['Tipo','Como a banca pergunta','Onde está a resposta'],24)
 +'<h3>O passo a passo</h3>'+tab([[f'<b>{i}</b>',t] for i,t in enumerate(['Leia primeiro o enunciado. Ele diz o que procurar.','Leia o texto inteiro uma vez, sem marcar tudo.','Resuma cada parágrafo em poucas palavras.','Volte ao trecho que prova a resposta.','Elimine as alternativas que o texto não sustenta.'],1)])
 +'<h3>Os três erros plantados nas alternativas</h3>'
 +tab([['<b>Extrapolar</b>','Diz mais do que o texto disse'],['<b>Reduzir</b>','Pega um detalhe e trata como ideia principal'],['<b>Contradizer</b>','Diz o contrário, às vezes trocando só uma palavra']],['Erro','O que faz'],30)
 +av(c('Cuidado')+' com “sempre”, “nunca”, “todos”, “apenas” e “somente”. Só marque se o texto disser isso mesmo.')),
('O que o texto diz sem dizer',
 tab([['<b>Pressuposto</b>','Uma palavra do texto garante a ideia','“Ele <b>parou</b> de fumar.” Logo, fumava.'],
 ['<b>Subentendido</b>','Depende da situação','“Está frio aqui.” Talvez queira que fechem a janela.'],
 ['<b>Ironia</b>','Diz uma coisa para sugerir outra, em geral a oposta','“Que pontualidade!”, a quem chegou tarde.'],
 ['<b>Ambiguidade</b>','A frase permite dois sentidos','“O chefe falou com a servidora em sua sala.” Sala de quem?'],
 ['<b>Polissemia</b>','Uma palavra com vários sentidos','banco da praça, banco de dados'],
 ['<b>Intertextualidade</b>','Um texto lembra outro','Paródia, citação, referência']],['Conceito','O que é','Exemplo'],27)
 +'<h3>Palavras que ligam ideias</h3>'
 +tab([['Oposição','mas, porém, contudo, no entanto'],['Concessão','embora, ainda que, apesar de'],['Causa','porque, já que, visto que'],['Conclusão','portanto, logo, por isso'],['Condição','se, caso, desde que'],['Finalidade','para que, a fim de']],['Relação','Conectivos'],30)),
('Tipos, gêneros e figuras',
 tab([['Narrativo','Conta fatos no tempo','conto, crônica, notícia'],['Descritivo','Mostra como algo é','retrato, trechos de guia'],['Expositivo','Explica um assunto','verbete, divulgação científica'],['Argumentativo','Defende uma opinião','editorial, artigo de opinião'],['Instrucional','Ensina ou ordena','receita, manual, edital']],['Tipo','Função','Onde aparece'],27)
 +'<h3>Figuras mais cobradas</h3>'
 +tab([['Metáfora','Comparação sem “como”: “O edital é um mapa.”'],['Comparação','Com “como”: “Lê como um detetive.”'],['Metonímia','Parte pelo todo, autor pela obra: “Li Machado.”'],['Hipérbole','Exagero: “Estudei um milhão de horas.”'],['Personificação','Ação humana em coisas: “O relógio zombou de mim.”'],['Eufemismo','Suaviza: “Ele nos deixou.”'],['Antítese','Ideias opostas: “Dormiu tarde e acordou cedo.”']],['Figura','Como reconhecer'],27)
 +av('Resumo para a véspera',['Ache a prova no texto antes de marcar.','“Segundo o texto”: localize. “Infere-se”: deduza.','Desconfie de palavras absolutas.','Sua opinião sobre o tema não conta.'])),
],[
('De acordo com o texto 1, a reforma:',['renovou os livros da biblioteca.','*melhorou o prédio, mas não o acervo.','durou mais de dois anos.','fechou a sala das crianças.'],'O prédio ganhou melhorias, mas “o acervo, porém, continua o mesmo”.'),
('Na fala “precisamos dar a elas um motivo para ficar”, a bibliotecária sugere que:',['o prédio deve ser fechado outra vez.','os visitantes não gostaram da reforma.','as crianças devem sair da nova sala.','*falta melhorar o que a biblioteca oferece.'],'O texto liga a fala aos livros antigos. As pessoas voltaram; falta oferta para mantê-las.'),
('No texto 1, “porém” introduz uma ideia de:',['*oposição.','causa.','condição.','finalidade.'],'O prédio mudou, mas os livros não. São ideias que se opõem.'),
('a partir do texto 1, é correto afirmar que todos os livros da biblioteca têm mais de vinte anos.',False,'O texto diz “boa parte dos livros”. Trocar “boa parte” por “todos” é extrapolar.'),
('A palavra “reabriu”, no texto 1, permite concluir que a biblioteca:',['mudou de bairro.','foi construída há um ano.','*já havia funcionado antes.','passou a cobrar entrada.'],'O prefixo “re-” indica repetição. É um pressuposto: só reabre o que já esteve aberto.'),
('O humor do texto 2 está em:',['o relógio ser caro.','*o vizinho ter dados, mas não saber se está mais saudável.','o vizinho beber pouca água.','o narrador também querer um relógio.'],'Ele sabe tudo sobre o cansaço, mas não sabe dizer se a saúde melhorou.'),
('No texto 2, a resposta do vizinho tem tom:',['agressivo.','técnico.','*irônico.','instrucional.'],'Ele apresenta como vantagem estar bem informado sobre o próprio cansaço.'),
('o texto 2 afirma que relógios desse tipo fazem mal à saúde.',False,'O texto não diz isso. O vizinho apenas não sabe se ficou mais saudável.'),
('Em “O despertador gritou às cinco da manhã”, há:',['metonímia.','antítese.','eufemismo.','*personificação.'],'Gritar é ação de pessoa ou de animal, aqui atribuída a um objeto.'),
('Assinale a frase ambígua.',['*A professora encontrou a aluna com o seu irmão.','A professora chegou às oito horas.','O aluno entregou o próprio trabalho.','A aluna perdeu o livro que comprou ontem.'],'O irmão pode ser da professora ou da aluna. As outras frases têm um sentido só.'),
],[3,6,10],extra=' style="font-size:50pt"',letra_css=' style="height:100mm;padding-top:32mm"',antes={1:T1,6:T2})
