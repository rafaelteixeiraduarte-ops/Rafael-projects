from kit import *
import itertools
CORES=['#c8321f','#1f5fa8','#1f7a4d','#8f5208','#a8265e','#0f6b78']
JS='''<script>addEventListener('load',()=>document.fonts.ready.then(()=>document.querySelectorAll('.mapa:not(.capa)').forEach(g=>{const r=g.getBoundingClientRect(),h=g.querySelector('.miolo').getBoundingClientRect(),s=g.querySelector('.galhos');s.setAttribute('viewBox',`0 0 ${r.width} ${r.height}`);
g.querySelectorAll('.ramo').forEach((b,i)=>{const q=b.querySelector('.selo').getBoundingClientRect(),esq=q.left<h.left,x1=(h.left+h.right)/2-r.left,y1=(h.top+h.bottom)/2-r.top,x2=(q.left+q.right)/2-r.left,y2=(q.top+q.bottom)/2-r.top,m=(x1+x2)/2;
const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',`M${x1},${y1} C${m},${y1} ${m},${y2} ${x2},${y2}`);p.setAttribute('fill','none');p.setAttribute('stroke',getComputedStyle(b).getPropertyValue('--cor'));p.setAttribute('stroke-width',8);s.append(p)})})))</script>'''
def html(pasta,titulo,corpo,js=''):
    d=R+pasta;os.makedirs(d,exist_ok=True)
    open(d+'/modulo.html','w').write(f'<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>{titulo}</title><link rel="stylesheet" href="../../base/estilo.css">{js}</head><body>\n{corpo}\n</body></html>\n')
IC='node_modules/@phosphor-icons/core/assets/duotone/'
def ic(n,cl=''):
    x=open(IC+n+'-duotone.svg').read(); return x.replace('<svg ',f'<svg aria-hidden="true" class="ic {cl}" ',1).replace('opacity="0.2"','opacity="0.38"')
ICO=[
('text-aa','plus-circle flask clock prohibit arrows-split warning'),
('users-three','magnifying-glass number-circle-one users git-fork check-circle x-circle'),
('quotes','prohibit scissors megaphone arrows-left-right signpost chat-circle-text'),
('link','target eraser lightbulb scales handshake arrow-bend-down-right'),
('user-circle','arrow-left arrow-right calendar arrows-clockwise users eye'),
('bank','map-trifold buildings pencil-line gavel user warning'),
('identification-card','sign-in arrows-counter-clockwise umbrella baby gavel calendar-x'),
('mountains','compass stairs coffee git-fork map-trifold train'),
('shield-check','shield star clipboard-text users-three binoculars scroll')]
from fig import fig,FIG
def mapa(t,ramos,n,F):
    assert len(ramos)==6
    ce,rs=F;assert len(rs)==6
    def f(i):
        g,ls=rs[i];assert len(ls)==len(ramos[i][1]),(t,ramos[i])
        return f'<div class="ramo{"" if i<3 else " dir"}" style="--cor:{CORES[i]}"><div class="selo">{fig(g)}</div><div class="cx"><h3>{ramos[i][0]}</h3><ul>'+''.join(f'<li>{fig(k)}<span>{x}</span></li>' for k,x in zip(ls,ramos[i][1]))+'</ul></div></div>'
    return f'<section class="pg mapa"><svg class="galhos"></svg><div class="lados"><div class="meio"><div class="miolo">{fig(ce)}<h2>{t}</h2></div></div><div class="col">{f(0)}{f(1)}{f(2)}</div><div class="col">{f(3)}{f(4)}{f(5)}</div></div><div class="pe"><span>Mapas mentais</span><span>{n}</span></div></section>'
