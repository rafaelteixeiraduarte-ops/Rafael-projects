# Lê os módulos em HTML e gera app/dados.js. Uso: python3 concursos/app/ferramentas/extrair.py
import re,json,os,sys
A=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));R=os.path.dirname(A)+'/'
def secs(p):
    s=open(R+p+'/modulo.html').read()
    return re.findall(r'<section class="([^"]*)"[^>]*>(.*?)</section>',s,re.S)
def limpa(h):
    h=re.sub(r'<div class="pe">.*?</div>','',h,flags=re.S)
    def st(m):
        keep=[x for x in m[1].split(';') if re.match(r'\s*(display|justify-content)',x)]
        return ' style="'+';'.join(keep)+'"' if keep else ''
    partes=re.split(r'(<svg.*?</svg>)',h,flags=re.S)
    return ''.join(p if p.startswith('<svg') else re.sub(r' style="([^"]*)"',st,p) for p in partes).strip()
txt=lambda h:re.sub(r'\s+',' ',re.sub('<[^>]+>','',h.replace('<br>',' '))).strip()
Q=[]
def questoes(ss,pref,materia,textos):
    """textos: funcao(numero, ultimo texto visto) -> texto de apoio ou None"""
    corpo='\n'.join(b for c,b in ss); out=[]; apoio=''
    for m in re.finditer(r'<div class="(?:aviso|texto)"[^>]*>(.*?)</div>|<h3[^>]*>(.*?)</h3>|<div class="q">(.*?)</div>',corpo,re.S):
        if m[1] is not None:
            if '<table' not in m[1]: apoio=limpa(re.sub(r'<h3.*?</h3>','',m[1],flags=re.S))
        elif m[3] is not None:
            n,e=re.match(r'(\d+)\.\s*(.*)',re.search(r'<p class="n">(.*?)</p>',m[3],re.S)[1],re.S).groups();n=int(n)
            op=[x.strip() for x in re.findall(r'<li>(.*?)</li>',m[3],re.S)]
            q={'id':f'{pref}{n}','n':n,'m':materia(n),'e':e.strip()}
            if op: assert len(op) in(4,5),(pref,n); q['o']=op
            else: assert 'class="ce"' in m[3],(pref,n)
            if textos(n): assert apoio,(pref,n); q['t']=apoio
            out.append(q)
    g={int(a):(b,c.strip()) for a,b,c in re.findall(r'<div class="(?:bl )?g"><strong>(\d+)\. (.*?)</strong><p>(.*?)</p></div>',corpo,re.S)}
    assert sorted(g)==[q['n'] for q in out],(pref,len(g),len(out))
    for q in out:
        k,c=g[q['n']]; q['r']='ABCDE'.index(k) if 'o' in q else ['Certo','Errado'].index(k); q['c']=c; del q['n']
    Q.extend(out); return out
# ordem do plano de 8 semanas
MOD=[('crase','portugues/01-crase','por','Crase'),('concordancia','portugues/02-concordancia','por','Concordância'),('pontuacao','portugues/04-pontuacao','por','Pontuação'),('regencia','portugues/05-regencia','por','Regência'),('pronomes','portugues/06-pronomes','por','Pronomes'),('interpretacao','portugues/03-interpretacao','por','Interpretação de texto'),('ortografia','portugues/07-ortografia','por','Ortografia'),
('leis-resende','resende/leis-de-resende','res','Leis de Resende'),('matematica','matematica/01-matematica','mat','Matemática e lógica'),('protecao','guarda/03-leis-de-protecao','esp','Leis de proteção'),('seguranca','guarda/04-leis-de-seguranca','esp','Leis de segurança'),('cidade','resende/cidade-de-resende','cid','Conheça Resende'),('informatica','informatica/01-informatica','inf','Informática'),('penal','direito/02-direito-penal','pen','Direito Penal'),('constituicao','direito/01-constituicao','con','Constituição'),('guarda','guarda/01-leis-da-guarda','gua','Leis da Guarda'),('administrativo','direito/03-direito-administrativo','adm','Direito Administrativo')]
MAT={'por':'Português','mat':'Matemática e lógica','inf':'Informática','con':'Constituição','gua':'Leis da Guarda','res':'Leis de Resende','cid':'Conheça Resende','esp':'Leis especiais','pen':'Direito Penal','adm':'Direito Administrativo'}
mods=[]
for id,p,mt,nome in MOD:
    ss=secs(p); pg=[]
    for c,b in ss:
        if 'capa' in c or 'class="q"' in b or 'class="g"' in b: continue
        t=re.search(r'<h2>(.*?)</h2>(.*)',b,re.S); pg.append([txt(t[1]),limpa(t[2])])
    qs=questoes(ss,id+'-',lambda n,mt=mt:mt,(lambda n:n<=8) if id=='interpretacao' else lambda n:False)
    mods.append({'id':id,'m':mt,'nome':nome,'pg':pg}); print(id,len(pg),len(qs))
