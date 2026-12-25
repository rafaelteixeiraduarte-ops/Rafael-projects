from som_palavra import *
# si bemol menor apagado; ré bemol maior quando o reflexo cresce (11,3 s).
pad(0,4.8,[46,53,58,61]); pad(3.4,5.0,[42,54,58,61]); pad(7.4,4.4,[44,51,56,60]); pad(11.0,4.8,[49,56,61,65],.055); pad(15.0,5.0,[42,54,61,65,70],.055)
for s,n in[(.3,65),(1.4,61),(2.6,60),(3.7,61),(4.8,65),(5.9,68),(7.0,66),(8.1,65),(9.2,61)]: nota(s,n)
for i in range(5): clique(.5+i*.52,2100+i*120,.07)        # curtidas
for i in range(4): clique(9.0+i*.33+.5,260,.16,.09,.2+i*.12)  # fotos caindo
for i,n in enumerate([61,65,68,73,77,80]): nota(11.4+i*.36,n,.17)
for i,n in enumerate([85,80,77,80,82,80,77,73,77,80]): nota(13.9+i*.42,n,.12)
for s,n in[(18.5,61),(18.56,65),(18.62,68),(18.68,73)]: nota(s,n,.14,1.3)
salva('palavra-espelho')
