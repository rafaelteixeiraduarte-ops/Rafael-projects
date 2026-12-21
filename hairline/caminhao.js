/**
 * Caminhão: a flatbed truck carrying five crates of uneven heights. The crate
 * under the pointer is hoisted off the bed, and its neighbours rise a little,
 * staggered outwards from it on the 700ms lift curve. Each crate's number is
 * a row of dots on its lid. The slider is the stagger, in ms.
 */
const {
  Cam, fillet, fit, hull, lerp, open, poly, proj, ringAt, rings, rrect, run, seg, circ, prism, facing,
  tdone, tset, tval, tween, disposer, mk, place, pointer, register, solid, put, flatDot,
} = HL;

const BED = 22, WR = 9;
const XS = [4, 27, 50, 73, 96], CW = 20, Y0 = 5, Y1 = 35;
const HS = [22, 30, 17, 26, 19], LIFT = 30, NEAR = [1, 0.28, 0.08, 0, 0];
const REST_HI = 1;
const CAB = { x0: 123, x1: 158, x1t: 149, y0: 1, y1: 39, z0: 16, z1: 58 };
const AXLES = [26, 50, 141];

/** A wheel: a short cylinder with its axis along y, from ya to yb. */
function wheel(P, g, cx, ya, yb) {
  const ring = circ(WR, 24), at = (y, R) => ring.map((q) => P(cx + q.u * R / WR, y, WR + q.v * R / WR));
  const s = solid(g);
  put(s, { sil: poly(hull(at(ya, WR).concat(at(yb, WR)))), crease: poly(at(yb, WR - 2.2)) });
  mk("path", { d: poly(at(yb, 3.2)), class: "nf lo" }, g);
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let stag = value;

  const zTop = BED + Math.max(...HS) + LIFT;
  const C = Cam(45, 0.5, 1.88);
  fit(C, [[0, 0, 0], [CAB.x1, 0, 0], [0, 40, 0], [CAB.x1, 40, 0], [XS[1], Y0, zTop], [CAB.x0, 0, CAB.z1]], 200, 166);
  const P = proj(C), front = facing(C);
  const g = mk("g", {}, svg);

  // back to front: far wheels, near wheels, the chassis and the bed, the crates, the cab
  for (const x of AXLES) wheel(P, g, x, 1, 9);
  for (const x of AXLES) wheel(P, g, x, 31, 39);
  const [chR, chI] = rings(14, 10, 150, 30, 2, 0.8);
  put(solid(g), prism(P, front, chR, chI, 10, 16));
  const [bR, bI] = rings(0, 0, 120, 40, 3, 1.4);
  put(solid(g), prism(P, front, bR, bI, 16, BED));

  const crates = XS.map((x0, i) => {
    const grp = mk("g", {}, g), s = solid(grp);
    const slat = mk("path", { class: "nf lo" }, grp);
    const dots = [];
    for (let k = 0; k <= i; k++) dots.push(flatDot(grp, C, 1.15, "dot off"));
    const [ring, inner] = rings(x0, Y0, x0 + CW, Y1, 2.5, 1.2);
    return { x0, h: HS[i], s, slat, dots, ring, inner, z: tween(0), last: -1 };
  });

  // the cab: its top is shorter than its foot, so the windscreen slopes
  const foot = rrect(CAB.x0, CAB.y0, CAB.x1, CAB.y1, 4, 4), top = rrect(CAB.x0, CAB.y0, CAB.x1t, CAB.y1, 4, 4);
  const cin = rrect(CAB.x0 + 1.5, CAB.y0 + 1.5, CAB.x1t - 1.5, CAB.y1 - 1.5, 2.5, 4);
  put(solid(g), {
    sil: poly(hull(ringAt(P, foot, CAB.z0).concat(ringAt(P, top, CAB.z1)))),
    crease: open(ringAt(P, run(cin, front), CAB.z1)),
  });
  const fx = (z) => lerp(CAB.x1, CAB.x1t, (z - CAB.z0) / (CAB.z1 - CAB.z0));
  const side = fillet([[128, 36], [fx(36) - 4, 36], [fx(52) - 4, 52], [128, 52]], [2, 2, 2, 2]);
  mk("path", { d: poly(side.map(([x, z]) => P(x, CAB.y1, z))), class: "nf lo" }, g);
  const shield = fillet([[6, 36], [34, 36], [34, 52], [6, 52]], [2.5, 2.5, 2.5, 2.5]);
  mk("path", { d: poly(shield.map(([y, z]) => P(fx(z), y, z))), class: "nf lo" }, g);
  mk("path", { d: seg(P(CAB.x1, 6, 24), P(CAB.x1, 34, 24)), class: "nf lo" }, g);

  function draw(cr, lift) {
    if (Math.abs(lift - cr.last) < 0.01) return;
    cr.last = lift;
    const z0 = BED + lift, z1 = z0 + cr.h;
    put(cr.s, prism(P, front, cr.ring, cr.inner, z0, z1));
    const zm = z0 + cr.h * 0.5;
    cr.slat.setAttribute("d", seg(P(cr.x0 + 2.5, Y1, zm), P(cr.x0 + CW - 2.5, Y1, zm)) + seg(P(cr.x0 + CW, Y0 + 3, zm), P(cr.x0 + CW, Y1 - 3, zm)));
    const n = cr.dots.length;
    cr.dots.forEach((el, k) => place(el, P(cr.x0 + CW / 2 + (k - (n - 1) / 2) * 3.4, (Y0 + Y1) / 2, z1)));
  }

  const B = register(stage, (_dt, now) => {
    let moving = false;
    for (const cr of crates) { draw(cr, tval(cr.z, now)); if (!tdone(cr.z, now)) moving = true; }
    return moving;
  });
  bag.add(B.unregister);

  // hit test on the rest pose: inside the crates' fixed region, the crate whose rest centre is nearest on x
  const cxs = crates.map((cr) => P(cr.x0 + CW / 2, 20, BED + cr.h / 2)[0]);
  const box = crates.flatMap((cr) => [Y0, Y1].flatMap((y) => [cr.x0, cr.x0 + CW].flatMap((x) => [P(x, y, BED), P(x, y, BED + cr.h + LIFT)])));
  const bx0 = Math.min(...box.map((p) => p[0])) - 4, bx1 = Math.max(...box.map((p) => p[0])) + 4;
  const by0 = Math.min(...box.map((p) => p[1])) - 4, by1 = Math.max(...box.map((p) => p[1])) + 4;
  function hit([x, y]) {
    if (x < bx0 || x > bx1 || y < by0 || y > by1) return -1;
    let best = -1, d = Infinity;
    cxs.forEach((cx, i) => { if (Math.abs(cx - x) < d) { d = Math.abs(cx - x); best = i; } });
    return best;
  }

  let act = null;
  function setActive(a) {
    if (a === act) return;
    const now = performance.now(), from = a >= 0 ? a : act;
    act = a;
    crates.forEach((cr, i) => {
      const dist = Math.abs(i - from);
      tset(cr.z, a < 0 ? 0 : LIFT * NEAR[dist], now, dist * stag);
      const on = a < 0 ? i === REST_HI : i === a;
      cr.s.sil.classList.toggle("hi", on);
      cr.dots.forEach((el) => { el.classList.toggle("off", !on); });
    });
    read.textContent = a < 0 ? "rest" : "caixa " + (a + 1);
    B.wake();
  }
  setActive(-1);

  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { stag = v; },
    destroy: bag.dispose,
  };
}

hairline({
  name: "caminhao",
  means: "A flatbed truck with five crates: the one under the pointer is hoisted off the bed, and its neighbours rise after it.",
  rules: [1, 2, 5, 9],
  range: [0, 45, 90],
  tour: [[205, 147], [114, 107], [175, 146], null],
  mount,
});
