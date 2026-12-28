from kit import *
from fractions import Fraction as Fr
assert Fr(15,100)*80==12 and 240*Fr(125,100)==300 and Fr(18,60)==Fr(3,10) and 200*Fr(120,100)*Fr(80,100)==192
assert Fr(8*15,10)==12 and 3*400==1200 and 150/2.5==60 and Fr(6*20,8)==15
assert 2000*Fr(3,100)*4==240 and Fr(1,2)+Fr(1,3)==Fr(5,6) and Fr(2,5)*150==60
assert 120*Fr(85,100)==102 and Fr(45,180)==Fr(1,4) and Fr(12*5,4)==15 and 1500*Fr(2,100)*6==180 and Fr(6+7+8+9,4)==Fr(15,2)
def barra(p,txt): return f'<svg viewBox="0 0 170 16" style="width:170mm;height:16mm;display:block;margin:3mm 0"><rect width="170" height="10" rx="2" fill="#dfe4ee"/><rect width="{170*p/100}" height="10" rx="2" fill="#c8321f"/><text x="{170*p/100/2}" y="7" text-anchor="middle" font-family="Gabarito" font-weight="700" font-size="5" fill="#fff">{p}%</text><text x="{170*p/100+4}" y="7" font-family="Gabarito" font-weight="600" font-size="4.6" fill="#18233f">{txt}</text></svg>'
def forma(d,rot): return f'<svg viewBox="0 0 60 44" style="width:52mm;height:38mm"><g fill="#e4eaf5" stroke="#1d5aa8" stroke-width="1.2">{d}</g><g font-family="Gabarito" font-weight="600" font-size="5" fill="#18233f">{rot}</g></svg>'
modulo('matematica/01-matematica','Matemática para concursos','Matemática','%','O que mais cai na prova de nível médio: contas do dia a dia e lógica, com 12 questões inéditas comentadas.',[
('Porcentagem sem fórmula','<p>Ache 10% e monte o resto. Para 10%, ande a vírgula uma casa para a esquerda.</p>'
 +barra(25,'25% é um quarto: divida por 4')+barra(50,'50% é a metade: divida por 2')
 +tab([['15% de 80','10% é 8. 5% é 4.',c('12')],['20% de 350','10% é 35. Dobre.',c('70')],['1% de 2.500','Ande duas casas.',c('25')],['75% de 200','50% é 100. 25% é 50.',c('150')]],['Conta','Como pensar','Resultado'],26)
 +'<h3>Aumento e desconto em um passo</h3>'
 +tab([['Aumento de 25%','240 × 1,25','300'],['Desconto de 10%','240 × 0,90','216'],['Que parte é 18 de 60?','18 ÷ 60 = 0,30','30%']],['Situação','Conta','Resultado'],40)
 +av(c('Pegadinha:')+' subir 20% e depois cair 20% não volta ao começo. 200 sobe para 240 e cai para <b>192</b>.')),
('Regra de três','<p>Antes da conta, faça uma pergunta: se uma coisa aumenta, a outra aumenta ou diminui?</p>'
 +tab([['As duas aumentam','<b>Direta</b>','Multiplique em cruz'],['Uma aumenta e a outra diminui','<b>Inversa</b>','Multiplique em linha']],['O que acontece','Tipo','O que fazer'],44)
 +'<h3>Direta: mais litros, mais distância</h3><p>8 litros rodam 100 km. Quantos litros para 150 km?</p><div class="aviso"><p>100 × x = 8 × 150, então x = 1.200 ÷ 100 = '+c('12 litros')+'</p></div>'
 +'<h3>Inversa: mais gente, menos dias</h3><p>6 pessoas fazem o serviço em 20 dias. E 8 pessoas?</p><div class="aviso"><p>8 × x = 6 × 20, então x = 120 ÷ 8 = '+c('15 dias')+'</p></div>'
 +'<h3>Velocidade</h3><p>Distância = velocidade × tempo. Quem anda 150 km em 2 horas e meia vai a 150 ÷ 2,5 = <b>60 km/h</b>.</p>'
 +av(c('Confira no fim:')+' com mais gente, o prazo tem de cair. Se subiu, você montou como direta.')),
('Juros, média e frações',tab([['Juros simples','capital × taxa × tempo','2.000 × 0,03 × 4 = <b>240</b>'],['Montante','capital + juros','2.000 + 240 = <b>2.240</b>'],['Média','soma ÷ quantidade','(6 + 7 + 8 + 9) ÷ 4 = <b>7,5</b>'],['Fração de um valor','divide embaixo, multiplica em cima','2/5 de 150 = <b>60</b>']],['Assunto','Conta','Exemplo'],26)
 +av(c('Atenção:')+' taxa e tempo na mesma unidade. Taxa ao mês pede tempo em meses.')
 +'<h3>Somar frações</h3><p>Iguale os números de baixo. 1/2 + 1/3 vira 3/6 + 2/6 = <b>5/6</b>.</p>'
 +'<h3>Ordem das contas</h3>'+tab([['1','Parênteses','(2 + 3) × 4 = 20'],['2','Potência e raiz','2 + 3² = 11'],['3','Multiplicação e divisão, da esquerda para a direita','12 ÷ 3 × 2 = 8'],['4','Soma e subtração, da esquerda para a direita','10 − 4 + 1 = 7']],None)),
('Áreas e medidas','<div style="display:flex;justify-content:space-between">'
 +'<div>'+forma('<rect x="8" y="8" width="44" height="24"/>','<text x="30" y="41" text-anchor="middle">base</text><text x="30" y="22" text-anchor="middle">altura × base</text>')+'</div>'
 +'<div>'+forma('<path d="M6 34 30 5 54 34z"/><path d="M30 5V34" stroke-dasharray="2 2"/>','<text x="30" y="41" text-anchor="middle">base × altura ÷ 2</text>')+'</div>'
 +'<div>'+forma('<circle cx="30" cy="20" r="16"/><path d="M30 20h16"/>','<text x="38" y="18" text-anchor="middle">r</text><text x="30" y="42.5" text-anchor="middle">3,14 × r × r</text>')+'</div></div>'
 +tab([['Área','A superfície: piso, pintura, gramado','m²'],['Perímetro','A volta: cerca, muro, rodapé','m'],['Volume','O espaço de dentro: caixa, piscina','m³']],['Medida','Quando usar','Unidade'],24)
 +'<h3>Conversões que caem</h3>'+tab([['1 km','1.000 m'],['1 m','100 cm'],['1 m²','10.000 cm²'],['1 m³','1.000 litros'],['1 hora e meia','90 minutos, ou 1,5 hora (não 1,30)']],['Medida','Vale'],36)
 +av(c('Pegadinha:')+' dobrar os lados de um quadrado multiplica a área por <b>4</b>, não por 2.')),
('Lógica: negar e trocar',tab([['Todo A é B','Algum A não é B'],['Nenhum A é B','Algum A é B'],['Algum A é B','Nenhum A é B'],['A <b>e</b> B','não A <b>ou</b> não B'],['A <b>ou</b> B','não A <b>e</b> não B'],['<b>Se</b> A, <b>então</b> B','A <b>e</b> não B']],['Frase','Negação'],44)
 +'<h3>“Se… então” tem duas trocas certas</h3>'+tab([['Inverte e nega as duas','Se não B, então não A'],['Nega a primeira ou mantém a segunda','não A ou B']],['Troca','Fica assim'],52)
 +'<p style="margin-top:3mm">Exemplo: “Se chove, a rua molha.” Equivale a “Se a rua não molha, não chove.”</p>'
 +'<h3>Quando a frase é verdadeira</h3>'+tab([['A e B','só quando as duas são verdadeiras'],['A ou B','basta uma verdadeira'],['Se A, então B','só é falsa quando A é verdadeira e B é falsa']],None)
 +av(c('Pegadinha:')+' a negação de “todos” não é “nenhum”. Basta <b>um</b> que não.')),
('Sequências e chance','<h3 style="margin-top:0">Três testes para a sequência</h3>'+tab([['1','Soma sempre o mesmo?','4, 9, 14, 19, <b>24</b>'],['2','Multiplica pelo mesmo?','3, 6, 12, 24, <b>48</b>'],['3','A diferença muda em ordem?','1, 2, 4, 7, 11, <b>16</b>']],None)
 +'<h3>Chance (probabilidade)</h3><p class="conta">o que eu quero ÷ tudo o que pode sair</p>'
 +tab([['Sair 5 em um dado','1/6'],['Sair número par em um dado','3/6 = 1/2 = 50%'],['Tirar uma bola azul de 4 azuis e 6 verdes','4/10 = 40%']],['Situação','Chance'],62)
 +av('Resumo para a véspera',['10% primeiro, o resto vem dele.','Mais gente, menos dias: regra inversa.','Juros simples: capital × taxa × tempo.','Negação de “todos”: pelo menos um não.','Se A, então B: inverte e nega as duas.'])),
],[
('Uma bota de R$ 120,00 está com 15% de desconto. O preço final é:',['R$ 105,00.','R$ 98,00.','R$ 108,00.','*R$ 102,00.'],'10% é 12 e 5% é 6. Desconto de 18: 120 − 18 = 102.'),
('Em uma turma de 180 candidatos, 45 faltaram. A porcentagem de faltas é:',['*25%.','45%.','20%.','30%.'],'45 ÷ 180 = 0,25.'),
('um valor que sobe 10% e depois cai 10% volta ao valor inicial.',False,'100 sobe para 110 e cai para 99.'),
('Cinco pedreiros fazem uma obra em 12 dias. No mesmo ritmo, quatro pedreiros fazem em:',['9 dias.','10 dias.','*15 dias.','16 dias.'],'Regra inversa: 5 × 12 = 60 e 60 ÷ 4 = 15.'),
('R$ 1.500,00 a juros simples de 2% ao mês, por 6 meses, rendem:',['R$ 90,00.','*R$ 180,00.','R$ 300,00.','R$ 1.680,00.'],'1.500 × 0,02 × 6 = 180. O valor 1.680 é o montante.'),
('Uma praça retangular tem 40 m por 25 m. Para cercar toda a volta, são necessários:',['65 m.','1.000 m.','*130 m.','90 m.'],'Volta é perímetro: 40 + 25 + 40 + 25 = 130. O valor 1.000 é a área.'),
('Uma caixa-d’água de 3 m³ comporta:',['300 litros.','30 litros.','30.000 litros.','*3.000 litros.'],'Cada metro cúbico tem 1.000 litros.'),
('A negação de “Todo guarda usa colete” é:',['Nenhum guarda usa colete.','*Algum guarda não usa colete.','Algum guarda usa colete.','Todo guarda não usa colete.'],'Para negar “todo”, basta um caso contrário.'),
('A negação de “Ana estuda e trabalha” é:',['Ana não estuda e não trabalha.','Ana estuda ou trabalha.','*Ana não estuda ou não trabalha.','Se Ana estuda, não trabalha.'],'Negue as duas partes e troque “e” por “ou”.'),
('“Se é feriado, então a escola fecha” equivale a “Se a escola não fecha, então não é feriado”.',True,'Inverteu a ordem e negou as duas partes.'),
('Observe: 2, 6, 18, 54. O próximo número é:',['108.','72.','*162.','216.'],'Cada número é o anterior vezes 3: 54 × 3 = 162.'),
('Uma urna tem 6 bolas azuis e 9 vermelhas. A chance de tirar uma azul é:',['*40%.','60%.','66%.','15%.'],'São 6 em 15: 6 ÷ 15 = 0,40.'),
],[4,8,12],seo='questões comentadas para concursos')
assert 54*3==162 and 6/15==.4 and 2*(40+25)==130

