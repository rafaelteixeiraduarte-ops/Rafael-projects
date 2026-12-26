import os, subprocess, sys
# Quatro trilhas originais de 20 s; sem argumento, gera todas ao mesmo tempo.
if len(sys.argv)<2:
    ps=[subprocess.Popen([sys.executable,__file__,q]) for q in('celular','fofoca','carteira','compras')]; sys.exit(max(p.wait() for p in ps))
from som_palavra import *
q=sys.argv[1]
def fim(b):
    for i,n in enumerate(b): nota(18.2+i*.08,n,.13,1.6)
if q=='celular': # toques de tela no escuro; o silêncio quando vira o aparelho; ré maior em casa
    pad(0,6.2,[38,45,50,53],.045); pad(5.4,6.4,[34,46,50,53]); pad(12,5,[38,54,57,62,66],.06); pad(15.8,4.2,[43,55,59,62,66],.055)
    for i in range(27): clique(.3+i*.41,1500+(i%4)*260,.05,.04,.3+.1*(i%4))
    clique(11.9,210,.4,.1)
    for i,n in enumerate([65,62,64,57,62,58,60,57]): nota(.6+i*1.3,n,.12)
    for i,n in enumerate([66,69,74,73,69,66,67,71,74,78,76]): nota(12.4+i*.52,n,.16,2.6)
    fim([50,57,62,66])
if q=='fofoca': # cochicho em pizzicato torto; passos; a palavra boa abre em fá maior
    pad(0,6,[40,47,52,55],.04); pad(5.4,6.6,[36,48,52,55],.04); pad(13.6,3.6,[41,53,57,60,65],.06); pad(16.2,3.8,[46,53,58,62,65],.055)
    for i in range(38): clique(.2+i*.29,[330,392,349,415][i%4],.11,.09,.25+.013*i)
    for i in range(7): clique(11.6+i*.3,150,.12,.06,.4+.04*i)
    for i,n in enumerate([64,63,67,64,60,63,59]): nota(.9+i*1.45,n,.11)
    for i,n in enumerate([65,69,72,77,76,72,70,74,77,81,79]): nota(13.9+i*.42,n,.16,2.5)
    fim([53,60,65,69])
if q=='carteira': # rua vazia; dúvida; corrida; entrega em sol maior
    pad(0,6.2,[43,50,55,58],.04); pad(5.6,5.8,[39,46,51,55],.045); pad(11,3.4,[41,48,53,57],.045); pad(14,3.2,[43,55,59,62,67],.06); pad(16.4,3.6,[48,55,60,64,67],.055)
    for i in range(8): clique(.2+i*.4,140,.11,.06,.35+.02*i)
    for i,n in enumerate([91,95,98]): nota(2.1+i*.12,n,.05,1.5)
    for i,n in enumerate([62,67,70,65,63,67,62]): nota(3.6+i*1.05,n,.12)
    for i in range(15): clique(11.1+i*.19,165,.13,.05,.4+.02*i)
    for i,n in enumerate([62,65,69,72,74,77]): nota(11.2+i*.45,n,.12,1.8)
    for i,n in enumerate([71,74,79,78,74,76,79,83,81]): nota(14.2+i*.47,n,.16,2.5)
    fim([55,62,67,71])
if q=='compras': # caixas caindo; a sala aperta; a cortina abre em lá maior
    pad(0,6.2,[45,52,57,60],.04); pad(5.6,6.2,[41,48,53,57],.045); pad(12,4.8,[45,57,61,64,69],.06); pad(16,4,[50,57,62,66,69],.055)
    for s in[1.5,3.6,5.4,6.75,8.25]: clique(s,95,.5,.16); clique(s+.02,240,.16,.06)
    clique(11.98,80,.55,.2)
    for i,n in enumerate([69,68,64,65,60,64,57]): nota(.5+i*1.5,n,.12)
    for i,n in enumerate([69,73,76,81,80,76,74,78,81,85,83,81]): nota(12.6+i*.46,n,.16,2.5)
    fim([57,64,69,73])
salva('palavra-'+q)
