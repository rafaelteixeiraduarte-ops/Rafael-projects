from som_palavra import *
# passos corridos na esteira que vão parando; a moeda tilinta; lá maior quente no abraço.
pad(0,4.8,[42,49,54,57]); pad(3.4,5.0,[38,50,54,57]); pad(7.4,4.4,[40,52,56,59]); pad(11.3,4.6,[45,52,57,61,64],.055); pad(15.2,4.8,[38,50,57,62,66],.055)
s=.1
while s<10.2:
    clique(s,150,.2,.05,.62); s+=.32 if s<7.7 else .32+(s-7.7)*.16
for i,(s,n) in enumerate([(.5,66),(1.6,69),(2.7,66),(3.9,62),(5.2,66),(6.5,64),(7.9,68),(9.4,71)]): nota(s,n)
for i,s in enumerate([11.53,11.95,12.2,12.36]): clique(s,2900-i*60,.16-.035*i,.12,.8); clique(s,4300,.06-.012*i,.1,.8)
for i,n in enumerate([64,69,73,76]): nota(12.4+i*.3,n,.15)
for i,n in enumerate([81,80,76,73,74,78,81,80,76,73,76]): nota(14.0+i*.42,n,.14,2.3)
for s,n in[(18.5,69),(18.56,73),(18.62,76)]: nota(s,n,.14,1.3)
salva('palavra-tesouro')
