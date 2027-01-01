// Gera index.html (todos os posts) e os PNGs em prontos/. Uso: node gerar.cjs
const fs = require("fs"), path = require("path");
const W = 1080, H = 1350, F = 60; // F = largura de uma canelura
const r = (n) => Math.round(n * 10) / 10;

// Cada filósofo tem um campo, uma tinta e três tons de canelura (luz, meio, sombra) + destaque
const cor = {
  aurelio: { campo: "#4b1740", tinta: "#ffd9e4", luz: "#f59db9", meio: "#cf5f8d", sombra: "#8e2f66", viva: "#ffb52e" },
  seneca: { campo: "#a8d0ee", tinta: "#0e2a5e", luz: "#4f8fd6", meio: "#2460ad", sombra: "#123a7a", viva: "#f2542d" },
  epicteto: { campo: "#f5b324", tinta: "#47120a", luz: "#ee6a35", meio: "#cf3b1c", sombra: "#8f1f10", viva: "#fff0c4" },
};

const rect = (x, y, w, h, f) => `<rect x="${r(x)}" y="${r(y)}" width="${r(w)}" height="${r(h)}" fill="${f}"/>`;
const circ = (x, y, R, f) => `<circle cx="${r(x)}" cy="${r(y)}" r="${r(R)}" fill="${f}"/>`;
const poly = (p, f) => `<path d="M${p.map(([x, y]) => r(x) + " " + r(y)).join("L")}Z" fill="${f}"/>`;
// Canelura reta: luz à esquerda, meio-tom, sombra no sulco
const canelura = (x, y, h, c, w = F) =>
  rect(x, y, w + 0.5, h, c.luz) + rect(x + w * 0.46, y, w * 0.54 + 0.5, h, c.meio) + rect(x + w * 0.8, y, w * 0.2 + 0.5, h, c.sombra);
// Canelura que se deforma: X(u,y) leva a posição original para a nova
function fluida(u, X, y0, y1, c, w = F) {
  const faixa = (a, b, f) => {
    const e = [], d = [];
    for (let y = y0; y <= y1; y += 6) { e.push([X(u + a * w, y), y]); d.unshift([X(u + b * w, y), y]); }
    return poly(e.concat(d), f);
  };
  return faixa(0, 1.01, c.luz) + faixa(0.46, 1.01, c.meio) + faixa(0.8, 1.01, c.sombra);
}
const colunas = (fn) => Array.from({ length: W / F }, (_, i) => fn(i, i * F)).join("");

