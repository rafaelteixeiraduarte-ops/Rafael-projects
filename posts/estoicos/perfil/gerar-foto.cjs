// Foto de perfil: o pórtico com uma coluna na cor de cada filósofo. Uso: node perfil/gerar-foto.cjs
const path = require("path");
const r = (x, y, w, h, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
const coluna = (x, [l, m, s]) => { let o = ""; for (let i = 0; i < 2; i++) { const a = x + i * 56; o += r(a, 424, 56, 372, l) + r(a + 26, 424, 30, 372, m) + r(a + 45, 424, 11, 372, s); } return o; };
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1080">${r(0, 0, 1080, 1080, "#4b1740")}${r(268, 284, 544, 100, "#ffd9e4")}${coluna(300, ["#f59db9", "#e07ca2", "#b04c80"])}${coluna(484, ["#a8d0ee", "#7db2e0", "#4f8fd6"])}${coluna(668, ["#ffd064", "#f5b324", "#cf7f12"])}</svg>`;
(async () => {
  const b = await require("playwright").chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1080 } });
  await p.setContent(`<body style="margin:0">${svg}</body>`);
  await p.screenshot({ path: path.join(__dirname, "foto-de-perfil.png") });
  // prévia em círculo, grande e no tamanho real do celular
  await p.setViewportSize({ width: 760, height: 480 });
  const d = svg.replace("<svg", '<svg viewBox="0 0 1080 1080"').replace('width="1080" height="1080"', 'width="100%" height="100%"');
  await p.setContent(`<body style="margin:0;background:#fff;display:flex;align-items:center;gap:60px;padding:40px">${[400, 110, 40].map((t) => `<div style="width:${t}px;height:${t}px;border-radius:50%;overflow:hidden">${d}</div>`).join("")}</body>`);
  await p.screenshot({ path: process.argv[2] || "/dev/null", type: "png" }); await b.close();
})();
