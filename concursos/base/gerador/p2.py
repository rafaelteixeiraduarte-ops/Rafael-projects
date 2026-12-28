from kit import *
modulo('portugues/04-pontuacao','Português para concursos, módulo 4','Pontuação',';','Onde a vírgula entra, onde ela é proibida e 10 questões inéditas comentadas.',[
('Comece pela proibição',
 '<p>A ordem direta da frase não leva vírgula entre suas partes principais.</p><div class="conta" style="font-size:18pt">quem + verbo + complemento = <span class="c">sem vírgula</span></div>'
 +'<h3>Nunca separe com uma vírgula</h3>'
 +tab([['Sujeito e verbo','Os candidatos aprovados, assinaram a lista.','Os candidatos aprovados assinaram a lista.'],['Verbo e complemento','O fiscal recolheu, as provas.','O fiscal recolheu as provas.'],['Nome e complemento','A entrega, dos documentos termina hoje.','A entrega dos documentos termina hoje.']],['Entre','Errado','Certo'],24)
 +'<h3>O teste do par</h3><p>Algo pode entrar no meio, desde que fique entre <b>duas</b> vírgulas. Tire o trecho: a frase deve continuar completa.</p>'
 +tab([['O fiscal<b class="c">,</b> na saída<b class="c">,</b> recolheu as provas.','Certo: as duas vírgulas estão lá.'],['O fiscal<b class="c">,</b> na saída recolheu as provas.','Errado: falta fechar.']])
 +av(c('Atenção:')+' vírgula não marca respiração. Ela marca a estrutura da frase.')),
('Quando usar a vírgula',
 tab([['Lista de itens','Leve caneta, documento e água.'],
 ['Chamar alguém (vocativo)','Candidatos, guardem o celular.'],
 ['Explicação sobre um nome (aposto)','Resende, cidade do Sul Fluminense, fica perto da serra.'],
 ['Tempo ou lugar antes do verbo','Na manhã de domingo, os portões abriram cedo.'],
 ['Oração com “quando”, “se”, “embora” antes da principal','Quando o sinal tocou, todos entraram.'],
 ['Antes de mas, porém, contudo','Estudou pouco, mas passou.'],
 ['“Porém”, “portanto” no meio da frase','O prazo, porém, acabou.'],
 ['Verbo escondido','Eu estudo de manhã; ela, à noite.'],
 ['Expressões como “isto é”, “por exemplo”','Chegue cedo, isto é, antes das 7 horas.']],['Situação','Exemplo'],44)
 +'<h3>Quando é opcional</h3><p>Tempo ou lugar <b>curto</b> no começo: “Hoje(,) saiu o edital”.</p>'
 +'<h3>Vírgula antes de “e”</h3><p>Em geral, não. É aceita quando os sujeitos são diferentes: “O portão fechou, e os atrasados reclamaram”.</p>'),
('A vírgula que muda o sentido',
 tab([['Os servidores <b>que fizeram o curso</b> terão aumento.','Só os que fizeram o curso.'],['Os servidores<b class="c">,</b> que fizeram o curso<b class="c">,</b> terão aumento.','Todos os servidores. E todos fizeram o curso.']],['Frase','Quem terá aumento'],55)
 +'<p style="margin-top:4mm">Sem vírgulas, a oração <b>restringe</b>. Com vírgulas, ela <b>explica</b>. É uma das trocas favoritas das bancas.</p>'
 +'<h3>Os outros sinais</h3>'
 +tab([['Ponto e vírgula','Separa partes longas ou itens que já têm vírgula'],['Dois-pontos','Anunciam lista, explicação ou fala'],['Travessão','Marca fala ou destaca um trecho'],['Parênteses','Trazem informação secundária'],['Aspas','Marcam citação, ironia ou palavra fora do comum'],['Reticências','Indicam interrupção ou suspense']],['Sinal','Uso principal'],32)
 +av('Resumo para a véspera',['Entre sujeito e verbo: nunca uma vírgula só.','Trecho no meio: duas vírgulas ou nenhuma.','“Que” com vírgulas: todos. Sem vírgulas: só alguns.','Oração com “quando” ou “se” no começo: vírgula.'])),
],[
('Assinale a frase pontuada corretamente.',['Os alunos do curso noturno, chegaram cedo.','O edital publicado ontem, traz novas vagas.','*Os inscritos, segundo a banca, receberão o cartão por e-mail.','A banca divulgou, o gabarito.'],'O trecho “segundo a banca” está entre duas vírgulas. As outras separam o sujeito do verbo ou o verbo do complemento.'),
('na frase “Candidatos, desliguem os celulares”, a vírgula é obrigatória.',True,'“Candidatos” é vocativo, usado para chamar alguém. Vocativo sempre fica isolado.'),
('Em “Os guardas, que passaram pelo treinamento, usarão o novo uniforme”, entende-se que:',['*todos os guardas passaram pelo treinamento.','só alguns guardas passaram pelo treinamento.','nenhum guarda usará o uniforme.','o treinamento ainda não ocorreu.'],'Entre vírgulas, a oração é explicativa e vale para todos os guardas citados.'),
('Na frase “Ana prefere direito; Bruno, matemática”, a vírgula indica:',['um chamamento.','uma explicação.','uma enumeração.','*a omissão do verbo “prefere”.'],'O sentido é “Bruno prefere matemática”. A vírgula ocupa o lugar do verbo.'),
('Assinale a alternativa em que a vírgula pode ser retirada sem erro.',['Se chover, a prova será adiada.','*Ontem, saiu o resultado.','Maria, venha aqui.','Resende, cidade fluminense, cresceu.'],'“Ontem” é curto e indica tempo. Nesse caso, a vírgula é opcional.'),
('a frase “O portão fechou, porém alguns ainda esperavam” está pontuada corretamente.',True,'Usa-se vírgula antes de “porém” quando ele liga duas orações.'),
('Complete com o sinal adequado: “Leve três itens ___ caneta, documento e cartão de inscrição.”',['ponto e vírgula','vírgula','*dois-pontos','reticências'],'Os dois-pontos anunciam a lista que vem a seguir.'),
('Assinale a frase com erro de pontuação.',['Quando a prova acabou, saímos.','O professor, muito paciente, repetiu a regra.','Estudei, revisei e descansei.','*A inscrição dos candidatos, termina na sexta-feira.'],'“A inscrição dos candidatos” é o sujeito. Não pode haver vírgula entre ele e “termina”.'),
('em “O recurso, portanto será aceito”, a pontuação está correta.',False,'Falta fechar o par: “O recurso, portanto, será aceito”.'),
('Assinale a reescrita correta de “Todos entraram quando o sinal tocou”.',['*Quando o sinal tocou, todos entraram.','Quando o sinal, tocou todos entraram.','Quando, o sinal tocou todos entraram.','Quando o sinal tocou todos, entraram.'],'A oração com “quando” passou para o começo e fica separada por vírgula.'),
],[5,10],extra=' style="font-size:54pt"',letra_css=' style="font-size:260pt;height:122mm;padding-bottom:22mm"')

