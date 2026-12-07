import re, subprocess, sys, os
from pypdf import PdfReader
d = os.path.dirname(os.path.abspath(__file__))
os.chdir(d)
corpo = "".join(open(f"parte{i}.html", encoding="utf-8").read() for i in range(1, 5))
from html import escape as e
from telas import TELAS, PROXIMO
n_fig = 0
for mod, lista in TELAS.items():
    figs = []
    for arq, tit, cam, txt in lista:
        n_fig += 1
        figs.append(f'<figure class="figura"><img src="telas/{arq}.jpg" alt="{e(tit)}"><figcaption>'
                    f'<span class="ft"><span class="fn">Fig. {n_fig}</span>{e(tit)}</span>'
                    f'<span class="fc">{e(cam)}</span>{e(txt)}</figcaption></figure>')
    sec = (f'<section><h2 class="nova"><span class="k">{mod} · TELAS</span>As telas no nosso IFS</h2>'
           '<p class="intro-telas">Prints reais do treinamento interno, com as marcações em vermelho. '
           'Use junto com os passos deste módulo.</p>' + "".join(figs) + '</section>\n')
    marca = f"<!-- MÓDULO {PROXIMO[mod]} -->"
    assert corpo.count(marca) == 1, marca
    corpo = corpo.replace(marca, sec + marca)
def doc(c):
    return ('<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8">'
            '<title>Programação Mestre e MRP no IFS Cloud · Tachi-S</title>'
            '<link rel="stylesheet" href="estilo.css"></head><body>' + c + '</body></html>')
saida = sys.argv[1]
def render(c):
    open("manual.html", "w", encoding="utf-8").write(doc(c))
    subprocess.run(["node", "render.js", "manual.html", saida], check=True)
render(corpo)
paginas = [p.extract_text() or "" for p in PdfReader(saida).pages]
def achar(rotulo):
    for i, t in enumerate(paginas):
        if rotulo in t: return i + 1
    return None
def troca(m):
    n = m.group(1)
    rot = "ANEXOS ·" if n == "16" else f"MÓDULO {n} ·"
    pg = achar(rot)
    return f'data-alvo="MODULO-{n}">{pg if pg else "–"}<'
corpo2 = re.sub(r'data-alvo="MODULO-(\d+)">–<', troca, corpo)
render(corpo2)
print("paginas:", len(PdfReader(saida).pages))
print(re.findall(r'data-alvo="MODULO-(\d+)">([^<]*)<', corpo2))
