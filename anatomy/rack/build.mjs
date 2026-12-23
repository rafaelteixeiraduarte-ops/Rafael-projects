// Rack de TV: a white carcass on four splayed wooden legs, two slatted doors that swing open,
// an open niche with a shelf and a router. Run: node build.mjs [--light]
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as k from "../../.claude/skills/anatomy/kit/iso-kit.mjs";
import * as G from "../../.claude/skills/anatomy/kit/lathe.mjs";
import { kitScript } from "../../.claude/skills/anatomy/scripts/inline-kit.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const theme = process.argv.includes("--light") ? "light" : "dark";
const { extrude, iso, solidSvg, lineSvg, dotsSvg, towardViewer } = k;

const WIDTH = 640, HEIGHT = 440;
// world: x along the rack, y from back (0) to front (80), z up. 1 unit ≈ 5 mm.
const LEN = 240, DEP = 80, T = 3, Z0 = 30, Z1 = 120;
const DIV = [80, 157];
const SHELF_Z = 72;
const DOOR = { w: 76.5, t: 3, z0: Z0 + T + 0.5, z1: Z1 - T - 0.5, slats: 22, max: 100 };
const HINGES = { L: [T, DEP], R: [LEN - T, DEP] };
const LEG = { inset: 16, splay: [7, 6], top: Z0 - 2, len: 30 };