modulo('portugues/05-regencia','Português para concursos, módulo 5','Regência','de','Que preposição o verbo pede? Os casos mais cobrados e 10 questões inéditas comentadas.',[
('O que é regência',
 '<p>É a relação entre uma palavra e o seu complemento. Na prática, a pergunta é uma só: <b>pede preposição? Qual?</b></p><div class="conta" style="font-size:20pt">quem obedece, obedece <span class="c">a</span> alguém</div>'
 +'<h3>O mesmo verbo pode mudar de sentido</h3>'
 +tab([['<b>Assistir</b>','ver: assisti <b class="c">ao</b> jogo','ajudar: o médico assistiu <b>o</b> paciente'],
 ['<b>Aspirar</b>','desejar: aspiro <b class="c">ao</b> cargo','respirar: aspirou <b>o</b> pó'],
 ['<b>Visar</b>','ter como meta: visa <b class="c">ao</b> lucro','mirar ou dar visto: visou <b>o</b> cheque'],
 ['<b>Querer</b>','gostar: quero <b class="c">aos</b> meus pais','desejar: quero <b>o</b> cargo'],
 ['<b>Implicar</b>','ter birra: implica <b class="c">com</b> o irmão','causar: o atraso implica <b>multa</b>']],['Verbo','Com preposição','Sem preposição'],20)
 +'<p style="margin-top:4mm">“Assistir” no sentido de ajudar também aceita “a”. No sentido de ver, a norma-padrão exige “a”.</p>'
 +av(c('Pegadinha:')+' “implicar em multa” é comum na fala, mas a forma tradicional, preferida nas provas, é “implicar multa”.')),
('Verbos que mais caem',
 tab([['Obedecer, desobedecer','<b class="c">a</b>','Obedeça <b>ao</b> regulamento.'],
 ['Preferir','<b class="c">a</b>','Prefiro café <b>a</b> chá.'],
 ['Ir, chegar','<b class="c">a</b>','Cheguei <b>ao</b> local de prova.'],
 ['Morar, residir','<b class="c">em</b>','Moro <b>em</b> Resende.'],
 ['Simpatizar, antipatizar','<b class="c">com</b>','Simpatizo <b>com</b> a ideia.'],
 ['Lembrar-se, esquecer-se','<b class="c">de</b>','Lembrei-me <b>do</b> prazo.'],
 ['Lembrar, esquecer','sem','Lembrei o prazo.'],
 ['Namorar','sem','Ana namora Pedro.'],
 ['Pagar, perdoar','coisa: sem<br>pessoa: <b class="c">a</b>','Paguei a conta <b>ao</b> dono.'],
 ['Informar, avisar','dois jeitos','Informei o prazo <b>ao</b> aluno.<br>Informei o aluno <b>do</b> prazo.'],
 ['Proceder (realizar)','<b class="c">a</b>','Procederam <b>à</b> contagem.']],['Verbo','Preposição','Exemplo'],34)
 +av(c('Pegadinha:')+' não diga “prefiro mais café do que chá”. “Preferir” já traz a ideia de “mais” e pede “a”.')),
('Nomes e o “que” no meio',
 '<div>'+tab([['<b class="c">a</b>','acessível, alheio, favorável, imune, inerente, obediência, preferível, relativo'],['<b class="c">de</b>','capaz, digno, desprovido, isento'],['<b class="c">com</b>','compatível, contente, cuidadoso'],['<b class="c">em</b>','residente, perito, versado'],['mais de uma','apto <b>a</b> ou <b>para</b>, ansioso <b>por</b> ou <b>para</b>']],['Preposição','Nomes que a pedem'],24)+'</div>'
 +'<h3>A preposição vai para antes do “que”</h3><p>Pergunte ao verbo que vem depois.</p>'
 +tab([['O cargo <b class="c">a</b> que aspiro','Aspiro <b>a</b> um cargo.'],['O filme <b class="c">a</b> que assisti','Assisti <b>a</b> um filme.'],['Os livros <b class="c">de</b> que preciso','Preciso <b>de</b> livros.'],['A pessoa <b class="c">em</b> quem confio','Confio <b>em</b> uma pessoa.']],['Certo','Por quê'],50)
 +'<h3>“O” ou “lhe”?</h3><p>Verbo sem preposição: <b>o, a</b> (vi-o). Verbo com “a” e pessoa: <b>lhe</b> (obedeço-lhe). Com “assistir” no sentido de ver, use “a ele”: assisti a ele.</p>'
 +av('Resumo para a véspera',['Assistir (ver), aspirar (desejar), visar (meta): “a”.','Obedecer: “a”. Namorar: sem preposição.','Preferir uma coisa “a” outra.','Lembrar-se “de”. Lembrar, sem preposição.'])),
],[
('Assinale a frase que segue a norma-padrão.',['Assistimos o jogo pela televisão.','Prefiro estudar do que dormir.','*Os servidores obedecem ao estatuto.','Cheguei na escola às sete horas.'],'Quem obedece, obedece a algo. Nas outras: “assistimos ao jogo”, “estudar a dormir” e “cheguei à escola”.'),
('Complete: “O cargo ___ que aspiro exige curso superior, e o livro ___ que preciso está esgotado.”',['de, a','*a, de','em, de','a, a'],'Aspirar, no sentido de desejar, pede “a”. Precisar pede “de”.'),
('em “O atraso implicará desconto no salário”, a regência está correta.',True,'No sentido de causar, “implicar” é usado sem preposição na norma tradicional.'),
('Em qual frase “aspirar” significa “desejar”?',['O aparelho aspira o pó do tapete.','Aspirei o perfume das flores.','Ela aspirou a fumaça e tossiu.','*O jovem aspira a uma vaga na Guarda Municipal.'],'Com esse sentido, o verbo pede a preposição “a”. Nas outras, significa respirar ou sugar.'),
('Assinale a frase correta.',['*Esqueci-me do documento.','Esqueci do documento.','Esqueci-me o documento.','Me esqueci o documento.'],'Com pronome, usa-se “de”: esqueci-me do documento. Sem pronome: esqueci o documento.'),
('na frase “Paguei o eletricista ontem”, a regência segue a norma-padrão tradicional.',False,'Paga-se algo a alguém. O correto é “Paguei ao eletricista ontem”.'),
('Assinale a alternativa em que a preposição está correta.',['O regulamento é acessível de todos.','A função é compatível a seu perfil.','*O servidor está apto para o cargo.','Sou favorável com a mudança.'],'“Apto” aceita “a” ou “para”. Nas outras: acessível a, compatível com e favorável a.'),
('Substitua o termo destacado: “Obedeço <b>ao diretor</b>.”',['Obedeço-o.','*Obedeço-lhe.','Obedeço-no.','Obedeço-lo.'],'O verbo pede “a” e o complemento é pessoa. Usa-se “lhe”.'),
('Assinale a frase com <b>erro</b> de regência.',['Informei o prazo ao candidato.','Informei o candidato do prazo.','Moro em Resende.','*Informei ao candidato do prazo.'],'Com dois complementos, um fica sem preposição: algo a alguém ou alguém de algo.'),
('em “O filme que assisti ontem é ótimo”, falta a preposição “a” antes de “que”, segundo a norma-padrão.',True,'Quem assiste, no sentido de ver, assiste a algo: o filme a que assisti.'),
],[5,10],extra=' style="font-size:58pt"')

