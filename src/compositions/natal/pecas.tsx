import { AbsoluteFill, interpolate, random, spring, Easing } from "remotion";

// Vermelho = cor oficial da marca. As outras são a paleta de Natal.
export const cor = {
  vermelho: "#A11F24",
  vinho: "#74131A",
  verde: "#12463A",
  verdeEscuro: "#0B3029",
  verdeClaro: "#2C7A5F",
  ouro: "#EDB23E",
  ouroClaro: "#F6CB6B",
  creme: "#FBF1DF",
  cremeSombra: "#E2CFAF",
  marrom: "#6B3A22",
};

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Mola que começa no quadro `ini`. */
export const mola = (f: number, ini: number, damping = 11, stiffness = 130) =>
  f < ini ? 0 : spring({ frame: f - ini, fps: 30, config: { damping, stiffness, mass: 0.8 } });

export const vai = (f: number, a: number, b: number, e = Easing.inOut(Easing.cubic)) =>
  interpolate(f, [a, b], [0, 1], { ...clamp, easing: e });

export const mix = (a: number, b: number, p: number) => a + (b - a) * p;

/** Pulso que bate a cada tempo da música (15 quadros). */
export const batida = (f: number) => Math.exp(-(f % 15) / 4);

/** Tela SVG com o ponto (0,0) no centro. */
export const Tela: React.FC<{ w: number; h: number; children: React.ReactNode }> = ({ w, h, children }) => (
  <AbsoluteFill>
    <svg width={w} height={h} viewBox={`${-w / 2} ${-h / 2} ${w} ${h}`}>
      {children}
    </svg>
  </AbsoluteFill>
);

/** Traço que se desenha: p de 0 a 1. */
export const Traco: React.FC<{
  d: string; p: number; c: string; l: number; cap?: "round" | "butt";
}> = ({ d, p, c, l, cap = "round" }) =>
  p <= 0 ? null : (
    <path d={d} pathLength={1} fill="none" stroke={c} strokeWidth={l} strokeLinecap={cap}
      strokeLinejoin="round" strokeDasharray={p >= 1 ? undefined : "1 2"} strokeDashoffset={p >= 1 ? undefined : 1 - p} />
  );

export const pontosEstrela = (r: number, giro = 0, dentro = 0.5) =>
  new Array(10).fill(0).map((_, i) => {
    const a = ((i * 36 - 90 + giro) * Math.PI) / 180;
    const k = i % 2 ? r * dentro : r;
    return [Math.cos(a) * k, Math.sin(a) * k] as const;
  });

export const Estrela: React.FC<{ r: number; giro?: number; c: string }> = ({ r, giro = 0, c }) => (
  <polygon points={pontosEstrela(r, giro).map((p) => p.join(",")).join(" ")} fill={c}
    stroke={c} strokeWidth={r * 0.16} strokeLinejoin="round" />
);

export const Neve: React.FC<{ f: number; w: number; h: number; n?: number; c?: string; o?: number }> = ({
  f, w, h, n = 60, c = "#fff", o = 0.85,
}) => (
  <>
    {new Array(n).fill(0).map((_, i) => {
      const prof = random(`p${i}`);
      const vel = 2 + prof * 5;
      const y = ((random(`y${i}`) * (h + 80) + f * vel) % (h + 80)) - h / 2 - 40;
      const x = (random(`x${i}`) - 0.5) * (w + 80) + Math.sin(f / 28 + i) * 24;
      return <circle key={i} cx={x} cy={y} r={3 + prof * 8} fill={c} opacity={o * (0.35 + prof * 0.65)} />;
    })}
  </>
);