// One door at angle th (degrees), as SVG. Shared by the build and the page.
function doorSvg(side, th, P) {
  const D = { w: 76.5, t: 3, z0: 33.5, z1: 116.5, slats: 22 };
  const a = (th * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  const h = side === "L" ? [3, 80] : [237, 80];
  const dir = side === "L" ? [c, s] : [-c, s];
  const nin = side === "L" ? [s, -c] : [-s, -c];
  const at = (u, n) => [h[0] + dir[0] * u + nin[0] * n, h[1] + dir[1] * u + nin[1] * n];
  const view = towardViewer(P);
  const front = -(nin[0] * view[0] + nin[1] * view[1]) > 0;
  const ring = [at(0, 0), at(D.w, 0), at(D.w, D.t), at(0, D.t)];
  const path = (pts, close) => "M" + pts.map((p) => iso(p, P).map((v) => v.toFixed(2)).join(" ")).join("L") + (close ? "Z" : "");
  const body = solidSvg(extrude(ring, D.z0, D.z1 - D.z0, P, { bevel: 0.5 }), { tone: "hi", crease: "lo" });
  const hu = D.w - 9;
  const handle = solidSvg(extrude([at(hu, -0.2), at(hu + 3, -0.2), at(hu + 3, -3), at(hu, -3)], 72, 32, P), { tone: "mid", lit: true, crease: "none" });
  const parts = [];
  if (front) {
    let slats = "";
    for (let i = 1; i < D.slats; i++) {
      const p = at((D.w * i) / D.slats, 0);
      slats += path([[p[0], p[1], D.z0], [p[0], p[1], D.z1]]);
    }
    parts.push(body, lineSvg(slats, { tone: "lo" }), handle);
  } else {
    let cups = "";
    for (const z of [45, 105]) {
      const pts = [];
      for (let j = 0; j < 20; j++) {
        const q = (j / 20) * Math.PI * 2, p = at(5.5 + 2.6 * Math.cos(q), D.t);
        pts.push([p[0], p[1], z + 2.6 * Math.sin(q)]);
      }
      cups += path(pts, true);
    }
    parts.push(handle, body, lineSvg(cups, { tone: "mid" }));
  }
  return parts.join("");
}

const legBottom = (x, y) => [x + Math.sign(x - LEN / 2) * LEG.splay[0], y + Math.sign(y - DEP / 2) * LEG.splay[1], 0];
const legTops = [[LEG.inset, LEG.inset], [LEN - LEG.inset, LEG.inset], [LEG.inset, DEP - LEG.inset], [LEN - LEG.inset, DEP - LEG.inset]];
const rad = (DOOR.max * Math.PI) / 180;
const tips = [
  [T + DOOR.w * Math.cos(rad), DEP + DOOR.w * Math.sin(rad), DOOR.z1],
  [LEN - T - DOOR.w * Math.cos(rad), DEP + DOOR.w * Math.sin(rad), DOOR.z1],
];
const P = k.fitProjection(
  [...k.boxCorners({ x: 0, y: 0, w: LEN, d: DEP, r: 1 }, 0, Z1), ...legTops.map(([x, y]) => legBottom(x, y)), ...tips, ...tips.map((p) => [p[0], p[1], DOOR.z0])],
  WIDTH, HEIGHT, { pad: 26, azimuth: 62 },
);

const S = (paths, style) => solidSvg(paths, style);
const L = (d, style) => lineSvg(d, style);
const panel = (x, y, w, d, z, h, tone = "mid", bevel = 0.5) => S(k.slabOf({ x, y, w, d, r: 0.8 }, z, h, P, 3, bevel), { tone });
const at = (p) => iso(p, P);

function legs() {
  const out = [`<path class="iso-halo" d="${k.haloOf({ x: -6, y: -4, w: LEN + 12, d: DEP + 8, r: 10 }, 0, 2, P)}"/>`];
  const order = [...legTops].sort((a, b) => k.depthOf([a[0], a[1], 0], P) - k.depthOf([b[0], b[1], 0], P));
  for (const [x, y] of order) {
    const top = [x, y, LEG.top], bot = legBottom(x, y);
    const axis = [bot[0] - top[0], bot[1] - top[1], bot[2] - top[2]];
    const len = Math.hypot(...axis);
    const F = G.frameAlong(top, axis.map((v) => v / len));
    out.push(S(G.solidOf([[0, 4.4], [len - 1.6, 2.7], [len - 1.6, 3.0], [len, 3.0]], F, P), { tone: "lo" }));
    out.push(L(G.arcOf(F, len - 1.6, 3.0, P), { tone: "faint" }));
    out.push(S(k.slabOf({ x: x - 7, y: y - 7, w: 14, d: 14, r: 1.5 }, Z0 - 2, 2, P, 3), { tone: "lo", crease: "none" }));
  }
  return out.join("");
}

function carcass() {
  const out = [];
  out.push(panel(0, 0, LEN, DEP, Z0, T, "mid", 0.6)); // bottom
  out.push(panel(T, 0, LEN - 2 * T, 1.5, Z0 + T, Z1 - Z0 - 2 * T, "lo", 0)); // back panel
  // cable grommet in the niche's back panel, and the panel's screws
  const gc = [120, 1.5, 100];
  out.push(L(k.sideRing(gc, 4.2, "y", P, 28), { tone: "mid" }) + L(k.sideRing(gc, 2.6, "y", P, 24), { tone: "lo" }));
  out.push(dotsSvg([[95, 1.5, 40], [145, 1.5, 40], [95, 1.5, 112], [145, 1.5, 112]].map(at), { size: 0.45, tone: "lo" }));
  out.push(panel(0, 0, T, DEP, Z0 + T, Z1 - Z0 - 2 * T)); // left side
  // hinge plates on the left side's inner face, behind the left door
  for (const z of [45, 105]) out.push(S(k.slabOf({ x: T, y: 66, w: 1.4, d: 10, r: 0.5 }, z - 2.5, 5, P, 2), { tone: "lo", crease: "none" }));
  out.push(panel(T, 1.5, DIV[0] - T, 74.5, SHELF_Z, 2.5)); // left inner shelf
  out.push(dotsSvg([[T + 0.3, 8, SHELF_Z - 0.6], [T + 0.3, 70, SHELF_Z - 0.6]].map(at), { size: 0.4, tone: "lo" }));
  out.push(panel(DIV[0], 1.5, T, DEP - 1.5 - 3, Z0 + T, Z1 - Z0 - 2 * T)); // left divider
  out.push(dotsSvg([[DIV[0] + T, 8, SHELF_Z - 0.6], [DIV[0] + T, 68, SHELF_Z - 0.6]].map(at), { size: 0.4, tone: "lo" }));
  out.push(router());
  out.push(panel(DIV[0] + T, 1.5, DIV[1] - DIV[0] - T, 72.5, SHELF_Z, 2.5)); // niche shelf
  out.push(panel(DIV[1], 1.5, T, DEP - 1.5 - 3, Z0 + T, Z1 - Z0 - 2 * T)); // right divider
  out.push(panel(DIV[1] + T, 1.5, LEN - T - DIV[1] - T, 74.5, SHELF_Z, 2.5)); // right inner shelf
  out.push(dotsSvg([[DIV[1] + T + 0.3, 8, SHELF_Z - 0.6], [DIV[1] + T + 0.3, 70, SHELF_Z - 0.6]].map(at), { size: 0.4, tone: "lo" }));
  out.push(panel(LEN - T, 0, T, DEP, Z0 + T, Z1 - Z0 - 2 * T)); // right side
  out.push(panel(0, 0, LEN, DEP, Z1 - T, T, "mid", 0.6)); // top
  return out.join("");
}

function router() {
  const R = { x: 98, y: 22, w: 44, d: 30, r: 3 }, z = Z0 + T;
  const out = [];
  for (const x of [R.x + 6, R.x + R.w - 6]) out.push(S(k.slabOf({ x: x - 1.5, y: R.y + 4, w: 3, d: 2, r: 0.6 }, z + 8, 22, P, 2), { tone: "lo", crease: "none" }));
  out.push(S(k.slabOf(R, z, 8, P, 5, 0.5), { tone: "mid" }));
  out.push(L(k.sideSeam(R, z + 2.2, P, 5), { tone: "faint" }));
  out.push(dotsSvg([0, 1, 2, 3, 4].map((i) => at([R.x + 12 + i * 4.4, R.y + R.d, z + 4.6])), { size: 0.55, tone: "hi" }));
  out.push(L(k.planOutline(k.insetPlan(R, 4), z + 8, P, 4), { tone: "faint" }));
  return out.join("");
}

const svg = k.figureSvg({
  width: WIDTH, height: HEIGHT,
  label: "Um rack de TV branco sobre quatro pés de madeira inclinados. Duas portas de ripas verticais com puxador abrem para fora sobre dobradiças; no meio, um nicho aberto com uma prateleira e um roteador.",
  body: [legs(), carcass(), `<g data-part="doorL">${doorSvg("L", 0, P)}</g>`, `<g data-part="doorR">${doorSvg("R", 0, P)}</g>`],
});

const live = `
const P = ${JSON.stringify(P)};
const MAX = ${DOOR.max};
${doorSvg.toString()}
const stage = document.querySelector(".iso-stage");
const svg = stage.querySelector("svg");
const doors = { L: svg.querySelector('[data-part="doorL"]'), R: svg.querySelector('[data-part="doorR"]') };
const readout = document.querySelector("[data-readout]");
const still = matchMedia("(prefers-reduced-motion: reduce)");
const edgeL = iso([80, 80, 75], P)[0], edgeR = iso([160, 80, 75], P)[0];
const st = { L: { a: 0, v: 0, t: 0, drawn: 0 }, R: { a: 0, v: 0, t: 0, drawn: 0 } };
const TOUR = [[MAX, 0], [0, 0], [0, MAX], [MAX, MAX], [0, 0]];
let frame = 0, last = 0, clock = 0, touring = !still.matches, visible = false, idle = 0, step = -1;
const name = { L: "porta esq.", R: "porta dir." };
function say() {
  const text = name.L + " " + Math.round(st.L.a) + "° · " + name.R + " " + Math.round(st.R.a) + "°";
  if (readout.textContent !== text) readout.textContent = text;
  stage.setAttribute("aria-valuetext", text);
}
function tick(now) {
  const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60;
  last = now;
  if (touring) { clock += dt; const i = Math.floor(clock / 2.4) % TOUR.length; if (i !== step) { step = i; st.L.t = TOUR[i][0]; st.R.t = TOUR[i][1]; } }
  let moving = touring;
  for (const side of ["L", "R"]) {
    const d = st[side];
    if (still.matches) { d.a = d.t; d.v = 0; }
    else for (let n = 0; n < 4; n++) { d.v += ((d.t - d.a) * 90 - d.v * 16) * dt / 4; d.a += d.v * dt / 4; }
    if (Math.abs(d.t - d.a) < 0.05 && Math.abs(d.v) < 0.05) { d.a = d.t; d.v = 0; } else moving = true;
    if (Math.abs(d.a - d.drawn) > 0.05) { doors[side].innerHTML = doorSvg(side, d.a, P); d.drawn = d.a; }
  }
  say();
  frame = visible && moving ? requestAnimationFrame(tick) : 0;
}
const run = () => { if (!frame && visible) { last = 0; frame = requestAnimationFrame(tick); } };
const steer = (l, r) => { touring = false; st.L.t = l; st.R.t = r; clearTimeout(idle); idle = setTimeout(() => { touring = !still.matches; clock = 0; step = -1; run(); }, 4000); run(); };
new IntersectionObserver((e) => { visible = e[e.length - 1].isIntersecting; if (visible) run(); }, { rootMargin: "120px 0px" }).observe(stage);
stage.addEventListener("pointermove", (event) => {
  const box = svg.getBoundingClientRect();
  const x = ((event.clientX - box.left) / box.width) * ${WIDTH};
  steer(x < edgeL ? MAX : 0, x > edgeR ? MAX : 0);
});
stage.addEventListener("pointerleave", () => steer(0, 0));
stage.addEventListener("keydown", (event) => {
  const map = { ArrowLeft: [MAX, 0], ArrowRight: [0, MAX], ArrowUp: [MAX, MAX], ArrowDown: [0, 0] };
  if (!map[event.key]) return;
  event.preventDefault();
  steer(...map[event.key]);
});
say();
`;

const body = k.plateHtml({
  fig: "Fig 1",
  title: "Rack de TV",
  hint: "Passe o dedo numa porta para abrir",
  readout: "porta esq. 0° · porta dir. 0°",
  keys: [
    { mark: "lit", label: "Puxadores: o que você puxa para abrir" },
    { mark: "raised", label: "Portas de ripas, abrem até 100°" },
  ],
  caption: "Rack de TV de 1,20 m: caixa branca, duas portas de ripas que giram sobre dobradiças de caneco, um nicho aberto com prateleira e quatro pés de madeira inclinados.",
  body: `<div class="iso-stage" tabindex="0" role="img" aria-label="Rack de TV: setas abrem as portas">${svg}</div>`,
});

const file = theme === "light" ? "rack-light.html" : "rack.html";
writeFileSync(join(HERE, file), k.pageHtml({ title: "Rack de TV", theme, body, script: kitScript() + live }));
console.log("wrote", file);
