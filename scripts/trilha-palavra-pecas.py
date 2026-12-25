from som_palavra import *
# notas soltas sem direção; cada peça encaixa com um clique; a última (13,6 s) fecha o acorde de mi maior.
pad(0,4.6,[40,52,55,58]); pad(3.3,5.0,[36,52,55,59]); pad(7.4,5.6,[45,52,57,59]); pad(13.4,3.2,[40,52,56,59,64],.06); pad(15.9,4.1,[45,52,57,61,64],.055)
for s,n in[(.4,71),(1.1,58),(2.0,66),(2.9,61),(4.0,70),(5.0,64)]: nota(s,n,.12,1.1)
for i in range(11): clique(5.87+i*13/30+1.05,900+i*70,.17,.04,.35+.03*i); nota(6.95+i*13/30,[64,66,68,71,73,71,76,75,73,76,78][i],.11,1.2)
clique(13.45,520,.34,.07,.6); clique(13.5,1500,.14,.06,.6)
for i,n in enumerate([64,68,71,76,80]): nota(13.55+i*.09,n,.14,2)
for i,n in enumerate([83,80,76,78,81,85,83,80]): nota(14.8+i*.45,n,.13)
for s,n in[(18.5,64),(18.56,68),(18.62,71),(18.68,76)]: nota(s,n,.14,1.3)
salva('palavra-pecas')
