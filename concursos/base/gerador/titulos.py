T={'Verbos que mais caem':'high-voltage','Uma hora por dia':'alarm-clock','Tipos, gêneros e figuras':'performing-arts','Quem já foi parte de Resende':'puzzle-piece','Quando usar e quando não usar':'vertical-traffic-light','Quando usar a vírgula':'check-mark-button','Quando as leis não combinam':'balance-scale','Qual pronome usar':'mirror','Punições':'warning','Pegadinhas e revisão':'mouse-trap','Onde fica e quem são os vizinhos':'world-map','Onde colocar o pronome':'round-pushpin','O verbo segue o sujeito':'footprints','O que é regência':'magnet','O que o texto diz sem dizer':'shushing-face','O Prefeito e as leis':'necktie','O Município':'cityscape','Números, requisitos e controle':'abacus','Nomes e o “que” no meio':'link','Lugares, datas e véspera':'spiral-calendar','Lei nº 13.022/2014: a base':'open-book','Guarda e polícia municipal':'shield','Férias e licenças':'beach-with-umbrella','Entrar no serviço público':'door','Dois tipos de pergunta':'magnifying-glass-tilted-left','Depois e no meio do verbo':'puzzle-piece','Controle de revisão':'counterclockwise-arrows-button','Concordância do nome':'label','Como usar os flashcards':'card-index-dividers','Como fazer este simulado':'stopwatch','Comece pela proibição':'stop-sign','Casos do verbo':'card-file-box','Caderno de erros':'notebook-with-decorative-cover','As 8 semanas':'spiral-calendar','A vírgula que muda o sentido':'exploding-head','A regra cabe em uma conta':'plus','A história em uma linha do tempo':'hourglass-done','A Câmara Municipal':'classical-building','A Constituição mudou em dezembro':'bell','Folha de respostas':'pencil',
'Porcentagem sem fórmula':'money-with-wings','Regra de três':'balance-scale','Juros, média e frações':'money-bag','Áreas e medidas':'triangular-ruler','Lógica: negar e trocar':'brain','Sequências e chance':'game-die',
'O artigo 5º em resumo':'dove','A casa, a reunião e a prisão':'house-with-garden','Os remédios constitucionais':'pill','Artigo 37: a administração':'office-building','Cargo, concurso e estabilidade':'identification-card','O que mudou em 2025 e 2026':'bell'}
from fig import fig
import re
def tit(t):
    if t.startswith('Gabarito'): n='check-mark-button'
    elif 'questões inéditas' in t: n='writing-hand'
    else: n=T[t]
    return f'<h2 class="tf">{t}{fig(n,"tfig")}</h2>'
def aplica(p):
    s=open(p).read(); s=re.sub(r'<h2 class="tf">(.*?)<svg.*?</svg></h2>',r'<h2>\1</h2>',s,flags=re.S)
    s=re.sub(r'<h2>([^<]+)</h2>',lambda m:tit(m[1]) if (m[1] in T or m[1].startswith('Gabarito') or 'inéditas' in m[1]) else m[0],s); open(p,'w').write(s)
