from som_palavra import *
# dó menor quebrado; um sino para cada caco que encaixa; fá maior quando a luz acende (14 s).
pad(0,4.8,[36,48,51,55],.05); pad(3.4,5.0,[44,51,56,60]); pad(7.4,4.4,[41,53,56,60]); pad(11.0,3.9,[43,55,59,62],.05); pad(13.9,6.1,[41,53,60,65,69],.062)
for s,n in[(.3,63),(1.5,60),(2.8,59),(3.9,60),(5.1,63),(6.3,67)]: nota(s,n)
for i,n in enumerate([60,63,65,67,70,72]):
    s=(236+i*15+44)/30; nota(s,n,.18); clique(s,2400,.09,.06,.68)
for i,n in enumerate([72,74,77,79,81,84,86]): nota(11.8+i*.25,n,.09,2)
for i,n in enumerate([77,81,84,81,79,77,72,77,79,81]): nota(14.2+i*.42,n,.13)
for s,n in[(18.5,65),(18.56,69),(18.62,72),(18.68,77)]: nota(s,n,.14,1.3)
salva('palavra-vaso')
