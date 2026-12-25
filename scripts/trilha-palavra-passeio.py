from som_palavra import *
# tique-taque apressado; vira uma valsinha calma em ré bemol maior quando andam juntos.
pad(0,4.8,[46,53,58,61]); pad(3.4,5.0,[42,54,58,61]); pad(7.4,4.4,[44,51,56,60]); pad(11.2,4.6,[49,56,61,65],.055); pad(15.0,5.0,[42,54,58,61,65],.055)
for i in range(34): clique(.1+i*.25,1500 if i%2 else 1150,.05*(1-i/40),.03,.35)
for s,n in[(.4,65),(1.6,61),(2.8,58),(3.9,61),(5.1,66),(6.4,65),(7.7,63),(9.0,68),(10.2,65)]: nota(s,n)
mel=[77,73,68,70,73,77,78,77,73,75,77,80,77]
for i,n in enumerate(mel): nota(11.9+i*.48,n,.14)
for i in range(13):
    s=11.9+i*.48; nota(s,[49,56,61,42,54,58][i%6]+12*(i%3>0),.08,1.4)
for s,n in[(18.5,61),(18.56,65),(18.62,68),(18.68,73)]: nota(s,n,.14,1.3)
salva('palavra-passeio')