modulo('direito/01-constituicao','Direito para concursos','Constituição','5º','Artigos 5º, 37 e 41, já com as mudanças de 2025 e 2026. Com 12 questões inéditas comentadas.',[
('O que mudou em 2025 e 2026','<p>Quem estuda por apostila antiga erra aqui. O texto da Constituição mudou nestes pontos.</p>'
 +tab([['Acumular cargos<br>(art. 37, XVI, b)','Professor e cargo técnico ou científico','Professor e outro cargo <b class="c">de qualquer natureza</b>','EC nº 138/2025'],
 ['Vítimas de crime<br>(art. 5º, LXXX)','Sem inciso próprio','Direito a proteção, informação, assistência e participação no processo','EC nº 142/2026'],
 ['Crime organizado<br>(art. 5º, XLVI-A)','Sem inciso próprio','A lei criará punição mais dura para facções e milícias','EC nº 142/2026'],
 ['Salários públicos<br>(art. 37, X-A)','Sem inciso próprio','Divulgação individual em portal do ente e em portal nacional','EC nº 143/2026']],['Assunto','Antes','Agora','Emenda'],25)
 +av(c('Atenção:')+' a acumulação continua exigindo <b>horários compatíveis</b> e respeito ao teto de remuneração.')
 +'<p style="margin-top:4mm">As mudanças da segurança pública (art. 144) estão no módulo Leis da Guarda. A prova cobra o texto em vigor na data que o edital indicar.</p>'),
('O artigo 5º em resumo',tab([['II','Só a <b>lei</b> obriga a fazer ou deixar de fazer'],['III','Ninguém será torturado nem tratado de forma desumana'],['IV','Pensamento é livre, mas <b class="c">anonimato é proibido</b>'],['V','Resposta proporcional à ofensa, além de indenização'],['VI','Liberdade de consciência e de crença'],['IX','Arte, ciência e comunicação sem censura nem licença'],['X','Intimidade, vida privada, honra e imagem são invioláveis'],['XIII','Trabalho é livre, com as qualificações que a lei exigir'],['XV','Locomoção livre em tempo de paz'],['XVII','Associação livre para fins lícitos. Paramilitar, não'],['LXXIX','Proteção dos dados pessoais, inclusive digitais']],['Inciso','O que garante'],15)
 +'<h3>Crimes mais graves</h3>'+tab([['Racismo e ação de grupos armados contra a ordem constitucional','<b class="c">Inafiançáveis e imprescritíveis</b>'],['Tortura, tráfico, terrorismo e hediondos','<b class="c">Inafiançáveis</b>, sem graça nem anistia']],['Crime','Regra'],56)
 +av(c('Para lembrar:')+' só os dois primeiros não prescrevem. Tortura não está entre eles.')),
('A casa, a reunião e a prisão','<h3 style="margin-top:0">Entrar na casa sem consentimento (XI)</h3>'+tab([['Flagrante, desastre ou socorro','A <b>qualquer hora</b>'],['Ordem judicial','Só <b class="c">durante o dia</b>']],['Motivo','Quando'],52)
 +'<h3>Reunião em local aberto (XVI)</h3>'+tab([['Precisa','Ser pacífica, sem armas, com <b>aviso prévio</b>'],['Não precisa','De autorização'],['Não pode','Atrapalhar outra já marcada para o mesmo local']],None)
 +'<h3>Prisão (LXI a LXVII)</h3>'+tab([['Só há prisão em','Flagrante ou por ordem escrita e fundamentada do juiz, salvo casos militares definidos em lei'],['São avisados na hora','O juiz e a família, ou a pessoa que o preso indicar'],['O preso pode','Ficar calado e ter família e advogado'],['O preso sabe','Quem o prendeu ou interrogou'],['Prisão ilegal','É <b>relaxada</b> pelo juiz, imediatamente']],None)
 +av(c('Pegadinha:')+' trocar “aviso” por “autorização” é o erro mais plantado sobre reunião.')),
('Os remédios constitucionais','<p>Cada um protege uma coisa. Ache o que foi ferido e escolha o remédio.</p>'
 +tab([['Habeas corpus','Liberdade de ir e vir','Prisão ilegal'],['Habeas data','Informação sobre a própria pessoa','Banco público nega seus dados'],['Mandado de segurança','Direito líquido e certo, fora os dois acima','Candidato aprovado é barrado sem motivo legal'],['Mandado de injunção','Direito parado por falta de lei','Falta norma para exercer o direito'],['Ação popular','Patrimônio público, moralidade, meio ambiente','Cidadão contesta obra lesiva']],['Remédio','Protege','Exemplo'],27)
 +'<h3>Quem pode usar e quanto custa</h3>'+tab([['Habeas corpus','Qualquer pessoa','Gratuito'],['Habeas data','O próprio interessado','Gratuito'],['Ação popular','Só o <b>cidadão</b>','Sem custas, salvo má-fé']],['Remédio','Quem','Custo'],30)
 +av(c('Pegadinha:')+' negaram uma certidão? É mandado de segurança. Negaram o acesso a dados sobre você? É habeas data.')),
('Artigo 37: a administração','<p class="conta">L I M P E</p>'
 +tab([['<b class="c">L</b>egalidade','Faz só o que a lei permite','Multa sem lei que a preveja'],['<b class="c">I</b>mpessoalidade','Não favorece nem persegue','Nome do Prefeito na propaganda da obra'],['<b class="c">M</b>oralidade','Age com honestidade','Nomear parente para o próprio gabinete'],['<b class="c">P</b>ublicidade','Mostra o que faz','Esconder um contrato'],['<b class="c">E</b>ficiência','Entrega bem e sem desperdício','Processo parado sem motivo']],['Princípio','O que pede','O que fere'],24)
 +'<h3>Servidor que rouba ou desvia</h3><p>Os atos de improbidade (art. 37, § 4º) levam a: <b>suspensão</b> dos direitos políticos, <b>perda</b> da função pública, indisponibilidade dos bens e ressarcimento.</p>'
 +'<h3>Quem paga o dano (§ 6º)</h3><p>O <b>Estado</b> responde pelo dano que seu agente causar, sem precisar provar culpa. Depois, cobra do agente se houve <b>dolo ou culpa</b>.</p>'
 +av(c('Pegadinha:')+' direitos políticos são <b>suspensos</b>, não perdidos nem cassados. A função é que se perde.')),
('Cargo, concurso e estabilidade',tab([['Validade do concurso','Até 2 anos, prorrogável uma vez por igual período'],['Cargo efetivo','Exige concurso'],['Cargo em comissão','Livre nomeação e exoneração'],['Função de confiança','Só para quem já tem <b>cargo efetivo</b>'],['Para que servem os dois últimos','Direção, chefia e assessoramento'],['Teto no Município','O subsídio do <b>Prefeito</b>']],['Assunto','Regra (art. 37)'],42)
 +'<h3>Estabilidade (art. 41): 3 anos de exercício</h3><p>Depois dela, o servidor só perde o cargo por:</p><ul><li>sentença judicial transitada em julgado;</li><li>processo administrativo com ampla defesa;</li><li>avaliação periódica de desempenho, com ampla defesa.</li></ul>'
 +av('Resumo para a véspera',['Reunião: aviso, e não autorização.','Ordem judicial na casa: só de dia.','Racismo e grupos armados: não prescrevem.','LIMPE: cinco princípios no art. 37.','Professor pode acumular com cargo de qualquer natureza.'])),
],[
('Segundo a Constituição, a manifestação do pensamento é livre, sendo vedado:',['o debate.','*o anonimato.','o protesto.','o voto.'],'Art. 5º, IV.'),
('Com ordem judicial, a polícia pode entrar na casa sem consentimento:',['a qualquer hora.','apenas à noite.','*durante o dia.','somente com o morador presente.'],'Art. 5º, XI. A qualquer hora, só em flagrante, desastre ou para prestar socorro.'),
('para uma reunião pacífica em praça pública, a Constituição exige autorização da Prefeitura.',False,'Basta aviso prévio à autoridade competente (art. 5º, XVI).'),
('São crimes inafiançáveis e imprescritíveis:',['tortura e tráfico.','*racismo e ação de grupos armados contra o Estado democrático.','terrorismo e furto.','crimes hediondos e roubo.'],'Art. 5º, XLII e XLIV. Tortura, tráfico e terrorismo são inafiançáveis (inciso XLIII).'),
('João foi preso ilegalmente. O remédio adequado é:',['*habeas corpus.','habeas data.','ação popular.','mandado de injunção.'],'Protege a liberdade de locomoção (art. 5º, LXVIII).'),
('Ana quer conhecer dados sobre ela em um banco público e o órgão negou. Cabe:',['ação popular.','mandado de injunção.','habeas corpus.','*habeas data.'],'Informação sobre a própria pessoa (art. 5º, LXXII).'),
('o preso tem direito de saber quem são os responsáveis por sua prisão.',True,'Art. 5º, LXIV.'),
('Colocar o nome do Prefeito em placa de obra, para promoção pessoal, fere principalmente a:',['eficiência.','publicidade.','*impessoalidade.','hierarquia.'],'A propaganda não pode promover autoridades (art. 37, § 1º).'),
('Após a EC nº 138/2025, havendo horários compatíveis, um cargo de professor pode ser acumulado com:',['nenhum outro cargo.','apenas outro cargo de professor.','apenas cargo técnico ou científico.','*outro cargo de qualquer natureza.'],'Nova redação do art. 37, XVI, b.'),
('As funções de confiança são exercidas exclusivamente por:',['qualquer cidadão.','*servidores de cargo efetivo.','aposentados.','parentes do Prefeito.'],'Art. 37, V.'),
('O servidor torna-se estável, pela Constituição, após:',['1 ano.','2 anos.','*3 anos.','5 anos.'],'Art. 41. A Lei Orgânica de Resende ainda diz 2 anos.'),
('quando um agente público causa dano a alguém no serviço, a vítima precisa provar a culpa dele para o Estado responder.',False,'O Estado responde sem prova de culpa. A culpa ou o dolo importam na cobrança do agente (art. 37, § 6º).'),
],[4,8,12],seo='artigos 5º, 37 e 41 atualizados')
