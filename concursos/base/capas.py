# Capas em formato de livro para a loja. Uso: python3 concursos/base/capas.py && node concursos/base/capas.cjs
import os
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../divulgacao/')
W,H,E=590,834,96
LG='v<span class="ac">e</span>spera'
CSS=f'''@font-face{{font-family:Gabarito;src:url(../base/fontes/gabarito.woff2);font-weight:400 900}}@font-face{{font-family:Literata;src:url(../base/fontes/literata.woff2);font-weight:200 900}}
*{{box-sizing:border-box;margin:0}}body{{font-family:Gabarito;color:#fff}}body.v .c{{background:none}}
.c{{width:1080px;height:1080px;position:relative;overflow:hidden;color:#18233f}}
.cena{{position:absolute;inset:0;perspective:2600px}}
.livro{{position:absolute;left:{(1080-W)//2}px;top:{(1080-H)//2-14}px;width:{W}px;height:{H}px;transform-style:preserve-3d;transform:rotateY(24deg)}}
.livro.k{{left:122px}}.f,.l,.fl{{position:absolute;top:0;height:{H}px}}
.f{{left:0;width:{W}px;transform:translateZ({E//2}px);background:#18233f;color:#fff;padding:52px 46px 46px;border-radius:0 8px 8px 0;display:flex;flex-direction:column}}
.f::after{{content:"";position:absolute;left:0;top:0;bottom:0;width:26px;background:linear-gradient(90deg,#0004,#fff2 70%,#0000)}}
.l{{left:{-E//2}px;width:{E}px;transform:rotateY(-90deg);color:#fff;display:flex;align-items:center;justify-content:space-between;writing-mode:vertical-rl;padding:44px 0;font-size:36px;font-weight:700}}
.so{{position:absolute;left:0;top:0;width:{W}px;height:{H}px;transform:translateZ({-E//2}px) translate(10px,18px);background:#18233f;filter:blur(24px);opacity:.45}}
.rot{{font-size:37px;line-height:1.12;font-weight:700}}.n{{font:700 var(--t)/.9 Literata;letter-spacing:-.05em;margin:auto 0 0 -8px}}
h2{{font-size:78px;line-height:1;font-weight:800;letter-spacing:-.025em;margin-top:34px}}.d{{font-size:33px;line-height:1.28;font-weight:500;margin:22px 0 auto}}
.lg{{font:800 46px/1 Gabarito;letter-spacing:-.02em}}.ac{{position:relative;display:inline-block}}.ac::before{{content:"";position:absolute;left:.13em;top:.02em;width:.34em;height:.115em;background:#ff6a4d;transform:rotate(-38deg);border-radius:.03em}}
.mapa{{position:absolute;right:52px;top:270px;width:660px;transform:rotate(7deg);border-radius:10px;box-shadow:0 14px 30px rgba(0,0,0,.28);display:block}}
.pdf{{position:absolute;right:44px;bottom:44px;background:#18233f;color:#fff;font-size:34px;font-weight:700;padding:12px 26px;border-radius:14px}}'''
def capa(a,fundo,lomb,num,tam,tit,desc,extra='',cl=''):
    return f'''<section class="c" data-a="{a}" style="background:{fundo}">{extra}<div class="cena"><div class="livro {cl}"><div class="so"></div><div class="l" style="background:{lomb}"><span>{tit.replace("<br>"," ")}</span></div><div class="f"><p class="rot">Guarda Municipal<br>de Resende</p><div class="n" style="--t:{tam}px">{num}</div><h2>{tit}</h2><p class="d">{desc}</p><span class="lg">{LG}</span></div></div></div><span class="pdf">Material em PDF</span></section>'''
C=[capa('capa-kit','#ffd45c','#c8321f','17',285,'Kit de<br>estudo','17 módulos, 192 questões, 19&nbsp;mapas e 96 flashcards','<img class="mapa" src="capas/pagina-mapa.png" alt="Mapa mental do kit">','k'),
capa('capa-caderno','#d5e2f3','#2f5fa8','200',270,'Caderno de<br>questões','Questões inéditas com gabarito comentado'),
capa('capa-simulado','#cfe6da','#1f7a45','40',330,'Simulado','40 questões, 3 horas e gabarito comentado')]
open(R+'capas.html','w').write(f'<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Capas da Véspera</title><style>{CSS}</style></head><body>'+'\n'.join(C)+'</body></html>')
