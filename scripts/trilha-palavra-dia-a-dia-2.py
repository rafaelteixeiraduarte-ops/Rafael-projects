import os, subprocess, sys
# Dez trilhas originais de 20 s, quatro por vez. Cada uma: acordes (início, duração, notas),
# melodia antes e depois da virada, e os sons da cena.
NOMES=['espera','manha','geladeira','pausa','prova','saudade','chuva','emprego','verdade','louca']
if len(sys.argv)<2:
    from concurrent.futures import ThreadPoolExecutor
    with ThreadPoolExecutor(4) as e: r=list(e.map(lambda q: subprocess.call([sys.executable,__file__,q]),NOMES))
    sys.exit(max(r))
from som_palavra import *
q=sys.argv[1]
def cama(a,b,c,d,t=12.2): pad(0,6.2,a,.042); pad(5.7,t-5.3,b,.045); pad(t,20-t-3.8,c,.06); pad(16,4,d,.055)
def canto(ini,passo,ns,v=.13,d=2.4):
    for i,n in enumerate(ns): nota(ini+i*passo,n,v,d)
def fim(b):
    for i,n in enumerate(b): nota(18.2+i*.08,n,.13,1.6)
if q=='espera': # relógio; a flor abre em ré maior
    cama([38,50,53,57],[46,50,53,58],[38,54,57,62],[43,55,59,62])
    for i in range(38): clique(.25+i*.5,1900 if i%2 else 1500,.07 if i<24 else .03,.03,.35)
    canto(.8,1.5,[69,65,67,64,65,62,64]); canto(12.4,.55,[66,69,74,73,71,69,74,78,76],.16); fim([50,57,62,66])
if q=='manha': # caixinha de música; o sol nasce em mi maior
    cama([40,47,52,55],[45,52,55,60],[40,56,59,64],[45,57,61,64])
    canto(.7,1.35,[71,67,69,64,67,62,64,59]); canto(12.6,.42,[64,68,71,76,75,71,73,76,80,83,80,76],.15)
    for i in range(6): clique(15.2+i*.42,2600+(i%3)*300,.05,.07,.25+.1*i)
    fim([52,59,64,68])
if q=='geladeira': # zumbido grave; passos da vizinha; as prateleiras enchem subindo a escala
    cama([36,48,51,55],[44,48,51,56],[36,55,60,64],[41,57,60,65])
    for i in range(7): clique(9.6+i*.32,150,.12,.06,.85-.05*i)
    canto(.8,1.4,[67,63,65,62,63,60]); canto(13.27,.267,[60,64,67,69,72,74,76,79],.13,1.6); canto(15.7,.5,[76,79,84,81],.15); fim([48,55,60,64])
if q=='pausa': # correria; a roda freia; água calma em fá maior
    cama([38,45,50,53],[34,46,50,53],[41,53,57,60],[46,53,58,62])
    t=.1; p=.17
    while t<12:
        clique(t,190,.11,.045,.5); t+=p
        if t>10.5: p*=1.22
    canto(.5,.66,[74,72,74,70,72,69,70,67,69,65,67,64,65,62],.09,1.1); canto(13,.72,[65,69,72,77,76,72,74],.16,3); fim([53,60,65,69])
if q=='prova': # quatro lâmpadas acendem, uma nota por vez
    cama([45,52,57,60],[43,50,55,59],[48,55,60,64],[41,57,60,65])
    canto(.6,1.3,[64,68,65,64,62,65,59,60])
    for i,n in enumerate([72,76,79,84]): nota(12.5+i*.667,n,.2,2.6); clique(12.5+i*.667,2400+i*200,.08,.08,.3+.13*i)
    canto(15.4,.45,[84,83,79,76,79,84],.15); fim([48,55,60,64])
if q=='saudade': # piano só, lento; brilhos dos vaga-lumes; si bemol maior
    cama([43,50,55,58],[39,51,55,58],[46,53,58,62],[39,55,58,63])
    canto(.8,1.75,[70,69,65,67,62,63],.14,3.4); canto(12.2,.95,[65,70,74,72,70,75],.16,3.4)
    for i in range(18): clique(5.4+i*.68,2500+(i%5)*240,.035,.09,.2+.6*((i*7)%10)/10)
    fim([46,53,58,62])
if q=='chuva': # chuva; passos; o guarda-chuva cobre os dois e o som abre
    cama([41,48,53,56],[37,49,53,56],[41,53,57,60],[46,53,58,62])
    import random; random.seed(4)
    for i in range(230): clique(random.uniform(0,14.5),random.uniform(1700,3600),.028,.02,random.random())
    for i in range(6): clique(10.8+i*.26,150,.12,.06,.4)
    canto(.8,1.5,[72,68,70,65,68,64]); canto(12.4,.5,[65,69,72,77,76,79,77,74,72,77],.16); fim([53,60,65,69])
if q=='emprego': # passos lentos; cada poste acende com um sininho; lá maior
    cama([45,52,57,60],[41,53,57,60],[45,57,61,64],[50,57,62,66])
    for i in range(27): clique(.3+i*.55,130,.11,.06,.42)
    for s,n in[(3.4,76),(7.4,79),(10.2,81),(13,85),(15,88)]: nota(s,n,.12,2.6)
    canto(.9,1.45,[64,60,62,59,60,57,59]); canto(12.4,.56,[69,73,76,81,80,76,78,81,85],.16); fim([57,64,69,73])
if q=='verdade': # suspense de criança; passos da mãe; silêncio; abraço em dó maior
    cama([48,51,55,60],[44,51,56,60],[48,55,60,64],[41,57,60,65],14)
    for i in range(20): clique(.2+i*.3,[370,330][i%2],.09,.07,.4)
    for i in range(8): clique(6.6+i*.3,145,.14,.07,.9-.05*i)
    canto(.8,1.3,[63,62,63,60,59,63,62],.12,1.6); canto(11.6,.8,[60,62,63],.12); canto(14.6,.42,[64,67,72,76,74,72,79,77],.17); fim([48,55,60,64])
if q=='louca': # pratos empilhando; passos; pratos saem no ritmo, em sol maior
    cama([43,50,55,58],[39,51,55,58],[43,55,59,62],[48,55,60,64])
    for i in range(6): clique(1.15+i*1.667,1250+i*90,.22,.09,.75)
    for i in range(6): clique(11.7+i*.28,150,.12,.06,.2+.07*i)
    canto(.7,1.4,[70,67,69,65,67,62,65]); canto(13.7,.36,[71,74,79,78,74,76,79,83,81,79,86,83],.15,1.8)
    for i in range(10): clique(13.9+i*.42,1500+i*60,.09,.06,.7)
    fim([55,62,67,71])
salva('palavra-'+q)
