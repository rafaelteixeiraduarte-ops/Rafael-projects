from som_palavra import *
# toc toc na madeira; a porta abre em mi maior (11,7 s) com passarinhos de notas.
pad(0,4.8,[40,52,55,59]); pad(3.4,5.0,[45,52,57,60]); pad(7.4,4.6,[47,54,57,63]); pad(11.6,4.4,[40,52,59,64,68],.055); pad(15.2,4.8,[45,57,61,64,68],.055)
for q in [20,34,48,214,228,242,300,312,324]:
    clique(q/30,190,.4,.05,.6); clique(q/30,520,.12,.03,.6)
for s,n in[(2.6,64),(3.8,67),(5.0,66),(6.2,64),(8.6,59),(9.4,63)]: nota(s,n)
for i,n in enumerate([64,68,71,76,80,83,88]): nota(11.7+i*.16,n,.14)
for i,n in enumerate([83,80,76,78,80,85,83,80,76,78,80,76]): nota(13.2+i*.45,n,.14)
for s,n in[(18.5,64),(18.56,68),(18.62,71),(18.68,76)]: nota(s,n,.14,1.3)
salva('palavra-porta')
