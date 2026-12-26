import os; os.environ['TEMPO']='100'
from som_palavra import *
# trilha original e discreta: base calma em dó, com toques nos momentos de ação da tela.
P=.6; ac=[[48,55,60,64],[45,52,57,60],[41,48,57,60],[43,50,55,59]]
for c in range(int(96/(8*P))):
    s=c*8*P; a=ac[c%4]; pad(s,8*P+1.4,a,.03)
    for i,q in enumerate([0,2,3,1,2,3,2,1]): nota(s+i*P,a[q]+12,.075,1.6)
    nota(s,a[0]-12,.12,2.5)
for s in [15,23,34,47,55,64,85,95]: nota(s+.1,79,.12,2); nota(s+.22,84,.1,2)
for s in [18.4,49.33,51.33]: clique(s,1500,.16,.06); clique(s+.05,2300,.1,.05)
for s in [74.6]: [nota(s+i*.09,n,.13,1.6) for i,n in enumerate([72,76,79])]
for s in [83.07]: [nota(s+i*.09,n,.13,1.8) for i,n in enumerate([72,76,79,84])]
salva('treino-kanban')