M=[
('Crase',[('Regra',['a (preposição) + a (artigo) = à','Sem as duas, não há crase']),('Teste rápido',['Virou “ao” no masculino? Crase','Volto da, crase há','Volto de, crase para quê?']),('Use',['Horas: às 8 horas','À noite, à direita, às pressas','À medida que, à espera de']),('Não use',['Antes de verbo: a partir de','Antes de masculino: a pé','Antes de ela, esta, você','“A” singular + plural: a pessoas']),('Tanto faz',['Minha, sua: a (à) minha mãe','Nome de mulher: a (à) Maria','Depois de até']),('Pegadinhas',['Voltei a casa / à casa de Ana','Das 8 às 17 horas','Àquele: “a este” funciona?'])]),
('Concordância',[('Ache o sujeito',['Pergunte “quem?” ao verbo','Corte o que está no meio','O núcleo manda']),('Sempre singular',['Haver no sentido de existir','Fazer indicando tempo','Precisa-se de motoristas']),('Vai ao plural',['Existem vagas','Vendem-se casas','Faltam dois dias']),('Duas formas',['A maioria dos alunos passou / passaram','Chegou / chegaram o pai e a mãe','Fui eu quem fez / fiz']),('Nomes que variam',['Anexas as cópias','Bastantes motivos (muitos)','Obrigada, mesma, quites']),('Não variam',['Menos, nunca “menas”','Meio cansada (um pouco)','É proibido entrada, sem artigo'])]),
('Pontuação',[('Vírgula proibida',['Entre sujeito e verbo','Entre verbo e complemento']),('Teste do par',['Trecho no meio: duas vírgulas','Tire o trecho: a frase continua?']),('Vírgula obrigatória',['Vocativo: João, venha','Aposto: Resende, cidade…, cresce','“Quando” ou “se” no começo']),('Muda o sentido',['Com vírgulas: explica, vale para todos','Sem vírgulas: restringe, só alguns']),('Antes de…',['Mas, porém: vírgula','E: em geral, não','E com sujeitos diferentes: aceita']),('Outros sinais',['Dois-pontos anunciam','Ponto e vírgula separa partes longas','Aspas: citação, ironia'])]),
('Regência',[('Pedem “a”',['Obedecer ao estatuto','Assistir ao jogo (ver)','Aspirar ao cargo (desejar)','Visar ao lucro (ter meta)']),('Sem preposição',['Implicar multa (causar)','Namorar alguém','Esquecer o prazo']),('Pedem “de”',['Esquecer-se do prazo','Lembrar-se da prova','Precisar de ajuda']),('Preferir',['Uma coisa a outra','Nada de “mais… do que”']),('Dois complementos',['Informar algo a alguém','Informar alguém de algo','Pagar a conta ao dono']),('Antes do “que”',['O cargo a que aspiro','O filme a que assisti','O livro de que preciso'])]),
('Pronomes',[('Antes do verbo',['Não me viu, nunca se atrasa','Que, quem, onde, cujo','Quando, se, embora','Tudo, isso, alguém']),('Depois do verbo',['Começo de frase: disseram-me','Ordem: sente-se']),('No meio',['Só com futuro','Entregar-lhe-ei','Com “não”: não lhe entregarei']),('Muda de forma',['r, s, z: fazê-lo','m, ão, õe: viram-na']),('Eu ou mim',['Para eu fazer','Para mim','Entre mim e você']),('Fique de olho',['Cujo não aceita artigo','Onde: lugar. Aonde: movimento','Vossa Excelência recebeu seu…'])]),
('Lei Orgânica<br>de Resende',[('Município',['5 de abril de 1990','2 Poderes: Legislativo e Executivo','7 distritos']),('Câmara',['17 vereadores','Mesa: 2 anos','Voto secreto proibido']),('Emenda à lei',['Propõem: 1/3, Prefeito ou 5% do eleitorado','Aprovam: 2/3, em 2 turnos','10 dias entre os turnos']),('Projeto e veto',['Sanção ou veto: 15 dias úteis','Silêncio é sanção','Derruba o veto: maioria absoluta']),('Prefeito',['Mandato de 4 anos','Fora mais de 15 dias: licença','Substitutos: Vice e Presidente da Câmara']),('Pegadinhas',['Eficiência não está no art. 14','Estabilidade: a lei diz 2 anos, a regra atual é 3'])]),
('Estatuto dos<br>Servidores',[('Entrada',['Posse: 30 dias + 30','Exercício: 30 dias + 30','Estágio e estabilidade: 3 anos']),('Os “re”',['Reintegração: venceu na Justiça','Reversão: aposentado volta','Recondução: volta ao cargo anterior']),('Férias',['30 dias, até 2 períodos','Cada período: 10 dias ou mais','Venda: até 1/3']),('Licenças',['Gestante: 180 dias','Pai: 15 dias','Prêmio: 6 meses a cada 10 anos']),('Penas',['Advertência, suspensão, demissão','Suspensão: até 90 dias','Só o Prefeito demite']),('Faltas graves',['Abandono: mais de 30 dias seguidos','Inassiduidade: 60 dias alternados em 12 meses'])]),
('História<br>de Resende',[('Origem',['Índios puris','1744: Simão da Cunha Gago','Campo Alegre da Paraíba Nova']),('Evolução',['1756: freguesia','29/9/1801: vila','13/7/1848: cidade']),('Economia',['Café no século XIX','Pecuária depois do café','Hoje: indústria e serviços']),('Saíram de Resende',['Itatiaia: 1988','Porto Real: 1995','Quatis não: saiu de Barra Mansa']),('Vizinhos',['RJ: Barra Mansa, Itatiaia, Porto Real, Quatis','SP: 5 municípios','MG: Bocaina de Minas, Itamonte e outros']),('Marcos',['1873: ferrovia','1905: Ponte Nilo Peçanha','1944: escola que virou a AMAN'])]),
('Guarda<br>Municipal',[('O que é',['Instituição civil','Subordinada ao Prefeito','Protege bens, serviços e instalações']),('5 princípios',['Direitos humanos','Preservação da vida','Patrulhamento preventivo','Evolução social','Uso progressivo da força']),('Requisitos',['Nível médio e 18 anos','Aptidão física, mental e psicológica','Idoneidade moral']),('Limites de efetivo',['Até 50 mil hab.: 0,4%','Entre 50 e 500 mil: 0,3%','Mais de 500 mil: 0,2%']),('Controle',['Corregedoria: mais de 50 ou com arma','Ouvidoria: sempre','Ministério Público: externo']),('EC nº 142/2026',['Entram as polícias municipais','A guarda não vira polícia sozinha','PRF cuida das ferrovias federais'])]),
]
from novos import MAPAS,CARDS
NV=[((t,[(a,[x for _,x in l]) for a,b,l in r]),(ce,[(b,[k for k,_ in l]) for a,b,l in r])) for t,ce,r in MAPAS]
V=list(zip(M,FIG))
TODOS=V[:5]+NV[:1]+NV[1:5]+NV[5:]+V[8:]+V[5:8];assert len(TODOS)==19
capa=lambda rot,l,css,h,s,x='':f'<section class="pg capa"><p class="rot">{rot}</p><div class="letra" style="{css}">{l}</div><h1{x}>{h}</h1><p class="sub">{s}</p></section>'
html('extras/mapas-mentais','Mapas mentais para concursos',capa('Resende e Guarda Municipal','19','font-size:210pt;height:82mm','Mapas mentais','Dezenove mapas, uma página cada: Português, Informática, Direito, leis da Guarda e Resende.').replace('pg capa','pg capa mapa').replace('</section>','<p class="cred">Figuras: Fluent Emoji, © Microsoft, licença MIT</p></section>')+'\n'+'\n'.join(mapa(t,r,i,f) for i,((t,r),f) in enumerate(TODOS,2)),JS)

