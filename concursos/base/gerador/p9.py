from kit import *
P=c('Pegadinha:')
# ---------- ORTOGRAFIA
modulo('portugues/07-ortografia','Português para concursos, módulo 7','Ortografia e acentuação','é','Acento, hífen e as palavras que mais confundem. Com 12 questões inéditas comentadas.',[
('Acento: ache a sílaba forte','<p>Fale a palavra em voz alta e veja qual sílaba sai mais forte. A regra depende da posição dela.</p>'
 +tab([['<b>Proparoxítona</b>','Antepenúltima','Todas','médico, lâmpada, público'],['<b>Paroxítona</b>','Penúltima','Terminadas em L, N, R, X, PS, I, U, UM, UNS, Ã, ÃO e ditongo','fácil, hífen, caráter, tórax, bíceps, júri, álbum, órfã, órgão, história'],['<b>Oxítona</b>','Última','Terminadas em A, E, O (com ou sem S), EM e ENS','sofá, você, avó, também, parabéns']],['Nome','Sílaba forte','Quando leva acento','Exemplos'],22)
 +'<h3>Monossílabos fortes</h3><p>Só têm uma sílaba. Levam acento se terminam em A, E ou O: pá, pé, pó, três, más.</p>'
 +'<h3>I e U sozinhos</h3><p>Levam acento quando formam sílaba sozinhos, ou com S, depois de vogal: sa-<b>í</b>-da, sa-<b>ú</b>-de, ba-<b>ú</b>, pa-<b>í</b>s.</p>'
 +av(P+' com NH na sílaba seguinte não há acento: ra-<b>i</b>-nha, mo-<b>i</b>-nho.')),
('O que mudou com o Acordo','<p>A banca gosta da forma antiga. Decore a nova.</p>'
 +tab([['ÉI e ÓI na penúltima sílaba','ideia, assembleia, jiboia, heroico'],['ÉI e ÓI na última sílaba <b>continuam</b>','herói, papéis, anéis, dói'],['OO e EE','voo, enjoo, leem, veem, creem'],['I e U depois de ditongo, na penúltima','feiura'],['Trema','linguiça, tranquilo, cinquenta']],['Caso','Como se escreve hoje'],48)
 +'<h3>Acentos que sobraram para diferenciar</h3>'
 +tab([['<b>pôde</b> (passado)','pode (presente)'],['<b>pôr</b> (verbo)','por (preposição)'],['eles <b>têm</b>, eles <b>vêm</b>','ele tem, ele vem'],['eles <b>mantêm</b>, <b>contêm</b>','ele mantém, contém']],['Com um acento','Com outro, ou sem'],50)
 +av(P+' “para” (de parar), “pelo” e “polo” perderam o acento. “Ele <b>para</b> o carro” está certo.')),
('Hífen em quatro perguntas',tab([['O segundo termo começa com <b>H</b>?','Usa hífen','anti-higiênico, super-homem'],['A letra do fim é <b>igual</b> à do começo?','Usa hífen','micro-ondas, anti-inflamatório, inter-regional'],['As vogais são <b>diferentes</b>?','Junta','autoescola, infraestrutura'],['Prefixo com vogal + <b>R ou S</b>?','Junta e dobra','antirracismo, minissaia, autosserviço']],['Pergunta','Resposta','Exemplos'],42)
 +'<h3>Sempre com hífen</h3><p>ex-, vice-, pré-, pós-, pró-, recém-, além-, sem-: ex-prefeito, vice-diretor, pós-graduação, recém-nascido.</p>'
 +'<h3>Quase sempre junto</h3><p>re- e co-: reeleição, reescrever, coordenar, coautor.</p>'
 +'<h3>Bem e mal</h3>'+tab([['bem-estar, bem-vindo','“Bem” costuma pedir hífen'],['mal-educado, mal-humorado','“Mal” pede hífen antes de vogal, H ou L'],['malfeito, malvisto','Antes das outras letras, junta']],None)
 +av(P+' dia a dia, fim de semana e pé de moleque não têm hífen.')),
('Qual letra usar',tab([['<b>X</b> depois de ditongo','caixa, peixe, ameixa','caucho'],['<b>X</b> depois de “en”','enxame, enxada, enxugar','encher, encharcar (vêm de cheio e charco)'],['<b>S</b> em -oso, -osa, -ês, -esa','gostoso, português, duquesa','–'],['<b>Z</b> em -ez, -eza, de adjetivo','rapidez, beleza, clareza','–'],['<b>S</b> em -isar, se já há S','analisar, pesquisar','catequizar'],['<b>Z</b> em -izar, se não há S','realizar, organizar','–'],['<b>J</b> em verbos com -jar','viajei, viajem','a viagem (nome) é com G']],['Regra','Exemplos','Cuidado'],36)
 +'<h3>Dez que caem muito</h3>'+tab([['exceção','privilégio'],['beneficente','reivindicar'],['mendigo','empecilho'],['ansioso','paralisar'],['obsessão','ascensão']],None)
 +av(P+' “<b>viajem</b>” é do verbo: espero que eles viajem. “<b>Viagem</b>” é o nome: boa viagem.')),
('Palavras que confundem',tab([['<b>mas</b> / <b>mais</b>','Mas = porém. Mais = contrário de menos'],['<b>mal</b> / <b>mau</b>','Mal = contrário de bem. Mau = contrário de bom'],['<b>há</b> / <b>a</b>','Há = tempo que passou. A = tempo que vem: daqui <b>a</b> dois dias'],['<b>onde</b> / <b>aonde</b>','Onde está. Aonde vai'],['<b>se não</b> / <b>senão</b>','Se não chover. Corra, senão perde (do contrário)'],['<b>a fim de</b> / <b>afim</b>','Para. / Parecido'],['<b>sessão</b> / <b>seção</b> / <b>cessão</b>','Reunião. / Setor. / Ato de ceder'],['<b>tráfego</b> / <b>tráfico</b>','Trânsito. / Comércio ilegal'],['<b>flagrante</b> / <b>fragrante</b>','Na hora do fato. / Cheiroso']],['Par','Como separar'],37)
 +'<h3>Os quatro porquês</h3>'+tab([['<b>Por que</b> você faltou?','Pergunta, ou “por qual motivo”'],['Você faltou <b>por quê</b>?','No fim da frase'],['Faltei <b>porque</b> adoeci.','Resposta ou explicação'],['Não sei o <b>porquê</b>.','Nome: vem com artigo']],None)
 +av('Resumo para a véspera',['Proparoxítona: sempre com acento.','Ideia e voo: sem acento. Herói: com acento.','Vogal igual, hífen. Vogal diferente, junta.'])),
],[
('Assinale a alternativa em que todas as palavras estão acentuadas corretamente.',['idéia, saúde, público','*órgão, também, saúde','orgão, tambem, saída','vôo, público, país'],'“Ideia” e “voo” não levam mais acento. “Órgão” e “também” levam.'),
('“Médico”, “lâmpada” e “trânsito” têm acento porque são:',['oxítonas.','monossílabos.','*proparoxítonas.','paroxítonas terminadas em vogal.'],'A sílaba forte é a antepenúltima. Todas as proparoxítonas têm acento.'),
('a palavra “heroico” perdeu o acento, mas “herói” continua acentuada.',True,'Em “heroico”, o ditongo está na penúltima sílaba. Em “herói”, está na última.'),
('Complete: “Eles ___ experiência, mas ela ___ mais calma.”',['*têm, tem','tem, têm','têem, tem','tem, tem'],'Plural com circunflexo: eles têm. Singular sem acento: ela tem.'),
('Assinale a alternativa correta quanto ao hífen.',['auto-escola, microondas','anti-racismo, reeleição','infra-estrutura, ex-prefeito','*autoescola, micro-ondas'],'Vogais diferentes se juntam. Vogais iguais pedem hífen. O certo é antirracismo e infraestrutura.'),
('Assinale a palavra escrita corretamente.',['enchame','*enxada','enxarcar','caicha'],'Depois de “en”, em geral, X. “Encharcar” vem de charco. “Caixa” tem X depois de ditongo.'),
('Assinale a frase correta.',['Aonde você está agora?','O guarda chegou a duas horas e já saiu.','*A viatura parou há dez minutos.','Onde você vai com pressa?'],'“Há” indica tempo passado. O certo seria: onde está, chegou há duas horas e aonde vai.'),
('Complete: “Não foi ao treino ___ estava doente. Queria saber o ___ da falta.”',['por que, porque','*porque, porquê','porquê, por que','por quê, porque'],'A primeira explica. A segunda é um nome, com o artigo “o”.'),
('na frase “Espero que eles viagem bem”, a palavra “viagem” está correta.',False,'É o verbo viajar: que eles viajem, com J. “Viagem” é o nome.'),
('Assinale a alternativa com as três palavras corretas.',['excessão, previlégio, análise','exceção, previlégio, analizar','excesão, privilégio, analisar','*exceção, privilégio, analisar'],'“Análise” tem S, por isso “analisar” também tem.'),
('Complete: “O ___ comportamento do motorista deixou o ___ lento.”',['*mau, tráfego','mal, tráfego','mau, tráfico','mal, tráfico'],'Mau é o contrário de bom. Tráfego é trânsito.'),
('Assinale a palavra que <b>não</b> deveria ter acento.',['júri','caráter','*raínha','baú'],'Antes de NH, o I não leva acento: rainha.'),
],[4,8,12],gcortes=[8,12],extra=' style="font-size:50pt"',seo='ortografia, acentuação e hífen')