const arte = {
  // O muro vira escada
  escada: (c) => colunas((i, x) => { const d = Math.floor(i / 3); return canelura(x, 1236 - d * 104, H, c); }) + circ(3 * 3 * F + 90, 1236 - 3 * 104 - 62, 62, c.viva),
  // Tecido mergulhado na tinta: a cor sobe pela fibra
  tinta: (c) => {
    const pano = { luz: "#ffe3eb", meio: "#f3bfd0", sombra: "#d893ae" }, t = { luz: "#ffb52e", meio: "#f08a1d", sombra: "#b9540f" };
    const sobe = [150, 205, 120, 270, 330, 230, 390, 300, 425, 350, 250, 310, 190, 260, 140, 215, 110, 170];
    return colunas((i, x) => { const y = 620 - sobe[i] * 1.15; return canelura(x, 0, y + 1, pano) + canelura(x, y, 700 - y, t); });
  },
  // Muitas colunas só no traço, uma de pé
  uma: (c) => {
    const col = (x, cheia) => {
      const w = 120, y = 780, k = (a, b, ww, h) => cheia ? rect(a, b, ww, h, c.viva) : `<rect x="${a}" y="${b}" width="${ww}" height="${h}" fill="none" stroke="${c.meio}" stroke-width="4"/>`;
      let s = k(x - 30, y - 64, w + 60, 32) + k(x - 14, y - 32, w + 28, 32);
      const v = { luz: "#ffd27a", meio: "#ffb52e", sombra: "#d27a12" };
      for (let i = 0; i < 4; i++) s += cheia ? canelura(x + i * 30, y, H, v, 30) : `<path d="M${x + i * 30} ${y}V${H}" stroke="${c.meio}" stroke-width="4"/>`;
      return s + (cheia ? "" : `<path d="M${x + w} ${y}V${H}" stroke="${c.meio}" stroke-width="4"/>`);
    };
    return [-60, 156, 372, 588, 804, 1020].map((x, i) => col(x, i === 3)).join("");
  },
  // Pedrinha no chão, sombra enorme na parede
  sombra: (c) => {
    const topo = [0, 0, 0, 0, 1130, 1010, 1060, 860, 930, 720, 800, 640, 735, 690, 850, 780, 960, 900];
    return colunas((i, x) => topo[i] ? poly([[x, topo[i] + 70], [x + F / 2, topo[i]], [x + F, topo[i] + 70], [x + F + 0.5, 1240], [x, 1240]], c.meio) + poly([[x + F / 2, topo[i]], [x + F, topo[i] + 70], [x + F + 0.5, 1240], [x + F / 2, 1240]], c.sombra) : "")
      + rect(0, 1240, W, 110, c.tinta) + circ(170, 1206, 34, c.viva);
  },
  // O sol escorre em tiras: o tempo que se perde
  sol: (c) => {
    const R = 270, cx = 480, cy = 350, v = { luz: "#ff8a5c", meio: "#f2542d", sombra: "#b8330f" };
    const cai = [0, 0, 0, 0, 0, 0, 56, 128, 214];
    let s = "";
    for (let i = 0; i < cai.length; i++) {
      const x = cx - R + i * F, id = "sol" + i;
      s += `<clipPath id="${id}"><circle cx="${cx}" cy="${cy + cai[i]}" r="${R}"/></clipPath><g clip-path="url(#${id})">${canelura(x, 0, H, v)}</g>`;
    }
    return s;
  },
  // Onda grande, barco que foi mesmo assim
  onda: (c) => {
    const y = (x) => 1040 - 250 * Math.exp(-(((x - 800) / 230) ** 2)) + 70 * Math.sin(x / 150);
    const b = y(270) - 2;
    return `<g transform="rotate(-7 270 ${r(b)})">` + poly([[262, b - 210], [262, b - 46], [150, b - 46]], c.viva) + poly([[278, b - 180], [278, b - 46], [366, b - 46]], "#ffffff")
      + poly([[140, b - 32], [400, b - 32], [350, b + 44], [190, b + 44]], c.tinta) + "</g>"
      + colunas((i, x) => canelura(x, y(x + F / 2), H, c));
  },
  // O mesmo círculo, visto direto e visto através das caneluras
  lente: (c) => {
    const cx = 540, cy = 1010, R = 270, w = 36, topo = 672;
    let s = `<clipPath id="dir"><rect width="540" height="${H}"/></clipPath><g clip-path="url(#dir)">${circ(cx, cy, R, c.meio)}</g>` + rect(540, topo, 540, H, "#ffd064");
    for (let i = 0; i < 15; i++) {
      const x = 540 + i * w, dy = i % 2 ? 44 : -44, q = x + w / 2 - cx;
      if (q < R) { const h = Math.sqrt(R * R - q * q); s += rect(x, cy + dy - h, w + 0.5, 2 * h, c.meio); }
      s += rect(x + w * 0.84, topo, w * 0.16 + 0.5, H, c.sombra);
    }
    return s;
  },
  // 2027: uma fileira por mês, um sulco por dia, só o primeiro aceso
  ano: (c) => [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31].map((dias, m) => Array.from({ length: dias }, (_, d) => {
    const aceso = m === 0 && d === 0, w = (W - 176) / 31, porVir = { luz: "#93c0e6", meio: "#76a9da", sombra: "#4f86c0" };
    return canelura(88 + d * w, 620 + m * 54, 48, aceso ? { luz: "#ff8a5c", meio: c.viva, sombra: "#b8330f" } : porVir, w);
  }).join("")).join(""),
  // Em cima o vento, embaixo o que é nosso
  vento: (c) => {
    const X = (u, y) => { const a = Math.max(0, (520 - y) / 520) ** 1.1; return u + a * (150 * Math.sin(y / 74 + u / 620) + 46 * Math.sin(y / 37 + u / 400)); };
    let s = ""; for (let i = -5; i < 23; i++) s += fluida(i * F, X, -6, 708, c); return s;
  },
  // A corrente contorna a pedra
  rio: (c) => {
    const cx = 534, cy = 1047, R = 165;
    const X = (u, y) => { // linhas de corrente ao redor de um cilindro
      const p = u - cx, dy = y - cy, sg = p < 0 ? -1 : 1, q = Math.abs(p); let a = 0, b = 1400;
      for (let n = 0; n < 40; n++) { const m = (a + b) / 2, d = m * m + dy * dy; (d > R * R && m * (1 - (R * R) / d) > q) ? (b = m) : (a = m); }
      return cx + sg * b;
    };
    let s = ""; for (let i = 0; i < 18; i++) s += fluida(i * F, X, 744, 1350, c);
    return s + circ(cx, cy, R - 14, c.viva);
  },
};

