# Confere penas, prazos e artigos dos módulos de leis com o texto oficial (Câmara dos Deputados).
# Uso: python3 -I conferir-leis.py PASTA_COM_OS_TXT   (um .txt por lei: mdp, eca, cp, cpp...)
import re,sys
D=sys.argv[1]+'/'
def art(f,n):
    t=re.sub(r'(?<=\d)[ºo°]','º',open(D+f+'.txt').read()); m=re.search(r'(?m)^Art\. ?'+n+r'(?:º)?(?![\dº]|-[A-Z\d])',t)
    assert m,(f,n); e=re.search(r'(?m)^Art\. ?\d',t[m.end():]); return re.sub(r'\s+',' ',re.sub(r' \([^()]*\)',' ',t[m.start():m.end()+(e.start() if e else 3000)]))
X='''mdp 5 independentemente de coabitação
mdp 7 VI - a violência vicária
mdp 12 III - remeter, no prazo de 48
mdp 18 no prazo de 48
mdp 12-C quando o Município não for sede de comarca
mdp 12-C prazo máximo de 24
mdp 19 enquanto persistir risco
mdp 22 monitoração eletrônica
mdp 24-A reclusão, de 2 a 5 anos, e multa
mdp 24-A apenas a autoridade judicial poderá conceder fiança
mdp 17 cesta básica
mdp 41 não se aplica a Lei nº 9.099
eca 2 até doze anos de idade incompletos
eca 108 quarenta e cinco dias
eca 121 excederá a três anos
eca 121 vinte e um anos
eca 121 seis meses
eca 131 não jurisdicional
eca 132 5 membros
eca 132 mandato de 4 anos
eca 171 autoridade judiciária
eca 172 autoridade policial competente
eca 178 compartimento fechado
eca 230 sem estar em flagrante
eca 232 vexame
eca 243 detenção de 2 a 4 anos, e multa
eca 83 menor de 16
racismo 2º-A reclusão, de 2 a 5 anos, e multa
racismo 2º-A aumentada de metade
racismo 20 reclusão de um a três anos e multa
racismo 8 reclusão de um a três anos
racismo 20-A descontração
racismo 20-B funcionário público
ambiental 29 reclusão, de 2 a 5 anos, e multa
ambiental 29-A reclusão de 2 a 5 anos, e multa
ambiental 29-A reclusão de 3 a 8 anos, e multa
ambiental 32 detenção, de três meses a um ano, e multa
ambiental 32 equídeos
ambiental 42 detenção de um a três anos ou multa
ambiental 65 detenção, de 3 meses a 1 ano, e multa
ambiental 65 6 meses a 1 ano de detenção e multa
susp 9 guardas municipais
susp 4 uso comedido e proporcional
desarm 12 detenção, de 1 a 3 anos, e multa
desarm 13 detenção, de 1 a 2 anos, e multa
desarm 14 reclusão, de 2 a 4 anos, e multa
desarm 15 reclusão, de 2 a 4 anos, e multa
desarm 16 reclusão, de 3 a 6 anos, e multa
desarm 16 raspado
drogas 33 reclusão de 5 a 15 anos
drogas 33 detenção, de 6 meses a 1 ano
drogas 35 duas ou mais pessoas
drogas 35 reclusão, de 3 a 10 anos
drogas 48 não se imporá prisão em flagrante
abuso 1 mero capricho
abuso 3 incondicionada
abuso 4 reincidência
abuso 13 de 1 a 4 anos
abuso 16 de 6 meses a 2 anos
abuso 21 de 1 a 4 anos
abuso 22 antes das 5h
abuso 33 de 6 meses a 2 anos
tortura 1 reclusão, de dois a oito anos
tortura 1 detenção de um a quatro anos
tortura 1 oito a dezesseis anos
tortura 1 um sexto até um terço
tortura 1 dobro do prazo
hediondos 1 vicaricídio
hediondos 1 uso proibido
hediondos 2 anistia, graça e indulto
ctb 61 sessenta quilômetros por hora, nas vias arteriais
ctb 165 suspensão do direito de dirigir por 12
ctb 165-A 12 meses
ctb 167 grave
ctb 252 gravíssima
ctb 258 293,47
ctb 258 88,38
ctb 259 gravíssima - sete pontos
ctb 261 40 pontos, caso não conste
ctb 301 pronto e integral socorro
ctb 302 dois a quatro anos
ctb 302 cinco a oito anos
ctb 303 seis meses a dois anos
ctb 305 seis meses a um ano, ou multa
ctb 306 seis meses a três anos
ctb 309 seis meses a um ano, ou multa
cp 14 um a dois terços
cp 16 recebimento da denúncia
cp 25 refém
cp 121 seis a vinte anos
cp 121 detenção, de um a três anos
cp 121-A 20 a 40 anos
cp 121-B 20 a 40 anos
cp 129 trinta dias
cp 129 reclusão, de um a cinco anos
cp 155 reclusão, de 1 a 6 anos, e multa
cp 155 2 a 8 anos
cp 157 6 a 10 anos
cp 157 2/3
cp 157 arma branca
cp 158 quatro a dez anos
cp 163 seis meses a três anos
cp 168 um a quatro anos
cp 171 1 a 5 anos
cp 180 2 a 6 anos
cp 316 Exigir
cp 317 Solicitar ou receber
cp 319 sentimento pessoal
cp 320 indulgência
cp 327 sem remuneração
cp 329 violência ou ameaça
cpp 10 10 dias
cpp 10 30 dias
cpp 158-A preservação do local de crime
cpp 292 mulheres grávidas
cpp 301 deverão prender
cpp 306 nota de culpa
cpp 310 audiência de custódia
cpp 322 superior a 4
improb 9 enriquecimento ilícito
improb 11 parente em linha reta
improb 12 até 14 anos
improb 12 até 12 anos
improb 14 Qualquer pessoa
improb 20 trânsito em julgado
improb 23 8 anos
procadm 13 caráter normativo
procadm 24 cinco dias
procadm 49 trinta dias
procadm 54 cinco anos
procadm 55 convalidados
procadm 56 independe de caução
procadm 59 dez dias'''
ruim=0
n=lambda s:re.sub(r'\bde (?=\d)|,','',s.lower())
for l in X.split('\n'):
    f,a,x=l.split(' ',2)
    if n(x) not in n(art(f,a)): ruim+=1; print('CONFERIR:',l)
print(len(X.split(chr(10))),'pontos,',ruim,'a conferir')
