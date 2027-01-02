// Carrossel de livros: cada lombada é uma coluna. Uso: node livros/gerar.cjs
const fs = require("fs"), path = require("path");
const W = 1080, H = 1350, PISO = 1262;
const rect = (x, y, w, h, f) => `<rect x="${x.toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="${h}" fill="${f}"/>`;
const campos = [
  { campo: "#4b1740", tinta: "#ffd9e4", apagada: ["#7c3a68", "#6b2c59", "#5a2049"], faixa: "#4b1740", piso: "#ffd9e4" },
  { campo: "#a8d0ee", tinta: "#0e2a5e", apagada: ["#93c0e6", "#76a9da", "#4f86c0"], faixa: "#a8d0ee", piso: "#0e2a5e" },
  { campo: "#f5b324", tinta: "#47120a", apagada: ["#eda022", "#e08c1c", "#c46f12"], faixa: "#f5b324", piso: "#47120a" },
];
// largura, altura e cor acesa de cada lombada, na ordem dos livros
const lombadas = [
  [148, 440, ["#ff8a5c", "#f2542d", "#b8330f"]], [132, 380, ["#ffe9ee", "#f7c9d6", "#d893ae"]], [148, 470, ["#a8d0ee", "#6fa9e0", "#3a78c2"]],
  [176, 500, ["#c06a9f", "#9a3f7c", "#6a2454"]], [132, 410, ["#ffffff", "#e6eef7", "#b4c8de"]], [144, 450, ["#ffd064", "#ffb52e", "#cf7f12"]],
];
const livros = [
  ["Para entender o estoicismo", "Matthew J. Van Natta", "Editora Cultrix", "Para quem nunca leu nada sobre o assunto. Apresenta as ideias e mostra como usar no dia a dia."],
  ["Um café<br>com Sêneca", "David Fideler", "Editora Sextante", "As cartas de Sêneca explicadas por tema: preocupação, raiva, tempo e amizade."],
  ["365 reflexões estoicas", "Coletânea", "Leitura diária", "Um pensamento para cada dia do ano. Bom para quem só tem cinco minutos de manhã."],
  ["Biblioteca<br>estoica", "Grandes mestres", "Camelot Editora", "Quatro livros em um, com as Meditações e Sobre a brevidade da vida. Para ler direto na fonte."],
  ["Tudo é óbvio", "Duncan J. Watts", "Como o senso comum nos engana", "Não é estoico, mas combina com Epicteto: desconfie da primeira explicação que vem à cabeça."],
  ["Eu <s>não</s> estou<br>no controle", "Pedro H. Gabriel", "Um guia para sair do automático", "Também não é estoico. Entra na lista pela pergunta: quem está escolhendo por você?"],
];
function estante(c, ativo) { // ativo = -1 acende todas
  let x = 88 + (904 - lombadas.reduce((s, l) => s + l[0], 0) - 5 * 4) / 2, s = "";
  lombadas.forEach(([w, h, cor], i) => {
    const on = ativo < 0 || ativo === i, t = on ? cor : c.apagada, y = PISO - h - (ativo === i ? 46 : 0), n = 4, f = w / n;
    for (let k = 0; k < n; k++) s += rect(x + k * f, y, f + 0.5, h, t[0]) + rect(x + (k + 0.46) * f, y, f * 0.54 + 0.5, h, t[1]) + rect(x + (k + 0.8) * f, y, f * 0.2 + 0.5, h, t[2]);
    s += rect(x, y + 36, w, 10, c.faixa) + rect(x, y + h - 46, w, 10, c.faixa); // nervuras da lombada
    x += w + 4;
  });
  return s + rect(0, PISO, W, H - PISO, c.piso);
}
const marca = `<svg class="marca" viewBox="0 0 64 64" role="img" aria-label="Pórtico"><path fill="currentColor" d="M0 0h64v12H0zM4 18h11v46H4zM26.500 18h11v46h-11zM49 18h11v46H49z"/></svg>`;
const slide = (c, i, corpo, ativo) => `<article class="post" id="p${i}" style="--campo:${c.campo};--tinta:${c.tinta}"><svg class="arte" viewBox="0 0 ${W} ${H}" aria-hidden="true">${estante(c, ativo)}</svg><div class="texto">${corpo}</div></article>`;
const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Pórtico: seis livros</title><meta name="viewport" content="width=1080"><style>
@font-face{font-family:"Ysabeau";src:url("../fonts/ysabeau-latin-wght-normal.woff2") format("woff2");font-weight:1 1000}
*{box-sizing:border-box;margin:0}body{font-family:"Ysabeau",sans-serif;width:1080px;font-variant-numeric:lining-nums}
.post{position:relative;width:1080px;height:1350px;overflow:hidden;padding:88px;background:var(--campo);color:var(--tinta)}
.arte{position:absolute;inset:0;width:100%;height:100%}.texto{position:relative}
h2{font-size:108px;font-weight:780;line-height:1.04;letter-spacing:-.02em;text-wrap:balance}
#p1 h2{font-size:124px}
h2 s{text-decoration-thickness:10px}
.sobre{font-size:46px;font-weight:560;line-height:1.24;margin-top:32px;text-wrap:balance}
.fonte{display:flex;align-items:center;gap:24px;margin-top:40px;font-size:38px;line-height:1.15;font-weight:560}.fonte b{display:block;font-size:46px;font-weight:780}.marca{width:64px;height:64px;flex:none}
</style></head><body>
${slide(campos[0], 1, `<h2>Seis livros para pensar como um estoico</h2><div class="fonte">${marca}<p><b>Pórtico</b>Arraste para ver a estante</p></div>`, -1)}
${livros.map(([t, a, e, s], i) => slide(campos[(i + 1) % 3], i + 2, `<h2>${t}</h2><p class="sobre">${s}</p><div class="fonte">${marca}<p><b>${a}</b>${e}</p></div>`, i)).join("\n")}
</body></html>`;
fs.writeFileSync(path.join(__dirname, "index.html"), html);
(async () => {
  const b = await require("playwright").chromium.launch(), p = await b.newPage({ viewport: { width: W, height: H } });
  await p.goto("file://" + path.join(__dirname, "index.html")); await p.evaluate(() => document.fonts.ready);
  for (let i = 1; i <= 7; i++) {
    await p.locator("#p" + i).screenshot({ path: path.join(__dirname, `livros-${i}.png`) });
    console.log(i, "fim do texto", await p.evaluate((i) => Math.round(document.querySelector(`#p${i} .texto`).getBoundingClientRect().height + 88), i));
  }
  await b.close();
})();
