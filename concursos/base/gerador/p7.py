from kit import *
from titulos import tit,T
T['Comece por aqui']='backhand-index-pointing-down'
b='<p>Você não precisa ler tudo de uma vez. Faça isto hoje, em 30 minutos.</p>'+tab([['1','Abra o módulo <b>Crase</b> e leia as páginas 2 e 3','10 min'],['2','Responda às questões 1 a 5 sem olhar o gabarito','10 min'],['3','Confira e anote o motivo de cada erro','5 min'],['4','Marque no plano de estudo o seu horário de amanhã','5 min']],None)
b+='<h3>Qual é a sua dificuldade?</h3>'+tab([['Errei muito Português','Concordância e Regência, um por semana'],['Travo em conta','Matemática, a partir de Porcentagem'],['Nunca li lei','Leis da Guarda. Depois, Leis de Resende'],['Leio e esqueço','Mapas mentais no dia seguinte e flashcards no ônibus'],['Tenho pouco tempo','Só o “Resumo para a véspera” de cada módulo, e as questões']],['Se for esta','Comece por este'],36)
b+=av('Sobre o edital',['O edital da Guarda Municipal de Resende ainda não tinha saído quando este kit foi feito, em dezembro de 2026.','Quando sair, compare o programa oficial com o arquivo <b>Edital verticalizado</b>. O edital manda.','Este material é independente. Não tem ligação com a Prefeitura nem com a banca.'])
d=R+'extras/comece-aqui';os.makedirs(d,exist_ok=True)
open(d+'/modulo.html','w').write(f'<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Comece por aqui</title><link rel="stylesheet" href="../../base/estilo.css"></head><body><section class="pg">{tit("Comece por aqui")}\n{b}<div class="pe"><span>Kit Guarda Municipal de Resende</span><span></span></div></section></body></html>')
