import re, subprocess, sys, os
from pypdf import PdfReader
d = os.path.dirname(os.path.abspath(__file__))
os.chdir(d)
corpo = "".join(open(f"parte{i}.html", encoding="utf-8").read() for i in range(1, 5))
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
