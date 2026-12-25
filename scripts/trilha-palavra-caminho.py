from som_palavra import *
# notas que andam em círculo; o nó desfaz numa escala que desce (8,8 s) e vira caminhada em sol maior.
pad(0,4.6,[40,52,55,58]); pad(3.3,5.0,[39,51,55,58]); pad(7.4,4.2,[38,50,55,57]); pad(11.0,4.6,[43,55,59,62,66],.055); pad(15.0,5.0,[36,52,55,62,67],.055)
for i,s in enumerate(np.arange(.3,7.9,.38)): nota(s,[64,67,70,66][i%4],.09,.9)
for i,n in enumerate([86,83,81,79,78,76,74,71]): nota(8.8+i*.17,n,.14)
for i in range(4): clique(10.75+i*.3,700+i*130,.18,.05,.6)
for s in np.arange(12.5,17.8,.36): clique(s,200,.13,.05,.55)
for i,n in enumerate([74,79,83,81,79,86,83,84,83,79,81,83,79]): nota(11.9+i*.48,n,.14)
for s,n in[(18.5,67),(18.56,71),(18.62,74),(18.68,79)]: nota(s,n,.14,1.3)
salva('palavra-caminho')
