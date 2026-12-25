from som_palavra import *
# espinhos dissonantes; depois uma nota doce para cada palavra do favo, em mi bemol maior.
pad(0,4.8,[39,51,54,58]); pad(3.4,5.0,[44,51,56,59]); pad(7.4,4.4,[46,53,58,62]); pad(11.2,4.6,[39,51,58,63,67],.055); pad(15.0,5.0,[44,56,60,63,67],.055)
for s in[.05,.35,1.6]:
    for n in(54,55,60): nota(s,n,.13,.7)
for s,n in[(3.6,63),(5.0,59),(6.4,58),(7.9,62),(9.3,65),(10.4,68)]: nota(s,n)
for i,n in enumerate([75,79,82,87,91]): nota(11.4+i*16/30,n,.2); clique(11.4+i*16/30,1600,.07,.05,.5)
for i,n in enumerate([87,82,79,80,84,87,86,82,79,82]): nota(14.4+i*.42,n,.13)
for i in range(3): ruido(6,.006,np.clip((t-14-i*.6)/1,0,1)*(np.sin(2*np.pi*(190+i*17)*t)>0)*(.5+.5*np.sin(2*np.pi*(.4+i*.13)*t)),.25+i*.25)
for s,n in[(18.5,63),(18.56,67),(18.62,70),(18.68,75)]: nota(s,n,.14,1.3)
salva('palavra-mel')
