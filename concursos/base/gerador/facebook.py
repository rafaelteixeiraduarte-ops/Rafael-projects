# Artes do Facebook e do app. Uso: python3 concursos/base/gerador/facebook.py && node concursos/base/posts.cjs facebook.html
import os,re
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../divulgacao/')
css=re.search(r'<style>(.*?)</style>',open(D+'dados.html').read(),re.S)[1]+'''
.cel{position:absolute;width:500px;height:900px;border-radius:52px;overflow:hidden;border:14px solid #7f8fb5;background:#fff}.cel img{width:100%;display:block}
.dois{height:0;flex:1;display:grid;gap:20px;align-content:start;margin-top:36px;width:400px;font-size:42px;line-height:1.2;font-weight:650}.dois strong{display:block;font-size:76px;line-height:1;font-weight:900;color:#ffd45c}.n .painel~.pe{color:#fff}.n .painel~.pe .ac::before{background:#ff6a4d}'''
pe=lambda t:f'<div class="pe"><span class="lg">v<span class="ac">e</span>spera</span><span>{t}</span></div>'
op=''.join(f'<div><b>{a}</b><span>{t}</span></div>' for a,t in zip('ABCD',['Furto qualificado','Roubo','Estelionato','Apropriação indébita']))
P=[f'<section class="s a" data-a="15-furto-ou-roubo"><h1>Furto ou roubo?</h1><p style="font-size:44px;margin-top:26px">Um homem ameaça a vítima com uma faca e leva o celular dela. O crime é:</p><div class="op" style="gap:14px;margin-top:32px">{op}</div>{pe("Responda nos comentários")}</section>',
f'<section class="s n" data-a="16-app"><div class="cel painel" style="left:530px;right:auto;top:470px;bottom:auto"><img src="../../public/vespera/app/hoje.png" alt="Tela do aplicativo Véspera"></div><h2 style="max-width:904px;font-size:80px">Estude no celular para a Guarda Municipal de Resende</h2><div class="dois"><span><strong>432</strong>questões comentadas</span><span><strong>17</strong>aulas curtas</span><span><strong>96</strong>cartões de memória</span><span><strong>19</strong>mapas mentais</span></div><div class="pe" style="right:560px"><span class="lg">v<span class="ac">e</span>spera</span></div></section>']
open(D+'facebook.html','w').write(f'<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Artes do Facebook da Véspera</title><style>{css}</style></head><body>'+'\n'.join(P)+'</body></html>')
