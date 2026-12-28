import os
from fig import fig
R='/home/user/Rafael-projects/concursos/divulgacao/';os.makedirs(R+'posts',exist_ok=True)
LG='<span class="lg">v<span class="ac">e</span>spera</span>'
CSS='''@font-face{font-family:Gabarito;src:url(../base/fontes/gabarito.woff2);font-weight:400 900}@font-face{font-family:Literata;src:url(../base/fontes/literata.woff2);font-weight:200 900}
*{box-sizing:border-box;margin:0}body{background:#777}.s{width:1080px;height:1350px;position:relative;overflow:hidden;padding:180px 88px 262px;font-family:Gabarito;color:#18233f;background:#fff;display:flex;flex-direction:column}
.n{background:#18233f;color:#fff}.r{background:#c8321f;color:#fff}.a{background:#ffd45c}.v{background:#cfe6da}.z{background:#d5e2f3}
h1{max-width:840px;font-size:108px;line-height:1;font-weight:800;letter-spacing:-.03em;text-wrap:balance}h2{max-width:840px;font-size:76px;line-height:1.04;font-weight:800;letter-spacing:-.025em;text-wrap:balance}
p{font-size:46px;line-height:1.32;font-weight:500;margin-top:36px;text-wrap:pretty}.lg{font:800 50px/1 Gabarito;letter-spacing:-.02em;white-space:nowrap}.ac{position:relative;display:inline-block}.ac::before{content:"";position:absolute;left:.13em;top:.02em;width:.34em;height:.115em;background:#c8321f;transform:rotate(-38deg);border-radius:.03em}
.n .ac::before{background:#ff6a4d}.r .ac::before{background:#ffd45c}.pe{position:absolute;left:88px;right:88px;bottom:185px;display:flex;justify-content:space-between;align-items:center;font-size:34px;font-weight:600}
.big{width:370px;height:370px;flex:0 1 370px;min-height:0;margin-top:auto;align-self:flex-end}.op{display:grid;gap:18px;margin-top:44px}.op div{background:#fff;border-radius:26px;padding:30px 36px;font-size:46px;line-height:1.2;font-weight:600;display:flex;gap:26px}.op b{color:#c8321f}.op .ok{background:#1f7a45;color:#fff}.op .ok b{color:#fff}
.li{display:grid;gap:26px;margin-top:44px}.li div{display:grid;grid-template-columns:120px 1fr;gap:34px;align-items:center;font-size:46px;line-height:1.24;font-weight:600}.li svg{width:120px;height:120px}
.vs{display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-top:56px}.vs div{background:#fff;color:#18233f;border-radius:30px;padding:44px 36px;font-size:42px;line-height:1.25;font-weight:600}.vs strong{display:block;font-size:104px;line-height:1.05;letter-spacing:-.03em}
em{font-style:normal;color:#c8321f}.n em{color:#ffb09f}.par{display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-top:60px}.par img{width:100%;border-radius:18px;box-shadow:0 0 0 3px #18233f}.img{margin-top:36px;border-radius:24px;width:860px;box-shadow:0 0 0 3px #18233f}'''
P=[]
def s(arq,cor,corpo,pe=''): P.append((arq,f'<section class="s {cor}" data-a="{arq}">{corpo}<div class="pe">{LG}<span>{pe}</span></div></section>'))
def li(*x): return '<div class="li">'+''.join(f'<div>{fig(f)}<span>{t}</span></div>' for f,t in x)+'</div>'
def op(ls,ok=None): return '<div class="op">'+''.join(f'<div{" class=ok" if ok==i else ""}><b>{"ABCD"[i]}</b><span>{t}</span></div>' for i,t in enumerate(ls))+'</div>'
def q(k,cor,fg,perg,ls,ok,expl):
    s(f'{k}-1',cor,f'<h2>{perg}</h2>{op(ls)}','Resposta no próximo')
    s(f'{k}-2',cor,f'<h2>Letra {"ABCD"[ok]}</h2><p>{expl}</p>{fig(fg,"big")}','Salve para revisar')