const posts = [
  ["aurelio", "escada", "O que impede a ação<br>faz avançar a ação.<br>O obstáculo no caminho<br>vira o caminho.", "Meditações, V, 20", 88],
  ["seneca", "sombra", "Sofremos mais na<br>imaginação do que<br>na realidade.", "Cartas a Lucílio, 13", 108],
  ["epicteto", "lente", "O que perturba as pessoas não são as coisas, mas o que elas pensam das coisas.", "Manual, 5", 92],
  ["aurelio", "tinta", "A alma se tinge da cor dos pensamentos.", "Meditações, V, 16", 112, "base"],
  ["seneca", "sol", "Não temos pouco tempo. Perdemos muito.", "Sobre a brevidade da vida, 1", 112, "base"],
  ["epicteto", "vento", "Algumas coisas<br>dependem de nós.<br>Outras, não.", "Manual, 1", 112, "base"],
  ["aurelio", "uma", "Pare de discutir como deve ser um homem bom.<br>Seja um.", "Meditações, X, 16", 96],
  ["seneca", "onda", "Não é por serem<br>difíceis que não ousamos.<br>É por não ousarmos<br>que são difíceis.", "Cartas a Lucílio, 104", 84],
  ["epicteto", "rio", "Não queira que<br>tudo aconteça<br>como você deseja.<br>Deseje que aconteça<br>como acontece.", "Manual, 8", 84],
  ["seneca", "ano", "Apresse-se a viver<br>e conte cada dia como<br>uma vida inteira.", "Cartas a Lucílio, 101", 96],
];
const nome = { aurelio: "Marco Aurélio", seneca: "Sêneca", epicteto: "Epicteto" };
const marca = `<svg class="marca" viewBox="0 0 64 64" role="img" aria-label="Pórtico"><path fill="currentColor" d="M0 0h64v12H0zM4 18h11v46H4zM26.500 18h11v46h-11zM49 18h11v46H49z"/></svg>`;

const html = `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><title>Pórtico: frases estoicas</title>
<meta name="viewport" content="width=1080">
<style>
@font-face{font-family:"Ysabeau";src:url("fonts/ysabeau-latin-wght-normal.woff2") format("woff2");font-weight:1 1000}
*{box-sizing:border-box;margin:0}
body{font-family:"Ysabeau",sans-serif;width:1080px}
.post{position:relative;width:1080px;height:1350px;overflow:hidden;padding:88px;display:flex;flex-direction:column;background:var(--campo);color:var(--tinta)}
.post.base{justify-content:flex-end}
.arte{position:absolute;inset:0;width:100%;height:100%}
.texto{position:relative}
blockquote{font-weight:780;line-height:1.06;letter-spacing:-.02em;text-wrap:balance}
.fonte{display:flex;align-items:center;gap:24px;margin-top:44px;font-size:38px;font-variant-numeric:lining-nums;line-height:1.15;font-weight:560}
.fonte b{display:block;font-size:46px;font-weight:780}
.marca{width:64px;height:64px;flex:none}
${Object.entries(cor).map(([k, c]) => `.${k}{--campo:${c.campo};--tinta:${c.tinta}}`).join("\n")}

</style></head><body>
${posts.map(([f, a, q, o, t, pos], i) => `<article class="post ${f} ${a} ${pos || ""}" id="p${i + 1}">
<svg class="arte" viewBox="0 0 ${W} ${H}" aria-hidden="true">${arte[a](cor[f])}</svg>
<div class="texto"><blockquote style="font-size:${t}px">${q}</blockquote>
<div class="fonte">${marca}<p><b>${nome[f]}</b>${o}</p></div></div></article>`).join("\n")}
</body></html>`;
fs.writeFileSync(path.join(__dirname, "index.html"), html);

(async () => {
  const { chromium } = require("playwright");
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: W, height: H } });
  await p.goto("file://" + path.join(__dirname, "index.html")); await p.evaluate(() => document.fonts.ready);
  fs.mkdirSync(path.join(__dirname, "prontos"), { recursive: true });
  for (let i = 0; i < posts.length; i++)
    await p.locator("#p" + (i + 1)).screenshot({ path: path.join(__dirname, "prontos", `${String(i + 1).padStart(2, "0")}-${posts[i][0]}-${posts[i][1].replace(/^ano$/, "ano-novo")}.png`) });
  await b.close();
})();
