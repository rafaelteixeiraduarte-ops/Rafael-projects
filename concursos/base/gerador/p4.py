from kit import *
T='''<div class="aviso" style="margin-top:0;margin-bottom:6mm"><p>Toda manhã, seu Joaquim varre a calçada antes de abrir a banca. Varre a dele e a do vizinho, que nunca agradece. Um dia perguntei por quê. “Sujeira não lê número de porta”, respondeu. Depois disso, o vizinho comprou uma vassoura. Ainda não a usou, mas já a deixa à vista.</p></div>'''
def sec(t): return f'<h3 style="margin-top:0;margin-bottom:4mm">{t}</h3>'
qs=[
('Ao dizer “Sujeira não lê número de porta”, seu Joaquim defende que:',['*o cuidado com a rua não deve parar no limite de cada casa.','o vizinho deveria trocar o número da porta.','a prefeitura não limpa a calçada.','só os donos de banca devem varrer.'],'A sujeira passa de uma calçada para a outra. Por isso, ele limpa as duas.'),
('O trecho final, sobre a vassoura do vizinho, sugere que ele:',['passou a varrer todos os dias.','devolveu a vassoura.','*quer parecer disposto, mas ainda não ajuda.','discutiu com o narrador.'],'Ele comprou a vassoura e a deixa à vista, mas “ainda não a usou”.'),
('Em “Ainda não a usou”, o pronome “a” retoma:',['calçada.','banca.','porta.','*vassoura.'],'O pronome evita repetir “vassoura”, citada na frase anterior.'),
('Assinale a frase com crase correta.',['O guarda voltou à pé.','*O guarda foi à praça.','O guarda começou à falar.','O guarda entregou à ele o aviso.'],'Foi ao parque, foi à praça. Não há crase antes de palavra masculina, verbo e “ele”.'),
('Assinale a concordância correta.',['Fazem dois anos que moro aqui.','Haviam pessoas na fila.','*Faltam três dias para a prova.','Aluga-se quartos.'],'O sujeito é “três dias”. Nas outras: faz, havia e alugam-se.'),
('Assinale a frase pontuada corretamente.',['A prova do concurso, será no domingo.','Os guardas, receberam o uniforme.','O portão, fecha às oito.','*Se chover, leve capa.'],'A oração com “se” veio antes e pede vírgula. As outras separam sujeito e verbo.'),
('Assinale a regência correta.',['*Obedeça às regras do local.','Obedeça as regras do local.','Prefiro correr do que nadar.','Assisti o treinamento.'],'Obedecer pede “a”. Nas outras: às regras, prefiro correr a nadar e assisti ao treinamento.'),
('Assinale a colocação correta do pronome.',['Me disseram a verdade.','Não disseram-me a verdade.','*Nunca me disseram a verdade.','Quando disseram-me, saí.'],'“Nunca” puxa o pronome para antes. E a frase não começa com “me”.'),
('Em “Embora estivesse cansado, terminou a ronda”, “embora” indica:',['causa.','*concessão.','condição.','conclusão.'],'O cansaço seria um obstáculo, mas não impediu a ação.'),
('Assinale a alternativa com todas as palavras escritas corretamente.',['excessão, privilégio, analisar','exceção, previlégio, analizar','excesão, privilégio, analizar','*exceção, privilégio, analisar'],'“Exceção” é com “ç”, “privilégio” é com “i” e “analisar” é com “s”.'),
# matemática
('Um salário de R$ 2.459,60 sofreu desconto de 10%. O valor recebido foi:',['R$ 2.113,64.','R$ 2.245,96.','*R$ 2.213,64.','R$ 2.449,60.'],'10% de 2.459,60 são 245,96. E 2.459,60 menos 245,96 dá 2.213,64.'),
('Seis pintores fazem um muro em 10 dias. No mesmo ritmo, quatro pintores fazem o muro em:',['12 dias.','*15 dias.','8 dias.','20 dias.'],'São 6 × 10 = 60 dias de trabalho. Divididos por 4 pintores: 15 dias.'),
('Um candidato tirou 7, 8, 6 e 9. A média das notas é:',['7,0.','7,2.','8,0.','*7,5.'],'7 + 8 + 6 + 9 = 30. E 30 dividido por 4 é 7,5.'),
('Em uma prova de 40 questões, Lia acertou 3/5. Quantas ela errou?',['*16','24','20','15'],'3/5 de 40 são 24 acertos. E 40 menos 24 são 16 erros. A pergunta é sobre os erros.'),
('R$ 1.200,00 aplicados a juros simples de 2% ao mês, por 5 meses, rendem:',['R$ 100,00.','R$ 24,00.','*R$ 120,00.','R$ 240,00.'],'1.200 × 0,02 × 5 = 120.'),
('A negação de “Todos os candidatos chegaram cedo” é:',['Nenhum candidato chegou cedo.','*Pelo menos um candidato não chegou cedo.','Todos os candidatos chegaram tarde.','Alguns candidatos chegaram cedo.'],'Basta um caso contrário para negar “todos”.'),
('Observe: 2, 5, 11, 23. O próximo número é:',['46.','35.','44.','*47.'],'Cada número é o dobro do anterior mais 1: 23 × 2 + 1 = 47.'),
('Um pátio retangular mede 12 m por 8,5 m. Sua área é:',['*102 m².','96 m².','41 m².','120 m².'],'12 × 8,5 = 102. O valor 41 é o perímetro.'),
('A frase “Se chove, então o portão fecha” equivale a:',['Se não chove, então o portão não fecha.','Se o portão fecha, então chove.','*Se o portão não fecha, então não chove.','Chove e o portão não fecha.'],'Inverta a ordem e negue as duas partes.'),
('Uma caixa tem 5 fichas azuis, 3 verdes e 2 brancas. Ao retirar uma, a chance de ser verde é:',['20%.','33%.','50%.','*30%.'],'São 3 verdes em 10 fichas: 3/10 = 30%.'),
# leis e município
('Pela Lei Orgânica, Visconde de Mauá é, em Resende:',['*o 4º distrito.','o 1º distrito.','um município vizinho.','o 7º distrito.'],'O 1º distrito é o Centro e o 7º é Engenheiro Passos (art. 5º).'),
('O mandato da Mesa da Câmara de Resende é de:',['1 ano.','*2 anos.','3 anos.','4 anos.'],'Art. 50 da Lei Orgânica. O mandato de 4 anos é o do Prefeito.'),
('O veto do Prefeito é rejeitado pelo voto da:',['maioria simples dos presentes.','totalidade dos vereadores.','unanimidade da Mesa.','*maioria absoluta dos vereadores.'],'Art. 61, § 4º, da Lei Orgânica, em votação aberta.'),
('Se o Prefeito não se manifestar sobre um projeto dentro do prazo, ocorre:',['o veto.','o arquivamento.','*a sanção.','a devolução à Câmara.'],'O silêncio importa sanção (art. 61, § 3º, da Lei Orgânica).'),
('Pelo Estatuto dos Servidores, a licença à gestante dura:',['120 dias.','150 dias.','90 dias.','*180 dias.'],'Art. 105, com a mudança da Lei nº 2.690/2009.'),
('Faltar 60 dias alternados em 12 meses, sem justificativa, caracteriza:',['abandono de cargo.','*inassiduidade habitual.','licença especial.','disponibilidade.'],'Art. 225 do Estatuto. Abandono exige mais de 30 dias seguidos.'),
('O servidor em disponibilidade volta ao trabalho por:',['*aproveitamento.','reversão.','recondução.','reintegração.'],'Art. 47 do Estatuto. Reversão é a volta do aposentado.'),
('A comissão do processo disciplinar é formada por:',['2 vereadores.','5 secretários.','*3 servidores estáveis.','1 juiz e 2 servidores.'],'Art. 235 do Estatuto dos Servidores.'),
('Resende recebeu o título de cidade em:',['1744.','1801.','1905.','*1848.'],'Foi em 13 de julho de 1848. Em 1801, tornou-se vila.'),
('Porto Real foi desmembrado de Resende por lei de:',['*1995.','1988.','1943.','2001.'],'Lei estadual nº 2.494, de 28 de dezembro de 1995. Itatiaia saiu em 1988.'),
# guarda
('Pela Constituição, as guardas municipais destinam-se à proteção de:',['rodovias federais.','fronteiras.','*bens, serviços e instalações do Município.','presídios estaduais.'],'Art. 144, § 8º. O texto não mudou com a EC nº 142/2026.'),
('Está na lista de órgãos do art. 144, após a EC nº 142/2026:',['a polícia ferroviária federal.','a guarda portuária.','a Força Nacional.','*a polícia municipal.'],'As polícias municipais entraram no inciso VII. A polícia ferroviária federal saiu.'),
('A corregedoria é obrigatória na guarda que:',['*usa arma de fogo.','tem menos de 10 guardas.','não tem uniforme.','atua em escolas.'],'Também é exigida quando há mais de 50 servidores (art. 13, I, da Lei nº 13.022/2014).'),
('Sobre a relação entre guarda e regulamento militar, é correto afirmar que a guarda:',['segue o regulamento do Exército.','segue o regulamento da Polícia Militar.','*não pode ficar sujeita a regulamento disciplinar militar.','escolhe o regulamento por portaria.'],'Art. 14, parágrafo único, da Lei nº 13.022/2014.'),
('Municípios vizinhos podem compartilhar os serviços da guarda por meio de:',['decreto estadual.','*consórcio público.','acordo verbal.','ordem judicial.'],'Art. 8º da Lei nº 13.022/2014. A lei fala em municípios limítrofes.'),
('A idade mínima para ingressar na guarda, segundo a Lei nº 13.022/2014, é:',['16 anos.','20 anos.','21 anos.','*18 anos.'],'Art. 10, V.'),
('Ninguém será obrigado a fazer ou deixar de fazer algo senão em virtude de:',['portaria.','costume.','*lei.','ordem verbal.'],'É o princípio da legalidade, no art. 5º, II, da Constituição.'),
('Sem consentimento do morador, é permitido entrar na casa:',['*em caso de flagrante delito.','por ordem do Prefeito.','à noite, por ordem judicial.','sempre que houver denúncia anônima.'],'Art. 5º, XI. Também cabe em desastre ou socorro, a qualquer hora. Por ordem judicial, só durante o dia.'),
('A Constituição permite reunião pacífica em local aberto ao público, desde que haja:',['autorização do Prefeito.','pagamento de taxa.','presença da imprensa.','*prévio aviso à autoridade competente.'],'Art. 5º, XVI. Não depende de autorização, deve ser sem armas e não pode frustrar outra reunião já marcada.'),
('Segundo o STF (Tema 656), as guardas municipais:',['só podem vigiar prédios públicos.','*podem fazer policiamento ostensivo e comunitário, respeitados os outros órgãos.','substituem a Polícia Civil nas investigações.','são subordinadas ao Governador.'],'Decisão de 2025 no RE 608.588. A investigação continua com a polícia judiciária.'),
]
cor=[4,7,10,15,20,25,30,35,40]
modulo('guarda/02-simulado','Guarda Municipal de Resende','Simulado','40','40 questões inéditas, 4 alternativas e 3 horas de prova. Com gabarito comentado.',[
('Como fazer este simulado',
 '<p>O edital da Guarda Municipal de Resende ainda não saiu. Este simulado segue o formato que o <b>IGECS</b>, a banca contratada, anunciou para a Guarda Municipal de Monte Mor (SP), em dezembro de 2026: <b class="c">40 questões, 4 alternativas e 3 horas</b>. A divisão por matéria é nossa.</p>'
 +tab([['Português','1 a 10'],['Matemática e raciocínio lógico','11 a 20'],['Leis de Resende e município','21 a 30'],['Guarda Municipal e Constituição','31 a 40']],['Matéria','Questões'],60)
 +'<h3>Regras</h3><ul><li>Separe 3 horas, sem celular e sem consulta.</li><li>Marque tudo na folha de respostas antes de ver o gabarito.</li><li>Depois, corrija e anote o motivo de cada erro.</li></ul>'
 +'<h3>Seu resultado</h3>'+tab([['Português','','','' ],['Matemática','','',''],['Leis de Resende','','',''],['Guarda','','',''],['<b>Total</b>','','','']],['Matéria','Acertos','Faltou estudar','Errei por pressa'],34)
 +av('Acertou menos de 6 em uma matéria? Comece a próxima semana por ela.')),
('Folha de respostas',
 '<p>Preencha com A, B, C ou D.</p><div class="duas" style="margin-top:5mm">'+''.join('<table><tr><th style="width:30%">Questão</th><th>Resposta</th></tr>'+''.join(f'<tr><td>{i}</td><td></td></tr>' for i in range(a,a+20))+'</table>' for a in (1,21))+'</div>'),
],qs,cor,seo='Guarda Municipal de Resende',letra_css=' style="font-size:290pt"',
antes={1:sec('Português')+T,11:sec('Matemática e raciocínio lógico'),21:sec('Leis de Resende e município'),31:sec('Guarda Municipal e Constituição')},gcortes=[10,20,30,40])
# conferência da matemática
assert round(2459.60*.9,2)==2213.64 and 60/4==15 and 30/4==7.5 and 40-40*3/5==16 and 1200*.02*5==120 and 23*2+1==47 and 12*8.5==102
assert int(129612*.003)==388