# 01 lei mudou
s('01-lei-mudou-1','n','<h1>A Constituição mudou em dezembro</h1><p>Vai fazer prova de Guarda Municipal? Veja o que há de novo.</p>'+fig('bell','big'),'Arraste')
s('01-lei-mudou-2','a','<h2>Entrou a polícia municipal</h2><p>A Emenda nº 142, de 3 de dezembro de 2026, pôs as polícias municipais na lista do artigo 144.</p>'+fig('shield','big'),'2 de 5')
s('01-lei-mudou-3','z','<h2>A guarda não virou polícia sozinha</h2><p>O Município precisa cumprir requisitos. E não pode manter dois órgãos com a mesma função.</p>'+fig('balance-scale','big'),'3 de 5')
s('01-lei-mudou-4','v','<h2>E mais duas mudanças</h2>'+li(('railway-track','A polícia ferroviária federal saiu da lista. A PRF cuida das ferrovias federais.'),('magnifying-glass-tilted-left','O Ministério Público faz o controle externo das guardas.')),'4 de 5')
s('01-lei-mudou-5','n','<h2>Antes de decorar, olhe o seu edital</h2><p>Ele diz até que data a lei vale para a prova. Edital antigo pode cobrar o texto anterior.</p>'+fig('page-with-curl','big'),'Envie para quem vai prestar')
# 02 crase
q('02-crase','a','running-shoe','Qual frase está certa?',['Fui à pé.','Fui à praça.','Começou à chover.','Entreguei à ele.'],1,'Troque por palavra masculina: fui <b>ao</b> parque, fui <b>à</b> praça. Antes de verbo, de “ele” e de “pé”, não há crase.')
# 03 quatis
s('03-quatis-1','v','<h1>Quatis já foi parte de Resende?</h1><p>Pense antes de arrastar.</p>'+fig('world-map','big'),'Arraste')
s('03-quatis-2','v','<h2>Não. Quatis saiu de Barra Mansa.</h2>'+li(('national-park','Itatiaia saiu de Resende em 1988.'),('factory','Porto Real saiu de Resende em 1995.'),('cross-mark','Quatis é vizinho, mas veio de Barra Mansa.')),'Mande para um resendense')
# 04 estabilidade
s('04-estabilidade-1','n','<h1>Estável em 2 ou em 3 anos?</h1><p>Em Resende, as duas respostas aparecem na lei.</p>'+fig('exploding-head','big'),'Arraste')
s('04-estabilidade-2','z','<h2>Depende do que a questão pede</h2><div class="vs"><div><strong>2</strong>“Segundo a Lei Orgânica de Resende”, artigo 32</div><div><strong>3</strong>“Segundo a Constituição”, artigo 41, ou o Estatuto, artigo 82</div></div><p>A regra que vale hoje é a de 3 anos.</p>','Salve para revisar')
# 05 mapa
s('05-mapa-crase-1','a','<h2>Crase em um mapa só</h2><img class="img" src="mapa-crase.png"><p>Salve e olhe de novo amanhã. Depois, em 7 dias.</p>','Salve')
# 06 reunião
q('06-reuniao','z','megaphone','Para se reunir em praça pública, a Constituição exige:',['autorização do Prefeito','pagamento de taxa','aviso prévio','ordem do juiz'],2,'Artigo 5º, inciso XVI. A reunião deve ser pacífica e sem armas. Aviso, e não autorização.')
# 07 porcentagem
s('07-porcentagem-1','a','<h1>15% de 80 em 5 segundos</h1><p>Sem calculadora e sem fórmula.</p>'+fig('stopwatch','big'),'Arraste')
s('07-porcentagem-2','a','<h2>Comece pelos 10%</h2><div class="op"><div><b>10%</b><span>8</span></div><div><b>5%</b><span>metade: 4</span></div><div class="ok"><b>15%</b><span>8 + 4 = 12</span></div></div><p>Agora tente 15% de 240. Responda nos comentários.</p>','Salve para revisar')
# 08 distritos
s('08-distritos-1','v','<h2>Os 7 distritos de Resende</h2><div class="op">'+''.join(f'<div style="padding:14px 32px;font-size:40px"><b>{i}º</b><span>{d}</span></div>' for i,d in enumerate(['Centro','Agulhas Negras','Bulhões','Visconde de Mauá','Pedra Selada','Fumaça','Engenheiro Passos'],1))+'</div>','Em qual você mora?')
# 09 gratis
s('09-crase-gratis-1','r','<h1>Módulo de crase grátis</h1><p>7 páginas, 10 questões inéditas e gabarito comentado. Comente <b>CRASE</b> e eu envio.</p>'+fig('wrapped-gift','big'),'Grátis')
# 10 kit
s('10-kit-1','n','<h1 style="font-size:96px;max-width:900px">Kit Guarda Municipal de Resende</h1>'+li(('open-book','17 módulos, de Português à Lei Orgânica'),('writing-hand','192 questões inéditas comentadas'),('world-map','19 mapas mentais e 96 flashcards'),('spiral-calendar','Plano de estudo de 8 semanas')),'Link na bio')
q('13-caderno','z','police-officer','Um motorista oferece R$&nbsp;100 ao guarda para não ser multado. Ele comete:',['corrupção passiva','corrupção ativa','concussão','prevaricação'],1,'Quem <b>oferece</b> é o particular: corrupção ativa, artigo 333 do Código Penal. O funcionário que pede ou recebe comete a passiva.')
s('13-caderno-3','n','<h1 style="font-size:96px">200 questões para treinar</h1>'+li(('writing-hand','Todas inéditas, com 4 alternativas'),('speech-balloon','Gabarito comentado, uma por uma'),('bar-chart','Divididas pelo que mais caiu em 7 provas de Guarda')),'Link na bio')
s('11-por-dentro-1','z','<h2>As leis de Resende em 12 páginas</h2><div class="par"><img src="pagina-leis.png"><img src="pagina-prefeito.png"></div>','Arraste')
s('11-por-dentro-2','a','<h2>E um mapa para revisar rápido</h2><img class="img" src="mapa-lei.png"><p>A Lei Orgânica em uma página.</p>','Kit Guarda Municipal de Resende')
html=f'<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Posts da Véspera</title><style>{CSS}</style></head><body>'+'\n'.join(x for _,x in P)
# marca
html+=f'<section class="s n" data-a="../marca/perfil" style="height:1080px;padding:60px;align-items:center;justify-content:center"><span class="lg" style="font-size:760px;line-height:.8;margin-top:10px">v<span class="ac" style="display:none"></span></span></section>'
html=html.replace('v<span class="ac" style="display:none"></span>','<span class="ac">e</span>')
html+=f'<section class="s n" data-a="../marca/capa-facebook" style="width:1640px;height:624px;padding:60px;flex-direction:row;align-items:center;justify-content:center;gap:70px"><span class="lg" style="font-size:190px">v<span class="ac">e</span>spera</span><p style="margin:0;font-size:50px;max-width:520px">Material de concurso direto ao ponto, para ler até a véspera.</p></section>'
html+=f'<section class="s" data-a="../marca/logo-claro" style="height:480px;padding:60px;align-items:center;justify-content:center"><span class="lg" style="font-size:240px">v<span class="ac">e</span>spera</span></section><section class="s n" data-a="../marca/logo-escuro" style="height:480px;padding:60px;align-items:center;justify-content:center"><span class="lg" style="font-size:240px">v<span class="ac">e</span>spera</span></section></body></html>'
open(R+'posts.html','w').write(html)
