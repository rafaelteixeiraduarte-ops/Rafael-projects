from som_palavra import *
# passos sozinhos no vale; a partir de 8 s cada passo ganha um brilho ao lado; abre em lá bemol maior.
pad(0,4.8,[41,48,53,56],.05); pad(3.6,4.8,[37,49,53,56]); pad(7.8,4.0,[39,51,55,58]); pad(11.2,4.4,[44,51,56,60,63],.055); pad(15.0,5.0,[37,53,56,61,65],.055)
ruido(80,.35,np.clip((9-t)/2.5,0,1)*(.6+.4*np.sin(2*np.pi*.14*t)))
P=62/3/30
i=0
while i*P<18.4:
    clique(i*P+.1,130,.16,.07,.45)
    if i*P>7.7: nota(i*P+.22,[80,84,87,84,82,87,92,87][i%8],.1,1.6)
    i+=1
for s,n in[(.9,65),(2.4,68),(4.0,67),(5.6,63),(6.9,60)]: nota(s,n)
for k,n in enumerate([68,72,75,80,79,75,72,75,77,80]): nota(11.5+k*.68,n,.13,2.6)
for s,n in[(18.4,56),(18.48,63),(18.56,68),(18.64,72)]: nota(s,n,.13,1.3)
salva('palavra-vale')
