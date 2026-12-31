import os; os.environ['TEMPO']='30'
from som_palavra import *
# Fim de tarde em fá maior; cada foto acende com um sininho; tique-taque antes da
# meia-noite; doze horas no sino e os fogos abrem junto com a melodia.
for s,d,ns in[(0,5,[41,53,57,60]),(4.3,4.6,[46,53,58,62]),(8,4.6,[38,53,57,62]),(11.8,4.6,[36,52,55,60]),(15.6,4.8,[46,53,58,62]),(19.4,5,[36,48,55,58]),(23.8,3.8,[41,53,57,60,65]),(26.8,3.2,[46,53,58,62,65])]: pad(s,d,ns,.05)
for i in range(29): clique(2.7+i*.52,140,.09,.06,.42)
for i,n in enumerate([72,74,77,79,76]): # fotos: 128, 210, 292, 374, 456 quadros
    s=3.5+i*2.733; nota(s,n,.2,3); nota(s+.09,n+12,.07,2)
for s,n in[(.5,65),(1.2,69),(1.9,67),(4.6,69),(5.3,67),(7.3,70),(8,69),(10,65),(10.7,67),(12.8,69),(13.5,72),(15.6,64),(16.4,65)]: nota(s,n,.12,2.6)
for i,n in enumerate([65,69,72,70,69,67]): nota(18.2+i*.75,n,.15,3)
for i in range(9): clique(19.4+i*.5,1900 if i%2 else 1500,.07,.03,.7)
for i in range(4): # sino da torre
    s=23.87+i*1.35
    for n,v in[(53,.26),(65,.14),(72.2,.07)]: nota(s,n,v,min(3.6,29.9-s))
for i,n in enumerate([77,81,84,82,81,79,77,81,84,89,86,84]): nota(24.1+i*.4,n,.17,2.2)
for q,p in[(720,.25),(734,.75),(752,.5),(772,.2),(782,.85),(800,.4),(822,.7),(838,.25),(856,.55),(870,.8)]: # estouros
    s=q/30; ruido(26,.5,np.where(t>=s,np.exp(-(t-s)*7),0),p); ruido(3,.035,np.where(t>=s+.25,np.exp(-(t-s-.25)*4),0),p)
for i,n in enumerate([53,60,65,69]): nota(28.5+i*.07,n,.14,1.3)
salva('palavra-obrigado')