sim=questoes(secs('guarda/02-simulado'),'sim-',lambda n:'por' if n<11 else 'mat' if n<21 else 'cid' if n in(29,30) else 'res' if n<31 else 'gua' if n in(31,32,33,34,35,36,40) else 'con',lambda n:n<=3)
# caderno: materia pelo titulo da pagina
ss=secs('guarda/05-caderno-de-questoes');NM={'Língua Portuguesa':'por','Matemática e raciocínio lógico':'mat','Informática':'inf','Constituição':'con','Leis especiais':'esp','Direito Penal':'pen','Direito Administrativo':'adm','Leis da Guarda Municipal':'gua','Leis de Resende':'res','Conheça Resende':'cid'}
de={};ap=set()
for c,b in ss:
    t=re.search(r'<h2>(.*?)</h2>',b)
    if t and 'class="q"' in b:
        for n in re.findall(r'<p class="n">(\d+)\.',b): de[int(n)]=NM[txt(t[1]).split(', continu')[0]]
    for a,z in re.findall(r'para as questões (\d+) a (\d+)',b): ap|=set(range(int(a),int(z)+1))
cad=questoes(ss,'cad-',lambda n:de[n],lambda n:n in ap)
# cartoes
f=[];v={}
for c,b in secs('extras/flashcards'):
    for cl,p,m,n in re.findall(r'<div class="k( v)?"[^>]*>.*?<p>(.*?)</p><small><span>(.*?)</span><span>(\d+)</span></small>',b,re.S):
        if cl: v[int(n)]=p
        else: f.append([int(n),m,p])
cards=[{'id':n,'m':m,'f':p,'v':v[n]} for n,m,p in sorted(f)]
# mapas e figuras
figs={};
def fg(svg):
    k=re.sub(r'g\d+_','',svg)
    return figs.setdefault(k,len(figs))
MM={'Crase':'crase','Concordância':'concordancia','Pontuação':'pontuacao','Regência':'regencia','Pronomes':'pronomes','Ortografia':'ortografia','Informática':'informatica','Guarda':'guarda'}
mapas=[]
for c,b in secs('extras/mapas-mentais'):
    if 'capa' in c: continue
    mi=re.search(r'<div class="miolo">(<svg.*?</svg>)<h2>(.*?)</h2>',b,re.S); rs=[]
    for r in re.split(r'<div class="ramo',b)[1:]:
        cor=re.search(r'--cor:(#\w+)',r)[1]; se=re.search(r'<div class="selo">(<svg.*?</svg>)',r,re.S)[1]
        rs.append([txt(re.search('<h3>(.*?)</h3>',r)[1]),cor,fg(se),[[fg(x),y] for x,y in re.findall(r'<li>(<svg.*?</svg>)<span>(.*?)</span></li>',r,re.S)]])
    assert len(rs)==6; mapas.append({'t':txt(mi[2]),'f':fg(mi[1]),'r':rs})
print([m['t'] for m in mapas],len(figs))
assert (len(Q),len(sim),len(cad),len(cards),len(mapas))==(432,40,200,96,19),(len(Q),len(cards))
assert len({q['id'] for q in Q})==432
json.dump(list(figs),open(sys.argv[1] if len(sys.argv)>1 else '/tmp/figs.json','w'))
L=lambda xs:'[\n'+',\n'.join(json.dumps(x,ensure_ascii=False) for x in xs)+'\n]'
open(A+'/dados.js','w').write('// Gerado por ferramentas/extrair.py. Não edite à mão.\nwindow.D={materias:'+json.dumps(MAT,ensure_ascii=False)+',\nmodulos:'+L(mods)+',\nquestoes:'+L(Q)+',\ncartoes:'+L(cards)+',\nmapas:'+L(mapas)+'};\n')
import collections;print(collections.Counter(q['m'] for q in Q),collections.Counter(q['m'] for q in cad),collections.Counter(c['m'] for c in cards)); print(sum('t' in q for q in Q),sorted(ap))
