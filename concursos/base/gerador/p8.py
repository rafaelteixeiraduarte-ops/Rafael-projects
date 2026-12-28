# Edital verticalizado (versão pré-edital). Quando o edital sair: troque OFICIAL para True e reescreva D com o programa oficial.
from kit import *
from titulos import tit,T
OFICIAL=False
T.update({'Como usar':'pushpin','Língua Portuguesa':'input-latin-letters','Língua Portuguesa, continuação':'input-latin-letters','Matemática e raciocínio':'abacus','Constituição Federal':'balance-scale','Leis da Guarda Municipal':'shield','Leis de Resende':'classical-building','Conheça Resende':'cityscape','Quando o edital sair':'newspaper'})
# disciplina: [(módulo, [(assunto, páginas)])]
D=[
('Língua Portuguesa',[('Crase',[('Regra e os três testes','2'),('Quando usar, não usar e quando é opcional','3'),('Pegadinhas','4')]),
('Concordância',[('Verbo com o sujeito; “haver” e “existir”','2'),('Casos especiais do verbo','3'),('Concordância do nome','4')]),
('Interpretação de texto',[('Compreensão e inferência','2 e 3'),('Palavras que ligam ideias','3'),('Tipos, gêneros e figuras de linguagem','4')])]),
('Língua Portuguesa, continuação',[('Pontuação',[('Vírgula proibida','2'),('Vírgula obrigatória e opcional','3'),('Vírgula que muda o sentido; outros sinais','4')]),
('Regência',[('Verbos que mudam de sentido','2 e 3'),('Regência dos nomes','4'),('Preposição antes do “que”; “o” e “lhe”','4')]),
('Pronomes',[('Colocação: antes, depois e no meio do verbo','2 e 3'),('Eu ou mim; pronomes de tratamento','4')])]),
('Matemática e raciocínio',[('Matemática',[('Porcentagem, aumento e desconto','2'),('Regra de três direta e inversa','3'),('Juros, média e frações','4'),('Áreas, medidas e conversões','5'),('Lógica: negação e “se… então”','6'),('Sequências e probabilidade','7')])]),
('Constituição Federal',[('Constituição',[('Emendas de 2025 e 2026','2'),('Direitos e deveres (art. 5º)','3'),('Casa, reunião e prisão','4'),('Remédios constitucionais','5'),('Administração pública (art. 37)','6'),('Cargo, concurso e estabilidade','7')])]),
('Leis da Guarda Municipal',[('Leis da Guarda',[('Constituição, art. 144, e a Emenda nº 142','2 e 3'),('Lei nº 13.022: princípios e competências','4'),('Efetivo, requisitos e controle','5')])]),
('Leis de Resende',[('Leis de Resende',[('Lei Orgânica: Município e distritos','2'),('Lei Orgânica: Câmara Municipal','3'),('Lei Orgânica: Prefeito e projetos de lei','4'),('Estatuto: entrada no serviço público','5'),('Estatuto: férias e licenças','6'),('Estatuto: punições e apuração','7')])]),
('Conheça Resende',[('Conheça Resende',[('História e origem do nome','2'),('Localização e vizinhos','3'),('Antigos distritos e economia','4'),('Lugares e datas do município','5')])]),
]
cx='<i class="cx"></i>'
def quadro(mods):
    o='<table class="ev"><tr><th>Assunto</th><th>Página</th><th>Li</th><th>Fiz questões</th><th>1 dia</th><th>7 dias</th><th>30 dias</th></tr>'
    for m,l in mods:
        o+=f'<tr class="m"><td colspan="7">Módulo {m}</td></tr>'
        for a,p in l: o+=f'<tr><td>{a}</td><td>{p}</td>'+f'<td>{cx}</td>'*5+'</tr>'
    return o+'</table>'
