# Junta uma página, as imagens e as fontes num arquivo só (pagina-completa.html).
# Uso: python3 scripts/pagina-arquivo-unico.py mestre-das-tvs
import base64, re, sys, pathlib
base = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "mestre-das-tvs")
html = (base / "index.html").read_text(encoding="utf-8")
TIPOS = {".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2"}
def dados(rel):
    c = base / rel
    return f"data:{TIPOS[c.suffix]};base64," + base64.b64encode(c.read_bytes()).decode()
html = re.sub(r'<link rel="preload"[^>]*>\n', "", html)          # preload não serve com fontes embutidas
html = re.sub(r'url\((fonts/[^)]+\.woff2)\)', lambda m: f'url({dados(m.group(1))})', html)
html = re.sub(r'(src|href)="(img/[^"]+\.(?:png|jpg))"', lambda m: f'{m.group(1)}="{dados(m.group(2))}"', html)
(base / "pagina-completa.html").write_text(html, encoding="utf-8")
print("ok:", round(len(html) / 1024), "KB")
