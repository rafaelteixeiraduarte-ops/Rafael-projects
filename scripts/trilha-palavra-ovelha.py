from som_palavra import *
# lá bemol: noite com grilos; amanhece no caminho de volta (12,8 s).
pad(0,4.8,[41,53,56,60]); pad(3.4,5.0,[44,51,56,60]); pad(7.4,4.8,[49,56,61,65]); pad(11.4,4.4,[51,58,63,67],.05); pad(15.0,5.0,[44,56,60,63,68],.058)
for s,n in[(.3,60),(1.7,56),(3.0,55),(3.9,56),(5.0,60),(6.1,63),(7.2,61),(8.3,65),(9.4,68)]: nota(s,n)
grilo=np.clip((12-t)/2,0,1)*(np.sin(2*np.pi*22*t)>.2)*(np.mod(t,1.35)<.42)
soma(0,.012*np.sin(2*np.pi*4300*t)*np.convolve(grilo,np.ones(240)/240,'same'),.8)
for i in range(11): clique(3.6+i*.46,150,.12,.09,.8-i*.03)
nota(9.0,80,.12); nota(9.12,84,.1)
def balido(s,p,v=.05,d=.6,f0=520):
    k=np.arange(int(d*R))/R; f=f0*(1+.05*np.sin(2*np.pi*9*k)); a=2*np.pi*np.cumsum(f)/R
    soma(s,v*sum(np.sin(j*a)/j for j in(1,2,3,4,5))*np.sin(np.pi*k/d)**.7*(.75+.25*np.sin(2*np.pi*9*k)),p)
balido(1.1,.3); balido(12.1,.45,.05,.45,600); balido(17.7,.75,.045,.5,470)
for i,n in enumerate([68,72,75,80,79,75,72,75,77,80,84,80]): nota(12.8+i*.46,n,.13)
for s,n in[(18.5,68),(18.56,72),(18.62,75)]: nota(s,n,.14,1.3)
salva('palavra-ovelha')