css='''<style>.ev td,.ev th{text-align:center;vertical-align:middle;padding:2.35mm 1mm}.ev td:first-child,.ev th:first-child{text-align:left;padding-left:0}.ev th{width:16mm;font-size:10.5pt}.ev th:first-child{width:auto}.ev .m td{font:700 12.5pt Gabarito,sans-serif;background:var(--leve);padding:2.4mm 3mm}.cx{display:inline-block;width:5.4mm;height:5.4mm;border:.45mm solid var(--tinta);border-radius:1mm;vertical-align:middle}.br td{height:11.2mm}.ok{width:118mm;height:118mm}.capa .letra{height:122mm;margin-left:0}</style>'''
tot=sum(len(l) for _,ms in D for _,l in ms)
P=[]
P.append(('Como usar','<p>Edital verticalizado é a lista do que estudar, com um assunto por linha. Você marca o que já fez e vê o que falta.</p><h3>O que marcar</h3>'+tab([['Li','Você leu a página do módulo'],['Fiz questões','Você respondeu às questões desse assunto e conferiu o gabarito'],['1, 7 e 30 dias','Você revisou depois desse tempo, sem abrir o resumo antes']],['Coluna','Quando marcar'],30)+'<h3>Como decidir o que estudar hoje</h3>'+tab([['1','Linha com revisão vencida vem primeiro'],['2','Depois, linha lida mas sem questões'],['3','Por último, um assunto novo']])+av('Esta é a versão antes do edital',['O edital da Guarda Municipal de Resende não tinha saído em 28 de dezembro de 2026.',f'As {tot} linhas são os assuntos deste kit. Não são o programa oficial.','Quando o edital sair, use a última página para acertar a lista. O edital manda.'])))
blocos=[[D[0]],[D[1]],[D[2],D[3]],[D[4],D[5]],[D[6]]]
for b in blocos:
    h=tit(b[0][0]).split('\n')[0]+quadro(b[0][1])
    for n,m in b[1:]: h+=f'<h3 style="font-size:19pt;margin:9mm 0 3mm">{n}</h3>'+quadro(m)
    P.append((None,h))
P[-1]=(None,P[-1][1]+'<h3 style="font-size:19pt;margin:9mm 0 3mm">Fechamento</h3><table class="ev"><tr><th>Tarefa</th><th>Feito</th></tr>'+''.join(f'<tr><td>{t}</td><td>{cx}</td></tr>' for t in ['Simulado de 40 questões, com relógio (vendido à parte)','Correção do simulado e caderno de erros em dia','Mapas mentais vistos sem olhar as respostas','“Resumo para a véspera” de cada módulo','Local de prova, documento e caneta separados'])+'</table>')
P.append(('Quando o edital sair','<p>Abra o anexo do conteúdo programático e faça três coisas.</p>'+tab([['1','Risque da sua lista o que o edital não pede'],['2','Escreva abaixo o que ele pede e não está na lista'],['3','Anote o número de questões e o peso. Estude primeiro o que vale mais']])+'<h3>Assuntos novos do edital</h3><table class="ev br"><tr><th>Assunto</th><th>Questões</th><th>Peso</th><th>Li</th><th>Fiz questões</th><th>Revisei</th></tr>'+('<tr><td></td><td></td><td></td>'+f'<td>{cx}</td>'*3+'</tr>')*13+'</table>'))
ok='<svg class="ok" viewBox="0 0 100 100" aria-hidden="true"><rect x="4" y="12" width="76" height="76" rx="13" fill="none" stroke="#fff" stroke-width="7"/><path d="M24 48 42 67 92 14" fill="none" stroke="#ff6a4d" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></svg>'
s=[f'<section class="pg capa"><p class="rot">Guarda Municipal de Resende</p><div class="letra">{ok}</div><h1 style="font-size:54pt">Edital<br>verticalizado</h1><p class="sub">{"Programa oficial" if OFICIAL else "Versão antes do edital"}: {tot} assuntos, um por linha, para você marcar.</p></section>']
for n,(t,b) in enumerate(P,2): s.append(f'<section class="pg">{tit(t) if t else ""}{b}<div class="pe"><span>Edital verticalizado</span><span>{n}</span></div></section>')
d=R+'extras/edital-verticalizado';os.makedirs(d,exist_ok=True)
open(d+'/modulo.html','w').write('<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Edital verticalizado: Guarda Municipal de Resende</title><link rel="stylesheet" href="../../base/estilo.css">'+css+'</head><body>\n'+'\n\n'.join(s)+'\n</body></html>\n')
print(tot,'assuntos')
