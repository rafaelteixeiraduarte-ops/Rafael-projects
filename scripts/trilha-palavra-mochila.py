from som_palavra import *
# passos pesados em fá menor; pedras caem (11,3 s); lá bemol maior leve e passarinhos.
pad(0,4.8,[41,53,56,60]); pad(3.4,5.0,[37,49,56,60]); pad(7.4,4.4,[43,55,58,61]); pad(11.4,4.4,[44,56,60,63,67],.055); pad(15.0,5.0,[49,56,60,65,68],.055)
for i in range(14): clique(.35+i*.76,95,.22,.09,.4)
for s,n in[(.4,60),(1.9,56),(3.6,61),(5.1,60),(6.6,56),(8.0,58),(9.5,55)]: nota(s,n)
for i in range(4):
    s=(338+i*5+20)/30; clique(s,75,.5,.16,.3); ruido(12,.12,(t>s)*np.exp(-np.maximum(t-s,0)*22),.3)
for i,n in enumerate([68,72,75,72,77,75,72,70,72,75,80]): nota(12.9+i*.5,n,.14,2.4)
def pio(s,p):
    k=np.arange(int(.12*R))/R
    for j in range(3): soma(s+j*.13,.03*np.sin(2*np.pi*(2600*k+4200*k*k))*np.hanning(len(k)),p)
for s,p in[(16.3,.25),(17.3,.35),(18.6,.25)]: pio(s,p)
for s,n in[(18.5,68),(18.56,72),(18.62,75)]: nota(s,n,.14,1.3)
salva('palavra-mochila')
