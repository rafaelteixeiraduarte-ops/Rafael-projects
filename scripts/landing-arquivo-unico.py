# Junta landing/index.html e as imagens num arquivo só (landing/pagina-completa.html).
# Uso: python3 scripts/landing-arquivo-unico.py
import base64, re, pathlib
base = pathlib.Path("landing")
html = (base / "index.html").read_text(encoding="utf-8")
def troca(m):
    caminho = base / m.group(1)
    dados = base64.b64encode(caminho.read_bytes()).decode()
    return f'"data:image/png;base64,{dados}"'
html = re.sub(r'"(img/[^"]+\.png)"', troca, html)
(base / "pagina-completa.html").write_text(html, encoding="utf-8")
print("ok:", round(len(html) / 1024), "KB")
