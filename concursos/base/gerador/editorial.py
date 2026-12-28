# Carrosséis editoriais (notícia com foto). Foto opcional em divulgacao/fotos/.
import os,re
from fig import fig
import posts as P
R=P.R; FOTO='fotos/salario.jpg'; CRED='Foto: Adobe Stock'
tem=os.path.exists(R+FOTO)
CSS=P.CSS+'''
.b{background:#fff}.foto{position:absolute;left:0;right:0;bottom:0;height:720px;overflow:hidden}.foto img{width:100%;height:100%;object-fit:cover;display:block}
.cred{position:absolute;right:88px;bottom:160px;background:#18233f;color:#fff;font-size:26px;font-weight:600;padding:8px 18px;border-radius:12px}
.topo{display:flex;justify-content:space-between;align-items:center;font-size:34px;font-weight:600;margin-bottom:34px}
.val{font-size:178px;line-height:1;font-weight:900;letter-spacing:-.04em;white-space:nowrap;margin-top:44px;color:#c8321f}
.tb{margin-top:44px;border-top:5px solid #18233f}.tb div{display:grid;grid-template-columns:310px 1fr;gap:28px;padding:26px 0;border-bottom:2px solid #c9cfdb;font-size:44px;line-height:1.22;font-weight:600}.tb span:first-child{font-weight:800}
.ck{list-style:none;padding:0;margin-top:40px;display:grid;gap:24px}.ck li{font-size:46px;line-height:1.2;font-weight:600;padding-left:62px;position:relative}.ck li::before{content:"";position:absolute;left:4px;top:.12em;width:20px;height:34px;border:solid #1f7a45;border-width:0 9px 9px 0;rotate:42deg}
.nota{font-size:36px;font-weight:500}.pal{align-self:flex-start;background:#fff;color:#c8321f;font-size:150px;line-height:1;font-weight:900;padding:22px 42px 30px;border-radius:32px;margin-top:30px}'''
S=[]
def s(n,cor,corpo,pe,extra=''): S.append(f'<section class="s {cor}" data-a="12-quanto-ganha-{n}">{extra}{corpo}<div class="pe">{P.LG}<span>{pe}</span></div></section>')
cab=f'<div class="topo">{P.LG}</div><h2 style="max-width:904px;font-size:92px">Quanto ganha um Guarda Municipal em Resende?</h2>'
if tem: S.append(f'<section class="s a" data-a="12-quanto-ganha-1">{cab}<div class="foto"><img src="{FOTO}" alt="Mão com notas de real"><span class="cred">{CRED}</span><span class="cred" style="right:auto;left:88px;background:#ffd45c;color:#18233f">Arraste</span></div></section>')
else: s(1,'a','<h2 style="max-width:904px;font-size:100px">Quanto ganha um Guarda Municipal em Resende?</h2>'+fig('police-car','big'),'Arraste')
s(2,'b','<h2>Salário inicial previsto</h2><p class="val">R$&nbsp;2.459,60</p><p>por mês, para 40 horas semanais.</p><div class="tb"><div><span>Vagas</span><span>30 previstas</span></div><div><span>Escolaridade</span><span>Nível médio completo</span></div></div>','2 de 5')
s(3,'z','<h2>O que a lei pede</h2><ul class="ck"><li>Ser brasileiro e ter 18 anos ou mais</li><li>Nível médio completo</li><li>Direitos políticos em dia</li><li>Quitação eleitoral e militar</li><li>Aptidão física, mental e psicológica</li><li>Idoneidade moral</li></ul><p class="nota">Lei nº&nbsp;13.022/2014, art.&nbsp;10. O edital pode pedir mais.</p>','3 de 5')
s(4,'b','<h2>Em que pé está</h2><div class="tb"><div><span>Banca</span><span>IGECS, contratada em setembro de 2026</span></div><div><span>Edital</span><span>Ainda não saiu</span></div><div><span>Inscrição</span><span>Ainda sem data</span></div><div><span>Prova</span><span>Ainda sem data</span></div></div><p class="nota">Situação em 28/12/2026. Vagas e salário são previsão: o que vale é o edital.</p>','4 de 5')
s(5,'r','<h2>Quer começar antes do edital? Comente</h2><div class="pal">RESENDE</div><p>e receba um módulo grátis.</p>'+fig('wrapped-gift','big'),'Envie para quem vai prestar')
open(R+'editorial.html','w').write(f'<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Editoriais da Véspera</title><style>{CSS}</style></head><body>'+'\n'.join(S)+'</body></html>')
print('com foto' if tem else 'sem foto')
