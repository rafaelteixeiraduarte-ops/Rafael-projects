from som_palavra import *
# canto de baleia no fundo escuro, bolhas; subida (8 a 14 s), esguicho (14,9 s) e final em sol maior.
def canto(s,a,b,d,v=.13,pan=.5):
    k=np.arange(int(d*R))/R; u=k/d; f=hz(a+(b-a)*np.sin(u*np.pi/2)+.25*np.sin(2*np.pi*4.5*k))
    soma(s,v*np.sin(2*np.pi*np.cumsum(f)/R)*np.sin(np.pi*u)**.8,pan)
pad(0,4.8,[31,43,46,50],.055); pad(3.6,4.6,[27,43,46,51],.055); pad(7.4,4.2,[36,48,52,55]); pad(11.0,4.4,[38,50,54,57,62],.055); pad(14.9,5.1,[43,50,55,59,62,67],.055)
ruido(160,.5,np.clip((13-t)/3,0,1)*(.7+.3*np.sin(2*np.pi*.15*t)))
canto(.4,50,57,2.2,pan=.35); canto(3.6,55,48,2.4,pan=.65); canto(8.2,50,62,2.4,.14); canto(16.6,59,67,1.6,.09,.6)
for s,n in[(1.4,67),(2.9,70),(4.9,69),(6.2,67)]: nota(s,n,.16)
for i in range(22): clique(8+i*.27,700+90*i,.05,.06,.3+.02*i)
for i,n in enumerate([62,67,71,74,79,83]): nota(8.4+i*.5,n,.13)
for i,n in enumerate([74,78,81]): nota(12+i*.6,n,.13)
ruido(4,.13,(t>14.7)*np.exp(-np.maximum(t-14.7,0)*2)); 
for i,n in enumerate([79,83,86,91,86,83]): nota(14.95+i*.5,n,.15,2.2)
for s,n in[(18.3,55),(18.38,62),(18.46,67),(18.54,71)]: nota(s,n,.13,1.3)
salva('palavra-baleia')
