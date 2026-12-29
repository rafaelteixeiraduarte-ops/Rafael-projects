# Post de dados: foto no topo, número grande e barras. Fonte: base/contagem-provas.md
import os
from fig import fig
import posts as P
R=P.R; FOTO='fotos/prova.jpg'; assert os.path.exists(R+FOTO),'baixe a foto (ver LICENCAS.md)'
CSS=P.CSS+'''
.foto{position:absolute;left:0;right:0;top:0;height:560px;overflow:hidden;background:#18233f}.foto img{width:100%;height:100%;object-fit:cover;object-position:50% 45%;display:block;opacity:.42}
.painel{position:absolute;left:0;right:0;top:560px;bottom:0;background:#fff}.painel~.bs,.painel~.tot,.painel~.pe{color:#18233f}.painel~.pe .ac::before{background:#c8321f}.z .bs{gap:30px}.z .bs i{height:62px}.z .bs div{font-size:46px}
.cb{position:relative;color:#fff;height:356px}.cb .lg{display:block;margin-bottom:26px}.cb .ac::before{background:#ff6a4d}.cb h2{font-size:92px;max-width:904px}.cb em{color:#ffd45c}
.bs{position:relative;display:grid;gap:18px;margin-top:56px}.bs div{display:grid;grid-template-columns:350px 1fr 70px;gap:20px;align-items:center;font-size:41px;line-height:1.1;font-weight:700}
.bs i{display:block;height:44px;border-radius:8px;background:#18233f}.bs div:first-child i{background:#c8321f}.bs b{font-weight:900;text-align:right}
.tot{position:relative;margin-top:34px;background:#ffd45c;border-radius:20px;padding:20px 30px;font-size:40px;line-height:1.2;font-weight:700}
.fon{font-size:38px;margin-top:40px}.pal{align-self:flex-start;background:#fff;color:#c8321f;font-size:150px;line-height:1;font-weight:900;padding:22px 42px 30px;border-radius:32px;margin-top:30px}'''
def barras(x,cor=''):
    m=x[0][1]; return '<div class="bs">'+''.join(f'<div><span>{n}</span><i style="width:{v/m*100:.1f}%"></i><b>{v}</b></div>' for n,v in x)+'</div>'
A=[('Português',71),('Leis especiais',59),('Constituição',48),('Matemática',42),('Informática',40),('Leis da cidade',28)]
B=[('Maria da Penha',10),('ECA',7),('SUSP',7),('Meio ambiente',7),('Trânsito',6),('Racismo',4)]
assert sum(v for _,v in A)==288
S=[]
def s(n,cor,corpo,pe): S.append(f'<section class="s {cor}" data-a="14-o-que-mais-cai-{n}">{corpo}<div class="pe">{P.LG}<span>{pe}</span></div></section>')
s(1,'n',f'<div class="foto"><img src="{FOTO}" alt="Pessoa fazendo prova"></div><div class="cb"><h2>O que <em>mais caiu</em> em 7 provas de Guarda</h2><p style="margin-top:22px;font-size:40px">400 questões de outras cidades, 2025 e 2026</p></div><div class="painel"></div>'+barras(A)+'<p class="tot">6 matérias somam 288 das 400 questões</p>','Arraste')
s(2,'z','<h2>Leis especiais: comece pela Maria da Penha</h2>'+barras(B)+'<p class="fon">São 59 questões de leis especiais. Estas 6 leis e temas somam 41.</p>','2 de 3')
s(3,'r','<h2>Português foi a matéria que mais caiu. Comente</h2><div class="pal">GUARDA</div><p>e receba um módulo grátis de Português.</p>'+fig('wrapped-gift','big'),'Envie para quem vai prestar')
open(R+'dados.html','w').write(f'<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Posts de dados da Véspera</title><style>{CSS}</style></head><body>'+'\n'.join(S)+'</body></html>')
