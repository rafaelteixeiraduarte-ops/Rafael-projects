import os
from titulos import tit
R='/home/user/Rafael-projects/concursos/'
def tab(rows,head=None,w=None):
    o='<table>'
    if head: o+='<tr>'+''.join(f'<th{f" style=\"width:{w}%\"" if w and i==0 else ""}>{h}</th>' for i,h in enumerate(head))+'</tr>'
    for r in rows: o+='<tr>'+''.join(f'<td>{c}</td>' for c in r)+'</tr>'
    return o+'</table>'
def av(t,items=None):
    return '<div class="aviso">'+(f'<h3 style="margin-top:0">{t}</h3><ul>'+''.join(f'<li>{i}</li>' for i in items)+'</ul>' if items else f'<p>{t}</p>')+'</div>'
REV='<h3>Quando revisar</h3><p>Refaça as questões erradas depois de 1 dia, 7 dias e 30 dias.</p><table><tr><th>Data do estudo</th><th>1 dia</th><th>7 dias</th><th>30 dias</th></tr><tr><td style="height:11mm">&nbsp;</td><td></td><td></td><td></td></tr></table>'
def modulo(pasta,rot,nome,letra,sub,paginas,qs,cortes,extra='',seo='Português para concursos',letra_css='',antes={},gcortes=None):
    """qs: (enunciado, [opcoes, a certa com *] | True | False, comentario)"""
    pags=[f'<section class="pg capa"><p class="rot">{rot}</p><div class="letra"{letra_css}>{letra}</div><h1{extra}>{nome}</h1><p class="sub">{sub}</p></section>']
    corpo=[f'{tit(t)}\n{b}' for t,b in paginas]
    keys=[];blk=[]
    for i,(e,o,c) in enumerate(qs,1):
        if isinstance(o,bool):
            k='Certo' if o else 'Errado'; h=f'<div class="q"><p class="n">{i}. Julgue: {e}</p><p class="ce">( ) Certo &nbsp; ( ) Errado</p></div>'
        else:
            c1=[j for j,x in enumerate(o) if x[0]=='*']; assert len(c1)==1 and len(o)==4,(i,e)
            assert len(set(x.lstrip('*') for x in o))==4,(i,'repetida')
            k='ABCD'[c1[0]]; h=f'<div class="q"><p class="n">{i}. {e}</p><ol>'+''.join(f'<li>{x.lstrip("*")}</li>' for x in o)+'</ol></div>'
        keys.append(k);blk.append(antes.get(i,'')+h)
    a=0
    for n,z in enumerate(cortes):
        corpo.append((tit(f'{len(qs)} questões inéditas')+'\n' if n==0 else '')+'\n'.join(blk[a:z]));a=z
    assert a==len(qs)
    gc=gcortes or [len(qs)];a=0
    for n,z in enumerate(gc):
        corpo.append(tit('Gabarito comentado'+(', continuação' if n else ''))+'\n'+'\n'.join(f'<div class="g"><strong>{i+1}. {keys[i]}</strong><p>{qs[i][2]}</p></div>' for i in range(a,z)));a=z
    for n,b in enumerate(corpo,2): pags.append(f'<section class="pg">{b}\n<div class="pe"><span>{nome.replace("<br>"," ")}</span><span>{n}</span></div></section>')
    d=R+pasta; os.makedirs(d,exist_ok=True)
    open(d+'/modulo.html','w').write(f'<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>{nome.replace("<br>"," ")}: {seo}</title><link rel="stylesheet" href="../../base/estilo.css"></head><body>\n'+'\n\n'.join(pags)+'\n</body></html>\n')
    print(pasta,' '.join(keys))
def c(x): return f'<b class="c">{x}</b>'
