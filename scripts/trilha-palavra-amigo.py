from som_palavra import *
# ré menor sozinho; fá maior quando o amigo chega e a escada desce.
pad(0,4.8,[38,50,53,57]); pad(3.4,5.0,[46,53,58,62]); pad(7.4,4.6,[41,53,57,60]); pad(11.2,4.8,[48,55,60,64],.05); pad(15.2,4.8,[41,53,60,65,69],.055)
for s,n in[(.3,57),(1.5,53),(2.7,52),(3.7,57),(5.2,62),(6.3,65),(7.3,64),(8.3,67),(9.4,69)]: nota(s,n)
for i in range(6): clique(5.05+i*.48,170,.16,.09,.2)          # passos do amigo
for i in range(7): clique(10.6+i*.16,900-i*60,.09,.06,.35)    # escada descendo
for i,n in enumerate([53,57,60,62,65,69,72]): nota(13.3+i*.34,n,.18)  # um degrau, uma nota
for i,n in enumerate([72,69,72,77,76,72]): nota(16.0+i*.42,n,.13)
for s,n in[(18.5,65),(18.56,69),(18.62,72)]: nota(s,n,.14,1.4)
salva('palavra-amigo')
