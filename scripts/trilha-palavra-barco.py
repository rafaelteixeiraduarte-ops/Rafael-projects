from som_palavra import *
# tempestade (vento, chuva e trovões) que silencia; depois ré bemol maior e ondas mansas.
cai=np.clip((10.6-t)/3.2,0,1)
pad(0,4.8,[37,44,49,52],.05); pad(3.4,5.0,[33,45,49,52]); pad(7.4,4.4,[44,51,56,60]); pad(11.4,4.6,[49,56,61,65],.055); pad(15.2,4.8,[42,54,58,61,65],.055)
ruido(50,.42,cai*(.6+.4*np.sin(2*np.pi*.33*t))); ruido(3,.028,cai,.4)
for q,p in[(30,.8),(118,.2),(206,.85)]:
    s=q/30+.12; ruido(260,1.3,(t>s)*np.exp(-np.maximum(t-s,0)*2.2),p); clique(s,55,.35,.4,p)
ruido(60,.13,np.clip((t-10.5)/2,0,1)*(.5+.5*np.sin(2*np.pi*.2*t)))
for s,n in[(.4,64),(1.7,61),(3.6,64),(4.9,68),(6.6,66),(8.2,63)]: nota(s,n)
for i,n in enumerate([68,73,77,80]): nota(10.6+i*.3,n,.14)
for i,n in enumerate([80,77,73,75,77,82,80,77,73,77,80,77]): nota(12.6+i*.47,n,.14,2.4)
for s,n in[(18.5,61),(18.56,65),(18.62,68),(18.68,73)]: nota(s,n,.14,1.3)
salva('palavra-barco')
