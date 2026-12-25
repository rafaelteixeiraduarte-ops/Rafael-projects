from som_palavra import *
# relógio na madrugada; cada pensamento sobe e vira um brilho (de 8,9 a 11 s); canção de ninar em fá maior.
pad(0,4.6,[41,53,56,59]); pad(3.3,5.0,[37,53,56,60]); pad(7.4,4.2,[36,52,55,58]); pad(11.0,4.6,[41,53,57,60,64],.055); pad(15.0,5.0,[34,53,58,62,65],.055)
for i in range(18): clique(.25+i*.5,1900 if i%2 else 1500,.12*(1-i/22),.02,.55)
for s,n in[(.8,68),(2.1,65),(3.4,72),(4.8,68),(6.2,65),(7.6,67)]: nota(s,n)
for i,n in enumerate([77,81,84,89]): nota(9.1+i*.467,n,.18); clique(9.1+i*.467,2400,.05,.09,.4+.1*i)
for i,n in enumerate([72,77,81,77,72,77,81,84,82,79,77]): nota(11.6+i*.6,n,.13,2.4)
for s,n in[(18.4,65),(18.5,69),(18.6,72)]: nota(s,n,.13,1.4)
salva('palavra-sono')