F=[('Português',[
('Qual é o teste da palavra masculina para a crase?','Troque a palavra feminina por uma masculina. Se aparecer “ao”, há crase: fui <b>ao</b> parque, fui <b>à</b> praça.'),
('“Haviam vagas” ou “Havia vagas”?','<b>Havia vagas.</b> “Haver” no sentido de existir fica no singular.'),
('“Faz dois anos” ou “Fazem dois anos”?','<b>Faz dois anos.</b> “Fazer” indicando tempo fica no singular.'),
('“Precisa-se” ou “Precisam-se de motoristas”?','<b>Precisa-se.</b> Com preposição depois do “se”, o verbo fica no singular.'),
('“Meio” ou “meia cansada”?','<b>Meio cansada.</b> No sentido de “um pouco”, não varia.'),
('Pode haver vírgula entre o sujeito e o verbo?','<b>Uma sozinha, nunca.</b> Só duas, para isolar um trecho no meio.'),
('“Os alunos, que estudaram, passaram.” Quantos passaram?','<b>Todos.</b> Com vírgulas, a oração explica. Sem vírgulas, só os que estudaram.'),
('Assistir o jogo ou assistir ao jogo?','<b>Assistir ao jogo.</b> No sentido de ver, o verbo pede “a”.'),
('Prefiro café a chá ou do que chá?','<b>Prefiro café a chá.</b> Preferir uma coisa a outra.'),
('“Para mim fazer” ou “para eu fazer”?','<b>Para eu fazer.</b> “Eu” pratica a ação do verbo.'),
('“Me disseram” pode começar a frase?','<b>Não</b>, na norma-padrão. O correto é “Disseram-me”.'),
('O que é extrapolar o texto?','Marcar uma alternativa que diz <b>mais</b> do que o texto disse.')]),
('Leis de Resende',[
('Quantos vereadores tem a Câmara de Resende?','<b>17</b>, segundo o art. 38 da Lei Orgânica.'),
('Quais são os 7 distritos de Resende?','Centro, Agulhas Negras, Bulhões, Visconde de Mauá, Pedra Selada, Fumaça e Engenheiro Passos.'),
('Quantos votos aprovam uma emenda à Lei Orgânica?','<b>2/3</b> dos membros, em dois turnos, com pelo menos 10 dias entre eles.'),
('Quantos votos derrubam um veto?','<b>Maioria absoluta</b> dos vereadores, em voto aberto.'),
('Depois de quantos dias fora o Prefeito precisa de licença?','Mais de <b>15 dias</b>.'),
('O que o silêncio do Prefeito sobre um projeto significa?','<b>Sanção</b>, depois de 15 dias úteis.'),
('Qual é o prazo para a posse?','<b>30 dias</b> da publicação do ato, prorrogáveis por mais 30.'),
('O que é reversão?','A volta do servidor <b>aposentado</b> à atividade.'),
('O que é reintegração?','A volta de quem foi afastado e <b>venceu na Justiça</b>, com ressarcimento.'),
('Quanto duram as licenças da gestante e do pai?','Gestante: <b>180 dias</b>. Pai: <b>15 dias</b>.'),
('Qual é o limite da suspensão?','<b>90 dias.</b>'),
('Quando há abandono de cargo?','Ausência intencional por <b>mais de 30 dias seguidos</b>.')]),
('Cidade de Resende',[
('Quando Resende virou vila?','<b>29 de setembro de 1801.</b> É o aniversário do município.'),
('Quando Resende virou cidade?','<b>13 de julho de 1848.</b>'),
('Quem deu nome a Resende?','O <b>Conde de Resende</b>, José Luís de Castro, vice-rei do Brasil.'),
('Quem chegou à região em 1744?','O coronel <b>Simão da Cunha Gago</b>, em busca de ouro.'),
('Quais vizinhos ficam no estado do Rio?','Barra Mansa, Itatiaia, Porto Real e Quatis.'),
('Que municípios saíram de Resende?','<b>Itatiaia</b>, em 1988, e <b>Porto Real</b>, em 1995.'),
('Qual rio corta a cidade?','O <b>Paraíba do Sul</b>.'),
('Desde quando a escola de oficiais do Exército está em Resende?','Desde <b>1944</b>. O nome AMAN é de 1951.')]),
('Guarda Municipal',[
('A guarda municipal é civil ou militar?','<b>Civil.</b> Art. 2º da Lei nº 13.022/2014.'),
('A quem a guarda é subordinada?','Ao <b>Prefeito</b>, chefe do Poder Executivo municipal.'),
('Quais são os 5 princípios da guarda?','Direitos humanos, preservação da vida, patrulhamento preventivo, evolução social e uso progressivo da força.'),
('Qual é o limite de guardas em Resende?','<b>0,3%</b> da população, cerca de 388 guardas.'),
('O que fazer diante de um flagrante?','<b>Encaminhar o autor ao delegado</b> e preservar o local, quando possível.'),
('Qual é a idade mínima e a escolaridade?','<b>18 anos</b> e <b>nível médio</b>. A lei municipal pode exigir mais.'),
('Quando a corregedoria é obrigatória?','Com <b>mais de 50</b> servidores ou se a guarda usa <b>arma de fogo</b>.'),
('Quando a ouvidoria é obrigatória?','<b>Sempre</b>, com qualquer número de guardas.'),
('Qual é o telefone da guarda?','<b>153.</b>'),
('O que a EC nº 142/2026 colocou no art. 144?','As <b>polícias municipais</b>. A guarda não vira polícia automaticamente.'),
('Quem faz o controle externo das guardas?','O <b>Ministério Público</b>, desde a EC nº 142/2026.'),
('Quem policia as ferrovias federais?','A <b>polícia rodoviária federal</b>. A polícia ferroviária saiu do art. 144.'),
('A guarda pode fazer policiamento ostensivo?','<b>Sim</b>, segundo o STF (Tema 656), respeitadas as funções dos outros órgãos.'),
('A guarda pode usar patentes iguais às militares?','<b>Não.</b> O art. 19 proíbe.'),
('Qual é a cor preferencial do uniforme?','<b>Azul-marinho.</b> Art. 21.'),
('O que diz o § 8º do art. 144 da Constituição?','Os Municípios podem criar guardas para proteger <b>bens, serviços e instalações</b> do Município.')])]
F+=CARDS
TI={'Português':('fountain-pen',CORES[1]),'Leis de Resende':('classical-building',CORES[0]),'Cidade de Resende':('mountain',CORES[2]),'Guarda Municipal':('shield',CORES[4])}
for k,(t,_) in enumerate(CARDS): TI[t]=('',CORES[k])
L=[(t,q,a) for t,c in F for q,a in c];assert len(L)==96,len(L)
pp=[];n=1
for a in range(0,96,8):
    b=L[a:a+8]
    pp.append('<section class="pg cards"><div class="grade">'+''.join(f'<div class="k" style="--cor:{TI[t][1]}"><p>{q}</p><small><span>{t}</span><span>{a+i+1}</span></small></div>' for i,(t,q,r) in enumerate(b))+'</div><div class="pe"><span>Flashcards</span><span>Perguntas</span></div></section>')
    ordem=[1,0,3,2,5,4,7,6]
    pp.append('<section class="pg cards"><div class="grade">'+''.join(f'<div class="k v"><p>{b[i][2]}</p><small><span>{b[i][0]}</span><span>{a+i+1}</span></small></div>' for i in ordem)+'</div><div class="pe"><span>Flashcards</span><span>Respostas</span></div></section>')