/** Título: cada letra salta com um pequeno atraso. */
export const Titulo: React.FC<{
  f: number; ini: number; fim?: number; x: number; y: number; w: number; h: number;
  linhas: { t: string; tam: number; c: string }[]; passo?: number;
}> = ({ f, ini, fim = 9999, x, y, w, h, linhas, passo = 1.1 }) => {
  if (f < ini || f > fim + 12) return null;
  const sai = vai(f, fim, fim + 9, Easing.in(Easing.cubic));
  let n = 0;
  return (
    <div style={{
      position: "absolute", left: w / 2 + x, top: h / 2 + y, translate: "-50% -50%", textAlign: "center",
      fontFamily: "Berkshire Swash", whiteSpace: "pre", transform: `translateY(${-sai * 90}px) scale(${1 - sai * 0.15})`,
      opacity: 1 - sai,
    }}>
      {linhas.map((l, i) => (
        <div key={i} style={{ fontSize: l.tam * 1.13, lineHeight: 1, color: l.c, letterSpacing: 0 }}>
          {[...l.t].map((ch, k) => {
            const s = mola(f, ini + n++ * passo, 10, 170);
            return (
              <span key={k} style={{
                display: "inline-block", transformOrigin: "50% 100%", opacity: Math.min(1, s * 3),
                transform: `translateY(${(1 - s) * l.tam * 0.7}px) rotate(${(1 - s) * (k % 2 ? 16 : -16)}deg) scale(${0.5 + s * 0.5})`,
              }}>{ch === " " ? "\u00a0" : ch}</span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

/** Arame de mola: traço redondo com contorno e filete de luz. */
const Arame: React.FC<{ d: string; p: number; c: string; borda: string; luz?: string; l: number }> = ({ d, p, c, borda, luz, l }) => (
  <>
    <Traco d={d} p={p} c={borda} l={l + 8} />
    <Traco d={d} p={p} c={c} l={l} />
    {luz && <g transform={`translate(0 ${-l * 0.2})`}><Traco d={d} p={p} c={luz} l={l * 0.2} /></g>}
  </>
);

/** Mola em pé: base em y = 0, altura `alt` (muda para comprimir e esticar). */
export const Mola: React.FC<{ alt: number; raio: number; voltas?: number }> = ({ alt, raio, voltas = 4 }) => {
  const passo = alt / voltas;
  const v = new Array(voltas).fill(0).map((_, i) => -i * passo);
  return (
    <g>
      {v.map((y, i) => <Arame key={i} p={1} l={16} c="#8F9AA3" borda="#56616A" d={`M ${raio} ${y - passo * 0.5} C ${raio * 0.4} ${y - passo * 0.62} ${-raio * 0.4} ${y - passo * 0.88} ${-raio} ${y - passo}`} />)}
      {v.map((y, i) => <Arame key={i} p={1} l={20} c="#D3DADF" borda="#56616A" luz="#fff" d={`M ${-raio} ${y} C ${-raio * 0.5} ${y + 12} ${raio * 0.5} ${y - passo * 0.3} ${raio} ${y - passo * 0.5}`} />)}
    </g>
  );
};

// ---------- Árvore feita de uma mola só ----------

const NIVEIS = 6;
const larg = (i: number) => 34 + i * 47;
const yN = (i: number) => -300 + i * 104;
const frente = (i: number) => {
  const a = larg(i), b = larg(i + 0.5), y = yN(i);
  return `M ${-a} ${y} C ${-a * 0.5} ${y + 58} ${b * 0.4} ${y + 74} ${b} ${y + 34}`;
};
const tras = (i: number) => {
  const a = larg(i + 0.5), b = larg(i + 1), y = yN(i) + 34;
  return `M ${a} ${y} C ${a * 0.4} ${y + 8} ${-b * 0.5} ${y + 30} ${-b} ${yN(i + 1)}`;
};
const ENFEITES = [[-30, 1, "ouro"], [62, 2, "verdeClaro"], [-92, 3, "verdeClaro"], [40, 3, "ouro"], [150, 4, "ouro"], [-40, 4, "ouroClaro"], [-190, 5, "ouro"], [70, 5, "verdeClaro"]] as const;

// altura do arame no ponto x, para o enfeite ficar pendurado nele
const noArame = (x: number, n: number) => {
  const t = (x / larg(n) + 1) / 2, u = 1 - t;
  return yN(n) + 3 * u * u * t * 58 + 3 * u * t * t * 74 + t * t * t * 34;
};

/** p: 0 a 1 = quanto da mola já se enrolou. */
export const Arvore: React.FC<{ f: number; p: number; enfeites: number; arame: string; sombra: string; borda: string; luz: string; tronco: string; estrela: number }> = ({
  f, p, enfeites, arame, sombra, borda, luz, tronco, estrela,
}) => {
  const total = NIVEIS * 2 - 1;
  const parte = (k: number) => Math.min(1, Math.max(0, p * total - k));
  const tr = mola(p * 60, 48);
  return (
    <g>
      <rect x={-34} y={290} width={68} height={120 * tr} rx={10} fill={tronco} />
      {new Array(NIVEIS - 1).fill(0).map((_, i) => <Arame key={i} d={tras(i)} p={parte(i * 2 + 1)} c={sombra} borda={borda} l={30} />)}
      {new Array(NIVEIS).fill(0).map((_, i) => <Arame key={i} d={frente(i)} p={parte(i * 2)} c={arame} borda={borda} luz={luz} l={40} />)}
      {ENFEITES.map(([x, n, c], i) => {
        const s = mola(f, enfeites + i * 4, 8, 180);
        const giro = Math.sin(f / 9 + i) * 9;
        return (
          <g key={i} transform={`translate(${x} ${noArame(x, n) + 20}) rotate(${giro}) scale(${s})`}>
            <rect x={-6} y={-4} width={12} height={14} rx={3} fill={cor.creme} />
            <circle cy={30} r={23} fill={cor[c]} />
            <path d="M -13 24 A 15 15 0 0 1 -3 15" stroke="#fff" strokeOpacity={0.7} strokeWidth={5} fill="none" strokeLinecap="round" />
          </g>
        );
      })}
      <g transform={`translate(0 -372) scale(${estrela})`}>
        <Estrela r={64} giro={Math.sin(f / 12) * 8} c={cor.ouro} />
      </g>
    </g>
  );
};

// ---------- Banco automotivo (origem = chão, no centro) ----------

type Pele = { base: string; claro: string; escuro: string };
export const peles: Record<"creme" | "vermelho" | "verde", Pele> = {
  creme: { base: "#EFDDBF", claro: cor.creme, escuro: "#CDB48C" },
  vermelho: { base: cor.vermelho, claro: "#BF343A", escuro: cor.vinho },
  verde: { base: cor.verde, claro: cor.verdeClaro, escuro: cor.verdeEscuro },
};

const GorroNoel: React.FC<{ c: string; sombra: string; mexe: number }> = ({ c, sombra, mexe }) => (
  <g>
    <path d={`M -86 -14 C -84 -120 -30 -196 ${44 + mexe} -186 C ${112 + mexe} -176 ${142 + mexe} -120 ${150 + mexe} -62 C ${128 + mexe} -100 104 -112 80 -104 C 90 -70 90 -40 86 -14 Z`} fill={c} />
    <path d={`M 80 -104 C 60 -130 40 -140 14 -140`} stroke={sombra} strokeWidth={8} fill="none" strokeLinecap="round" />
    <circle cx={151 + mexe} cy={-48} r={29} fill="#fff" />
    <rect x={-108} y={-38} width={216} height={52} rx={26} fill="#fff" />
  </g>
);

const Chifres: React.FC = () => (
  <g stroke={cor.marrom} strokeWidth={20} strokeLinecap="round" fill="none">
    {[-1, 1].map((s) => (
      <path key={s} d={`M ${s * 46} 6 C ${s * 50} -50 ${s * 70} -90 ${s * 112} -140 M ${s * 60} -58 L ${s * 118} -66 M ${s * 78} -94 L ${s * 60} -146`} />
    ))}
  </g>
);

export const Banco: React.FC<{
  pele: Pele; chapeu?: "noel" | "duende" | "rena"; chapeuP?: number; chapeuY?: number; molaAlt?: number; laco?: number; mexe?: number;
}> = ({ pele, chapeu, chapeuP = 1, chapeuY = 0, molaAlt = 0, laco = 0, mexe = 0 }) => (
  <g>
    {molaAlt > 0 && [-84, 84].map((x) => <g key={x} transform={`translate(${x} -6)`}><Mola alt={molaAlt} raio={50} /></g>)}
    <g transform={`translate(0 ${-molaAlt})`}>
    <rect x={-155} y={-20} width={310} height={20} rx={10} fill="#2A2422" />
    <path d="M -120 -60 L -132 -14 L 132 -14 L 120 -60 Z" fill="#3B3330" />
    <rect x={-46} y={-560} width={14} height={70} fill="#8C8580" />
    <rect x={32} y={-560} width={14} height={70} fill="#8C8580" />
    <rect x={-92} y={-650} width={184} height={118} rx={44} fill={pele.base} />
    <rect x={-62} y={-634} width={124} height={86} rx={30} fill={pele.claro} />
    <path d="M -150 -120 C -196 -290 -184 -458 -124 -500 C -62 -526 62 -526 124 -500 C 184 -458 196 -290 150 -120 Z" fill={pele.base} />
    <path d="M -92 -130 C -114 -290 -110 -420 -80 -462 C -40 -478 40 -478 80 -462 C 110 -420 114 -290 92 -130 Z" fill={pele.claro} />
    <path d="M -102 -375 Q 0 -355 102 -375 M -105 -285 Q 0 -265 105 -285" stroke={pele.escuro} strokeWidth={6} strokeDasharray="14 10" fill="none" strokeLinecap="round" />
    <path d="M -150 -178 L 150 -178 C 196 -178 212 -140 204 -104 C 198 -66 176 -48 140 -48 L -140 -48 C -176 -48 -198 -66 -204 -104 C -212 -140 -196 -178 -150 -178 Z" fill={pele.base} />
    <path d="M -96 -178 L 96 -178 C 112 -140 112 -90 100 -48 L -100 -48 C -112 -90 -112 -140 -96 -178 Z" fill={pele.claro} />
    <path d="M -150 -178 L 150 -178" stroke={pele.escuro} strokeWidth={8} strokeLinecap="round" />
    {laco > 0 && <g transform={`translate(-14 -318) rotate(${-14 + mexe * 0.3}) scale(${laco * 0.62})`}><Laco c={cor.vermelho} s={cor.vinho} /></g>}
    {chapeu === "rena" && <circle cy={-590} r={26 * chapeuP} fill="#D93A3F" />}
    {chapeu && chapeuP > 0 && (
      <g transform={`translate(0 ${-636 + chapeuY}) scale(${chapeu === "rena" ? chapeuP : 1})`}>
        {chapeu === "rena" ? <Chifres /> : (
          <GorroNoel c={chapeu === "noel" ? cor.vermelho : cor.verdeClaro} sombra={chapeu === "noel" ? cor.vinho : cor.verde} mexe={mexe} />
        )}
      </g>
    )}
    </g>
  </g>
);

/** Laço de presente. */
export const Laco: React.FC<{ c: string; s: string }> = ({ c, s }) => (
  <g strokeLinecap="round" strokeLinejoin="round">
    <path d="M -6 10 C -30 60 -60 90 -96 112 M 6 10 C 30 60 60 90 96 112" stroke={s} strokeWidth={34} fill="none" />
    {[-1, 1].map((d) => (
      <path key={d} d={`M 0 0 C ${d * 40} -70 ${d * 110} -92 ${d * 142} -52 C ${d * 168} -14 ${d * 120} 36 0 0 Z`} stroke={c} strokeWidth={34} fill={s} />
    ))}
    <rect x={-28} y={-30} width={56} height={58} rx={18} fill={c} stroke={s} strokeWidth={5} />
  </g>
);

/** Varal de luzes que pisca na batida. */
export const Luzes: React.FC<{ f: number; w: number; y: number; p: number; fio: string }> = ({ f, w, y, p, fio }) => {
  const n = Math.round(w / 120);
  const vao = 3;
  const alt = (x: number) => {
    const u = (((x / w + 0.5) * vao) % 1 + 1) % 1;
    return y + 4 * 62 * u * (1 - u) - (1 - p) * 340;
  };
  const pts = new Array(121).fill(0).map((_, i) => { const x = (i / 120 - 0.5) * w; return `${x},${alt(x)}`; });
  const cs = [cor.vermelho, cor.creme, cor.verdeClaro, cor.ouroClaro];
  return (
    <g>
      <polyline points={pts.join(" ")} fill="none" stroke={fio} strokeWidth={6} />
      {new Array(n).fill(0).map((_, i) => {
        const x = ((i + 0.5) / n - 0.5) * w;
        const acesa = (Math.floor(f / 15) + i) % 2 === 0;
        return (
          <g key={i} transform={`translate(${x} ${alt(x)}) rotate(${Math.sin(f / 14 + i) * 8})`}>
            {acesa && <circle cy={34} r={42} fill={cs[i % 4]} opacity={0.28} />}
            <rect x={-9} y={-4} width={18} height={18} rx={4} fill={fio} />
            <path d="M -14 14 C -24 34 -14 56 0 62 C 14 56 24 34 14 14 Z" fill={cs[i % 4]} opacity={acesa ? 1 : 0.62} />
          </g>
        );
      })}
    </g>
  );
};
