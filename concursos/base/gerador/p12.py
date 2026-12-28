# Caderno de questões (produto separado). Texto em questoes.txt: enunciado|certa|errada|errada|errada|comentário
from kit import *
import re,random,os,subprocess
AQ=os.path.dirname(os.path.abspath(__file__))
random.seed(153)
num=lambda x:(lambda m:float(m[0].replace('.','').replace(',','.')) if m else None)(re.match(r'(?:R\$ )?(\d[\d.]*(?:,\d+)?)(?![\d/])',x) and re.search(r'\d[\d.]*(?:,\d+)?',x))
S=[];cont={k:0 for k in 'ABCD'};ult=[];texto=''
for l in open(AQ+'/questoes.txt'):
    l=l.rstrip('\n')
    if l.startswith('# '): S.append((l[2:],[]));continue
    if l.startswith('@@ '): t,c_=l[3:].split('|');texto=f'<div class="texto"><h3>{t}</h3><p>{c_}</p></div>';continue
    if l=='@' or not l: continue
    e,certa,*r=l.split('|');com=r.pop();o=[certa]+r;v=[num(x.rstrip('.')) for x in o]
    if all(x is not None for x in v) and len(set(v))==4: o.sort(key=lambda x:num(x.rstrip('.')))
    else:
        c2=[k for k in 'ABCD' if ult[-2:]!=[k,k]];m=min(cont[k] for k in c2);k=random.choice([k for k in c2 if cont[k]<=m+1]);o=r[:];o.insert('ABCD'.index(k),certa)
    k='ABCD'[o.index(certa)];cont[k]+=1;ult.append(k);S[-1][1].append((e,o,com,k,texto));texto=''
N=sum(len(q) for _,q in S);assert N==200;print(cont)
n=0;faixa=[]
for t,q in S: faixa.append((t,n+1,n+len(q)));n+=len(q)
pe='<div class="pe"><span>Caderno de questões</span><span></span></div>'
pgs=['<section class="pg capa"><p class="rot">Guarda Municipal de Resende</p><div class="letra" style="font-size:260pt;height:112mm">200</div><h1 style="font-size:54pt">Caderno de<br>questões</h1><p class="sub">200 questões inéditas, com gabarito comentado. Versão antes do edital.</p></section>',
'<section class="pg cu"><h2>Como usar</h2><p>Todas as questões são nossas. Nenhuma foi copiada de prova.</p>'
+tab([['1','Faça 10 por dia. Em 20 dias, você termina.'],['2','Marque a resposta antes de ver o gabarito.'],['3','Leia o comentário até das que acertou. Pode ter sido sorte.'],['4','Refaça as erradas depois de 1 dia, 7 dias e 30 dias.']])
+'<h3>Seu placar</h3>'+tab([[t,f'{a} a {b}',str(b-a+1),''] for t,a,b in faixa]+[['<b>Total</b>','','<b>200</b>','']],['Matéria','Questões','Quantas','Acertos'],44)
+'<p style="margin-top:4mm">A divisão segue, de perto, o peso das matérias em 400 questões de 7 provas de Guarda, de 2025 e 2026.</p>'
+av('O edital da Guarda Municipal de Resende não tinha saído em 28 de dezembro de 2026. Quando sair, compare as matérias e siga o que ele pedir.')+pe+'</section>']
n=0;fl=[]
for (t,q),(_,a,b) in zip(S,faixa):
    x=f'<section class="fluxo"><h2>{t}</h2>'
    for e,o,com,k,tx in q:
        n+=1;x+=f'<div class="bl">{tx}<div class="q"><p class="n">{n}. {e}</p><ol>'+''.join(f'<li>{i}</li>' for i in o)+'</ol></div></div>'
    fl.append(x+'</section>')
grade='<section class="pg"><h2>Gabarito rápido</h2><table class="gr">'+''.join('<tr>'+''.join(f'<td>{c_*25+r+1}. <b>{ult[c_*25+r]}</b></td>' for c_ in range(8))+'</tr>' for r in range(25))+'</table>'+pe+'</section>'
n=0
for t,q in S:
    x=f'<section class="fluxo"><h2>Comentários: {t}</h2>'
    for e,o,com,k,tx in q: n+=1;x+=f'<div class="bl g"><strong>{n}. {k}</strong><p>{com}</p></div>'
    fl.append(x+'</section>')
css='<style>.justa .q{margin-bottom:3mm;line-height:1.36}.justa .g{padding:2.2mm 0}.q{font-size:12.6pt;line-height:1.42;margin-bottom:4.4mm}.q .n b{color:var(--caneta)}.cu td{padding:1.7mm 3mm 1.7mm 0}.gr{font-size:12.3pt}.gr td{padding:1.65mm 0;width:12.5%}.texto{background:var(--leve);padding:5mm 6mm;margin-bottom:6mm}.texto h3{margin-top:0}</style>'
d=R+'guarda/05-caderno-de-questoes';os.makedirs(d,exist_ok=True)
i=len(S)
open(d+'/modulo.html','w').write(f'<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Caderno de questões: Guarda Municipal de Resende</title><link rel="stylesheet" href="../../base/estilo.css">{css}</head><body>\n'+'\n'.join(pgs+fl[:i]+[grade]+fl[i:])+'\n</body></html>\n')
subprocess.run(['node',R+'base/paginar.cjs',d],check=True,cwd=R+'..')