como='<section class="pg"><h2>Como usar os flashcards</h2><p>Leia a pergunta, responda em voz alta e só depois vire o cartão.</p><h3>Para imprimir</h3><ul><li>Imprima da página 3 em diante, frente e verso.</li><li>Escolha “virar na borda longa”. As respostas já estão invertidas para casar com as perguntas.</li><li>Corte nas linhas pontilhadas.</li></ul><h3>Três montes</h3>'+tab([['<b>Errei</b>','Volta amanhã'],['<b>Acertei com dúvida</b>','Volta em 3 dias'],['<b>Acertei fácil</b>','Volta em 7 dias']],['Monte','Quando ver de novo'],45)+av('Dez cartões por dia bastam. Um cartão que muda de monte vale mais do que uma página relida.')+'<h3>O que tem aqui</h3>'+tab([['Português','1 a 12','Informática','57 a 64'],['Leis de Resende','13 a 24','Direito Penal','65 a 72'],['Cidade de Resende','25 a 32','Direito Administrativo','73 a 80'],['Guarda Municipal','33 a 48','Leis de proteção','81 a 88'],['Ortografia','49 a 56','Leis de segurança','89 a 96']],['Tema','Cartões','Tema','Cartões'],30)+'<div class="pe"><span>Flashcards</span><span>2</span></div></section>'
html('extras/flashcards','Flashcards para concursos',capa('Resende e Guarda Municipal','?','','Flashcards','96 cartões de pergunta e resposta para imprimir, cortar e revisar em qualquer lugar.',' style="font-size:58pt"')+como+'\n'.join(pp))