# ---------- INFORMATICA
modulo('informatica/01-informatica','Informática para concursos','Informática','@','Windows, Word, Excel, internet e segurança. Com 12 questões inéditas comentadas.',[
('O computador por dentro','<p>Hardware é o que você toca. Software é o programa.</p>'
 +tab([['<b>Processador</b> (CPU)','Faz os cálculos e executa os programas'],['<b>Memória RAM</b>','Guarda o que está em uso. '+c('Apaga')+' ao desligar'],['<b>HD ou SSD</b>','Guarda os arquivos mesmo desligado. O SSD é mais rápido'],['<b>Placa-mãe</b>','Liga todas as peças'],['<b>Memória ROM</b>','Guarda as instruções para ligar. Não apaga ao desligar']],['Peça','O que faz'],34)
 +'<h3>Entrada ou saída?</h3>'+tab([['Entrada','Teclado, mouse, microfone, scanner, câmera'],['Saída','Monitor comum, impressora, caixa de som'],['Entrada e saída','Pen drive, tela de toque, multifuncional']],['Tipo','Exemplos'],34)
 +'<h3>Tamanho dos arquivos</h3><p class="conta" style="font-size:19pt">byte &lt; KB &lt; MB &lt; GB &lt; TB</p><p>1 byte tem 8 bits. Cada passo multiplica por 1.024 na conta usada pelo computador.</p>'
 +av(P+' aumentar a RAM não aumenta o espaço para guardar fotos. Isso é papel do HD ou SSD.')),
('Windows',tab([['Win + E','Abre o Explorador de Arquivos'],['Win + L','Bloqueia a tela'],['Win + D','Mostra a área de trabalho'],['Alt + Tab','Troca de janela'],['Alt + F4','Fecha a janela'],['Ctrl + Shift + Esc','Abre o Gerenciador de Tarefas'],['Win + Shift + S','Captura parte da tela'],['F2','Renomeia o arquivo'],['Ctrl + Z','Desfaz']],['Atalho','O que faz'],38)
 +'<h3>Copiar, mover e apagar</h3>'+tab([['Ctrl + C e Ctrl + V','Copia. O original fica'],['Ctrl + X e Ctrl + V','Move. O original sai do lugar'],['Delete','Manda para a Lixeira'],['Shift + Delete',c('Apaga direto')+', sem passar pela Lixeira']],['Atalho','Resultado'],38)
 +'<h3>Nome de arquivo</h3><p>Não aceita estes sinais: \\ / : * ? " &lt; &gt; |</p>'),
('Word','<p>Os atalhos mudam no Word em português. É aí que a banca pega.</p>'
 +tab([['Ctrl + N','<b>Negrito</b>'],['Ctrl + I','<i>Itálico</i>'],['Ctrl + S','Sublinhado. '+c('Não salva')],['Ctrl + B','Salvar'],['Ctrl + O','Documento novo'],['Ctrl + A','Abrir'],['Ctrl + T','Selecionar tudo'],['Ctrl + L','Localizar'],['Ctrl + U','Substituir'],['Ctrl + P','Imprimir']],['Atalho','Word em português'],38)
 +'<h3>Alinhar o texto</h3>'+tab([['Ctrl + Q','À esquerda'],['Ctrl + E','Centralizado'],['Ctrl + G','À direita'],['Ctrl + J','Justificado: reto dos dois lados']],None)
 +av('Extensões',['.docx é do Word, .xlsx é do Excel e .pptx é do PowerPoint.','.pdf mantém a aparência em qualquer aparelho.'])),
('Excel','<p>Toda fórmula começa com '+c('=')+'. Coluna é letra, linha é número: B3 é coluna B, linha 3.</p>'
 +tab([['=SOMA(A1:A5)','Soma de A1 <b>até</b> A5'],['=SOMA(A1;A5)','Soma só A1 <b>e</b> A5'],['=MÉDIA(A1:A5)','Média dos valores'],['=MÁXIMO(A1:A5)','Maior valor'],['=MÍNIMO(A1:A5)','Menor valor'],['=CONT.SE(A1:A5;"&gt;7")','Conta quantos são maiores que 7'],['=SE(A1&gt;=6;"Passou";"Não")','Testa e escolhe a resposta']],['Fórmula','O que faz'],46)
 +'<h3>Na prática</h3><table><tr><th></th><th>A</th><th>B</th><th>C</th></tr><tr><td>1</td><td>10</td><td>4</td><td>=A1+B1*2 dá <b>18</b></td></tr><tr><td>2</td><td>20</td><td>6</td><td>=SOMA(A1:A2) dá <b>30</b></td></tr></table><p style="margin-top:3mm">A multiplicação vem antes da soma: 4 × 2 = 8, e 10 + 8 = 18.</p>'
 +'<h3>O cifrão trava</h3><p>Ao copiar para baixo, A1 vira A2. Já '+c('$A$1')+' continua igual.</p>'
 +av(P+' dois-pontos é “até”. Ponto e vírgula é “e”.')),
('Internet e e-mail',tab([['<b>Navegador</b>','Programa que abre sites: Chrome, Edge, Firefox'],['<b>Site de busca</b>','Página que procura outras páginas: Google, Bing'],['<b>URL</b>','O endereço do site'],['<b>HTTPS</b>','Conexão criptografada. Não garante que o site é honesto'],['<b>Cookies</b>','Arquivos que guardam suas preferências'],['<b>Janela anônima</b>','Não guarda histórico no aparelho, mas '+c('não esconde')+' você da rede'],['<b>Nuvem</b>','Arquivos guardados na internet: OneDrive, Google Drive'],['<b>Intranet</b>','Rede interna, só para quem é da organização']],['Termo','O que é'],34)
 +'<h3>Para quem vai o e-mail</h3>'+tab([['Para','Destinatário principal. Todos veem'],['Cc','Recebe cópia. Todos veem'],['Cco','Recebe cópia '+c('oculta')+'. Os outros não veem']],['Campo','Quem vê'],34)
 +av(P+' Chrome é navegador. Google é site de busca. A prova troca os dois.')),
('Segurança',tab([['<b>Vírus</b>','Precisa de um arquivo e se espalha quando ele é aberto'],['<b>Worm</b>','Espalha-se sozinho pela rede'],['<b>Cavalo de Troia</b>','Parece um programa útil, mas esconde outro'],['<b>Ransomware</b>','Bloqueia os arquivos e cobra resgate'],['<b>Spyware</b>','Espiona o que você faz'],['<b>Phishing</b>','Mensagem ou site falso para roubar dados']],['Ameaça','Como age'],34)
 +'<h3>Como se proteger</h3>'+tab([['Antivírus','Procura e remove programas maliciosos'],['Firewall','Controla o que entra e sai da rede'],['Backup','Cópia dos arquivos em outro lugar'],['Duas etapas','Pede a senha e mais uma confirmação']],['Proteção','Para que serve'],34)
 +'<h3>Dados pessoais (Lei nº 13.709/2018, a LGPD)</h3><p>Dado pessoal identifica alguém. São <b>sensíveis</b>, entre outros: saúde, religião, opinião política, origem racial e biometria (art. 5º).</p>'
 +av('Resumo para a véspera',['RAM apaga ao desligar. HD e SSD, não.','Word em português: Ctrl + B salva, Ctrl + N é negrito.','Firewall não é antivírus.'])),
],[
('O componente que perde os dados quando o computador é desligado é:',['o SSD.','o pen drive.','*a memória RAM.','o HD.'],'A RAM guarda só o que está em uso.'),
('É um dispositivo apenas de entrada:',['a impressora.','o monitor comum.','a caixa de som.','*o teclado.'],'O teclado envia dados ao computador. Os outros mostram resultados.'),
('No Windows, apagar um arquivo do computador com Shift + Delete:',['*remove o arquivo sem passar pela Lixeira.','envia o arquivo para a Lixeira.','apenas renomeia o arquivo.','copia o arquivo.'],'Só com Delete é que ele vai para a Lixeira.'),
('No Windows, o atalho que bloqueia a tela é:',['Win + D.','*Win + L.','Win + E.','Alt + Tab.'],'Win + D mostra a área de trabalho e Win + E abre o Explorador.'),
('no Word em português, com a configuração padrão, Ctrl + B salva o documento.',True,'Ctrl + S aplica sublinhado, e Ctrl + N aplica negrito.'),
('No Word, o alinhamento que deixa o texto reto nos dois lados chama-se:',['centralizado.','à esquerda.','*justificado.','à direita.'],'O atalho é Ctrl + J.'),
('Em uma planilha, A1 = 2, A2 = 3, A3 = 5 e A4 = 10. A fórmula =SOMA(A1:A4) resulta em:',['12.','10.','15.','*20.'],'Dois-pontos é “até”: 2 + 3 + 5 + 10 = 20. Com ponto e vírgula, seria 12.'),
('Em uma planilha, A1 = 5 e B1 = 3. A fórmula =A1+B1*4 resulta em:',['32.','*17.','60.','12.'],'Primeiro a multiplicação: 3 × 4 = 12. Depois, 5 + 12 = 17.'),
('No Excel, B2 tem a fórmula =$A$1+A2. Ao copiá-la para B3, ela fica:',['*=$A$1+A3.','=$A$2+A3.','=$A$1+A2.','=$B$1+B3.'],'O cifrão trava A1. A2 não tem cifrão e vira A3.'),
('Para mandar um e-mail a várias pessoas sem que uma veja o endereço da outra, use o campo:',['Para.','Cc.','*Cco.','Assunto.'],'Cco é cópia oculta.'),
('a janela anônima impede que o provedor de internet saiba quais sites foram acessados.',False,'Ela só deixa de guardar o histórico no aparelho.'),
('Um programa bloqueou os arquivos da repartição e pediu pagamento para liberá-los. Trata-se de:',['firewall.','cookie.','spyware.','*ransomware.'],'Ransom, em inglês, é resgate. O backup é a melhor defesa.'),
],[4,8,12],gcortes=[8,12],seo='Windows, Word, Excel, internet e segurança',letra_css=' style="font-size:290pt;height:135mm"')
assert 2+3+5+10==20 and 5+3*4==17 and 10+4*2==18