modulo('portugues/06-pronomes','Português para concursos, módulo 6','Pronomes','me','Antes, no meio ou depois do verbo? Regras curtas e 10 questões inéditas comentadas.',[
('Onde colocar o pronome',
 '<p>Os pronomes me, te, se, nos, vos, o, a, lhe podem ficar em três lugares.</p>'
 +tab([['<b>Próclise</b>','antes do verbo','Não <b class="c">me</b> avisaram.'],['<b>Mesóclise</b>','no meio do verbo','Avisar-<b class="c">me</b>-ão.'],['<b>Ênclise</b>','depois do verbo','Avisaram-<b class="c">me</b>.']],['Nome','Lugar','Exemplo'],24)
 +'<h3>Palavras que puxam o pronome para antes</h3>'
 +tab([['Negação','Nunca <b>se</b> atrasa. Ninguém <b>me</b> viu.'],['Advérbio sem vírgula','Aqui <b>se</b> trabalha. Já <b>lhe</b> disse.'],['Que, quem, cujo, onde','O livro que <b>me</b> deram.'],['Conjunção: quando, se, embora, porque','Quando <b>o</b> vi, sorri.'],['Tudo, alguém, isso','Tudo <b>se</b> resolve. Isso <b>me</b> agrada.'],['Pergunta com palavra interrogativa','Quem <b>te</b> contou?'],['“Em” + verbo com -ndo','Em <b>se</b> tratando de prazos, cuidado.']],['Palavra','Exemplo'],43)
 +av(c('Repare:')+' com vírgula depois do advérbio, a força acaba. “Aqui<b>,</b> trabalha-<b>se</b>.”')),
('Depois e no meio do verbo',
 '<h3 style="margin-top:0">Depois do verbo</h3>'
 +tab([['Começo de frase','Disseram-<b class="c">me</b> a verdade. (E não “Me disseram”.)'],['Ordem afirmativa','Sente-<b class="c">se</b>, por favor.'],['Depois de vírgula, no começo da oração','Ao sair, despediu-<b class="c">se</b>.']],['Situação','Exemplo'],43)
 +'<h3>No meio do verbo</h3><p>Só com futuro, e só se nada puxar o pronome para antes.</p>'
 +tab([['Entregar-<b class="c">lhe</b>-ei o documento.','Futuro, começo de frase'],['Não <b class="c">lhe</b> entregarei o documento.','“Não” puxa para antes']])
 +'<h3>Nunca</h3><p>Pronome depois de verbo no futuro ou no particípio: “entregarei-lhe” e “tinha entregado-lhe” estão errados.</p>'
 +'<h3>O pronome muda de roupa</h3>'
 +tab([['Verbo acaba em <b>r, s, z</b>','cai a letra e entra <b>lo, la</b>','fazer + o = fazê-<b class="c">lo</b>'],['Verbo acaba em <b>m, ão, õe</b>','entra <b>no, na</b>','viram + a = viram-<b class="c">na</b>']],['Final','O que acontece','Exemplo'],32)
 +av(c('Verbos juntos:')+' “Vou dizer-lhe” e “Vou lhe dizer” são aceitos. Com palavra que atrai: “Não lhe vou dizer” ou “Não vou dizer-lhe”.')),
('Qual pronome usar',
 tab([['<b>Eu</b> ou <b>mim</b>','Trouxe o livro para <b class="c">eu</b> ler. Trouxe o livro para <b class="c">mim</b>.','“Eu” faz a ação do verbo'],['Entre','Isso fica entre <b class="c">mim</b> e você.','Depois de preposição, “mim”'],['<b>Este</b> ou <b>esse</b>','A regra é <b class="c">esta</b>: leia tudo. Leia tudo: <b class="c">essa</b> é a regra.','“Este” anuncia. “Esse” retoma'],['<b>Cujo</b>','O autor <b class="c">cujo</b> livro li.','Indica posse. Sem artigo depois'],['<b>Onde</b> ou <b>aonde</b>','A casa <b class="c">onde</b> moro. <b class="c">Aonde</b> você vai?','“Onde” só para lugar. “Aonde” com movimento']],['Dúvida','Exemplo','Regra'],19)
 +'<h3>Pronomes de tratamento</h3>'
 +tab([['Verbo e possessivo','Ficam na 3ª pessoa: Vossa Excelência <b>recebeu</b> <b>seu</b> convite?'],['Vossa','Quando você fala <b>com</b> a autoridade'],['Sua','Quando você fala <b>sobre</b> a autoridade']],None)
 +av('Resumo para a véspera',['Frase não começa com me, te, se, lhe.','Negação, “que” e “quando” puxam para antes.','Futuro: antes ou no meio, nunca depois.','Para eu fazer. Entre mim e você.','“Cujo” não aceita artigo depois.'])),
],[
('Assinale a frase em que o pronome está bem colocado.',['Me informaram o resultado.','*Não me informaram o resultado.','Não informaram-me o resultado.','Quando informaram-me, saí.'],'“Não” puxa o pronome para antes do verbo. E, na norma-padrão, a frase não começa com “me”.'),
('Complete: “Este relatório é para ___ revisar, e o segredo fica entre ___ e você.”',['mim, eu','mim, mim','eu, eu','*eu, mim'],'“Eu” é quem revisa. Depois da preposição “entre”, usa-se “mim”.'),
('a forma “Entregarei-lhe os documentos amanhã” está correta.',False,'Não se usa pronome depois de verbo no futuro. O correto é “Entregar-lhe-ei”.'),
('Substitua o termo destacado: “O fiscal vai recolher <b>as provas</b>.”',['*O fiscal vai recolhê-las.','O fiscal vai recolher-lhes.','O fiscal vai recolhê-nas.','O fiscal vai recolher-as.'],'O verbo termina em “r”, que cai. O pronome vira “las”.'),
('Assinale o uso correto de “cujo”.',['O autor cujo o livro li é famoso.','A casa cuja mora é antiga.','*A servidora cuja mesa quebrou pediu outra.','O prazo cujo terminou foi estendido.'],'“Cuja mesa” quer dizer a mesa da servidora. Há posse e não há artigo depois.'),
('em “Vossa Excelência deveis assinar vosso parecer”, a concordância está correta.',False,'Verbo e possessivo ficam na 3ª pessoa: “Vossa Excelência deve assinar seu parecer”.'),
('Em qual frase o pronome vem antes do verbo por causa de uma palavra negativa?',['Tudo se resolveu.','O aluno que se atrasou saiu.','*Ninguém se atrasou.','Quando se atrasou, avisou.'],'“Ninguém” tem sentido negativo. Nas outras, quem puxa é “tudo”, “que” e “quando”.'),
('Assinale a frase correta.',['A reunião onde discutimos o prazo foi longa.','*A rua onde moro é calma.','Onde você vai com tanta pressa?','Aonde você mora?'],'“Rua” é lugar, e morar não indica movimento. Reunião pede “em que”; com “ir”, use “aonde”.'),
('na frase “Viram-na sair do prédio”, a forma “na” está correta.',True,'O verbo termina em “m”. Nesse caso, o pronome “a” vira “na”.'),
('Assinale a frase <b>incorreta</b> segundo a norma-padrão.',['Sente-se, por favor.','Isso me preocupa.','Dir-lhe-ei a verdade.','*Embora esforçasse-se, não conseguiu.'],'“Embora” puxa o pronome para antes: “Embora se esforçasse”.'),
],[5,10],extra=' style="font-size:58pt"')