S=[('1','Crase e Concordância','Leis de Resende: Município e Câmara','Porcentagem e regra de três'),('2','Pontuação','Leis de Resende: Prefeito e leis','Frações e média'),('3','Regência','Estatuto: entrada, férias e licenças','Juros simples'),('4','Pronomes','Estatuto: punições','Áreas e medidas'),('5','Interpretação: compreensão','Conheça Resende','Sequências'),('6','Interpretação: figuras e tipos','Constituição: artigos 5º, 37 e 41','Negação e “se, então”'),('7','Refazer as questões erradas','Leis da Guarda e art. 144','Probabilidade'),('8','Mapas mentais de Português','Mapas mentais de leis e flashcards','Simulado e correção')]
pg=lambda t,b,n:f'<section class="pg"><h2>{t}</h2>{b}<div class="pe"><span>Plano de estudo</span><span>{n}</span></div></section>'
html('extras/plano-de-estudo','Plano de estudo de 8 semanas',capa('Resende e Guarda Municipal','8','','Plano de<br>estudo','Oito semanas, uma hora por dia, com revisão marcada e caderno de erros.')
+pg('Uma hora por dia','<p>O plano serve para quem trabalha. Se tiver mais tempo, dobre a parte de questões, não a de leitura.</p>'+tab([['20 minutos','Ler o assunto do dia'],['25 minutos','Fazer questões'],['10 minutos','Revisar o que errou'],['5 minutos','Flashcards']],['Tempo','O que fazer'],32)+'<h3>A semana</h3>'+tab([['Segunda e quinta','Português'],['Terça e sexta','Leis e município'],['Quarta','Matemática, lógica e Informática'],['Sábado','Leis especiais, Penal e Administrativo'],['Domingo','Descanso ou revisão leve']],['Dia','Matéria'],40)+av('Perdeu um dia? Não tente compensar tudo. Retome no assunto do dia seguinte e use o domingo só se precisar.')+'<h3>Quando o edital sair</h3><p>Compare o programa oficial com este plano. Risque o que não cai e acrescente o que faltar. O edital manda.</p>',2)
+pg('As 8 semanas',tab([[f'<b>{a}</b>',b,c_,d,e,''] for a,b,c_,d,e in __import__('cron').C],['Semana','Português: segunda e quinta','Leis: terça e sexta','Matemática e Informática: quarta','Novas leis e Direito: sábado','Feito'],9).replace('<table>','<table style="font-size:11.6pt;line-height:1.35">')+'<p style="margin-top:5mm">Cada assunto da tabela tem módulo próprio no kit. Na semana 8, faça o simulado inteiro, com relógio.</p>'+av('No fim de cada semana',['Refaça as questões que errou.','Marque um X na coluna “Feito”.','Anote uma dúvida para resolver na semana seguinte.']),3)
+pg('Controle de revisão','<p>Anote o assunto e a data. Depois marque cada revisão feita.</p>'+'<div style="margin-top:4mm">'+tab([['&nbsp;','','','',''] for _ in range(17)],['Assunto','Estudei em','1 dia','7 dias','30 dias'],40)+'</div>',4)
+pg('Caderno de erros','<p>Escreva a regra com suas palavras. É esta página que você relê na véspera.</p>'+'<div style="margin-top:4mm">'+tab([['&nbsp;','',''] for _ in range(17)],['Questão','Por que errei','A regra certa'],24)+'</div>',5))
