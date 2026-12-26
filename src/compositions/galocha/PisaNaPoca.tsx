import { AbsoluteFill, Audio, Easing, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Pato, Sapo } from "./Amigos";
import { Capivara, Pose } from "./Capivara";
import { Cenario, Splash, useFonte } from "./GalochaVideo";
import musica from "./musica.json";

// Clipe "Pisa na Poça". Tempos em batidas (15 quadros), vindos de scripts/pisa-na-poca.py.
const BEAT = 15;
const GROUND = 905;
const TAM = 0.9;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = { ...clamp, easing: Easing.inOut(Easing.cubic) };
const linhas = musica.lines;
const REFROES = [24, 56, 88, 104];
const FIM = 118;

const frac = (b: number) => b - Math.floor(b);
const hit = (b: number) => Math.exp(-frac(b) * 6) * Math.cos(frac(b) * 9);
const hop = (b: number) => 4 * frac(b) * (1 - frac(b));
const arco = (b: number, de: number, ate: number) => { const p = (b - de) / (ate - de); return p <= 0 || p >= 1 ? 0 : 4 * p * (1 - p); };

// abertura da boca medida no volume da voz, quadro a quadro
const boca = (b: number) => musica.boca[Math.min(1799, Math.max(0, Math.round(b * BEAT)))];

const base: Pose = { x: 0, y: 0, squash: 0, lean: 0, head: 0, aL: 28, bL: 12, aR: 28, bR: 12, fL: 0, fR: 0, spread: 0, mouth: 0, blink: 0 };
type Fn = (b: number) => Pose;
const balanco: Fn = (b) => { const s = Math.cos(b * Math.PI); const u = (1 + s) / 2; return { ...base, x: s * 60, y: hop(b) * 18, squash: hit(b) * 0.06, lean: s * 5, head: s * 6, aL: 35 + (1 - u) * 60, bL: 60 + (1 - u) * 80, aR: 35 + u * 60, bR: 60 + u * 80 }; };
const pisa: Fn = (b) => { const h = hop(b); const l = Math.floor(b) % 2 === 1; return { ...base, squash: hit(b) * 0.1, lean: (l ? 5 : -5) * h, head: (l ? -8 : 8) * h, aL: 95 + h * 25, bL: 130 + h * 35, aR: 95 + h * 25, bR: 130 + h * 35, fL: l ? h * 74 : 0, fR: l ? 0 : h * 74 }; };
// pulos que caem exatamente nas batidas 1, 2 e 3 do compasso ("bum, bum, tchá")
const tchibum: Fn = (b) => { const q = b % 4; const h = arco(q, 0.3, 1) * 45 + arco(q, 1.15, 2) * 60 + arco(q, 2.15, 3) * 95; return { ...base, y: h, squash: (q >= 1 ? hit(b) * 0.13 : 0) - h * 0.0006, spread: h * 0.28, aL: 60 + h * 0.75, bL: 90 + h * 0.75, aR: 60 + h * 0.75, bR: 90 + h * 0.75 }; };
const molha: Fn = (b) => { const w = Math.sin(b * Math.PI * 2) * 22; return { ...base, y: hop(b) * 14, squash: hit(b) * 0.06, head: Math.sin(b * Math.PI) * 7, aL: 115, bL: 150 + w, aR: 115, bR: 150 - w }; };
const jaPula: Fn = (b) => { const q = b % 4; const h = arco(q, 1, 2) * 100; const c = interpolate(q, [0, 0.7, 1], [0, 0.16, 0], clamp); return { ...base, y: h, squash: c + (q >= 2 ? hit(b) * 0.14 * (q < 3 ? 1 : 0.4) : 0), spread: h * 0.4, aL: 40 + h * 0.8, bL: 60 + h * 0.95, aR: 40 + h * 0.8, bR: 60 + h * 0.95 }; };
const aceno: Fn = (b) => ({ ...base, squash: hit(b) * 0.04, head: -6 + Math.sin(b * Math.PI) * 3, aR: 118, bR: 165 + Math.sin(b * Math.PI * 2) * 30 });
const palmas = (b: number, todas: boolean): Pose => {
  const q = b % 4;
  const perto = todas ? Math.max(...[0, 1, 2].map((k) => Math.exp(-Math.pow((q - k) / 0.17, 2)))) : 0;
  return { ...base, squash: hit(b) * 0.04, head: Math.sin(b * Math.PI) * 5, aL: 42 - perto * 34, bL: -40 - perto * 65, aR: 42 - perto * 34, bR: -40 - perto * 65 };
};
const calca: Fn = (b) => ({ ...balanco(b), x: 0, lean: 0, fR: 30 + hop(b) * 40, aL: 60, bL: 90, aR: 25, bR: -20, head: 9 });

type Parte = { de: number; fn: Fn };
const lista: Parte[] = [
  { de: 0, fn: (b) => ({ ...base, x: interpolate(b, [0, 6], [-1150, 0], clamp), y: b < 6 ? hop(b) * 90 : 0, squash: hit(b) * (b < 7 ? 0.11 : 0.03), lean: b < 6 ? 5 : 0, aL: 60 + hop(b) * 40, bL: 85 + hop(b) * 40, aR: 60 + hop(b) * 40, bR: 85 + hop(b) * 40, mouth: 0.4 }) },
  { de: 7.5, fn: balanco }, { de: 15.5, fn: calca }, { de: 19.5, fn: molha },
  ...[24, 56, 88].flatMap((r): Parte[] => [{ de: r, fn: pisa }, { de: r + 4, fn: tchibum }, { de: r + 8, fn: molha }, { de: r + 12, fn: jaPula }]),
  { de: 40, fn: balanco }, { de: 48, fn: molha },
  { de: 72, fn: (b) => palmas(b, false) }, { de: 75.6, fn: (b) => palmas(b, true) }, { de: 79.5, fn: calca }, { de: 83.6, fn: (b) => (b < 87 ? pisa(b) : molha(b)) },
  { de: 104, fn: pisa }, { de: 108, fn: tchibum }, { de: 112, fn: molha }, { de: 116, fn: (b) => (b < 118 ? aceno(b) : { ...molha(b), y: 0 }) },
];
const partes = [...lista].sort((x, y) => x.de - y.de);

const poseAt = (f: number): Pose => {
  const b = f / BEAT;
  let i = partes.length - 1;
  while (b < partes[i].de) i--;
  const cur = { ...partes[i].fn(b) };
  const t = interpolate(b - partes[i].de, [0, 0.45], [0, 1], ease);
  if (i > 0 && t < 1) {
    const prev = partes[i - 1].fn(partes[i].de - 0.001);
    (Object.keys(cur) as (keyof Pose)[]).forEach((k) => { if (k !== "squash") cur[k] = prev[k] + (cur[k] - prev[k]) * t; });
  }
  cur.mouth = Math.max(cur.mouth, 0.12 + boca(b) * 0.88);
  const pisca = f % 97;
  cur.blink = pisca < 7 ? 1 - Math.abs(pisca - 3.5) / 3.5 : 0;
  return cur;
};

const respingos: { b: number; x: number; n: number; v: number }[] = [
  { b: 5, x: -170, n: 7, v: 10 }, { b: 6, x: 0, n: 12, v: 15 },
  ...REFROES.flatMap((r) => [
    ...[0, 1, 2, 3, 4].map((k) => ({ b: r + k, x: k % 2 ? 62 : -62, n: 8, v: 12 })),
    { b: r + 5, x: 0, n: 10, v: 14 }, { b: r + 6, x: 0, n: 12, v: 16 }, { b: r + 7, x: 0, n: 18, v: 21 }, { b: r + 14, x: 0, n: 24, v: 24 },
  ]),
  ...[84, 85, 86].map((b) => ({ b, x: b % 2 ? 62 : -62, n: 13, v: 17 })),
];

const Chuva: React.FC<{ f: number; o: number }> = ({ f, o }) => (o <= 0 ? null : (
  <g opacity={o} stroke="#dff3ff" strokeWidth={6} strokeLinecap="round">
    {Array.from({ length: 70 }, (_, i) => {
      const v = 26 + ((i * 7) % 11);
      const y = ((i * 397 + f * v) % 1240) - 100;
      const x = ((i * 523) % 2060) - y * 0.12;
      return <line key={i} x1={x} y1={y} x2={x - 6} y2={y + 46} opacity={0.4 + ((i * 3) % 5) * 0.12} />;
    })}
  </g>
));

const Karaoke: React.FC<{ b: number }> = ({ b }) => {
  const ini = linhas.map((l, i) => Math.max(l.syl[0].b - 1.2, i ? linhas[i - 1].syl[linhas[i - 1].syl.length - 1].b + 0.75 : 0));
  let i = -1;
  while (i + 1 < linhas.length && b >= ini[i + 1]) i++;
  if (i < 0) return null;
  const pop = interpolate(b - ini[i], [0, 0.3], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <div style={{ position: "absolute", top: 34, width: "100%", textAlign: "center", fontFamily: "Baloo2", fontSize: 128, lineHeight: 1.15, opacity: pop, transform: `translateY(${(1 - pop) * 26}px)` }}>
      {linhas[i].syl.map((s, k) => {
        const d = b - s.b;
        const j = d >= 0 ? Math.exp(-d * 5) : 0;
        return (
          <span key={k} style={{ display: "inline-block", whiteSpace: "pre", color: d >= -0.04 ? "#ffd83d" : "#fff", WebkitTextStroke: "26px #7a2f57", paintOrder: "stroke fill", transform: `translateY(${-j * 16}px) scale(${1 + j * 0.12})` }}>{s.t}</span>
        );
      })}
    </div>
  );
};

const Titulo: React.FC<{ f: number }> = ({ f }) => {
  const { fps } = useVideoConfig();
  if (f > 96) return null;
  const s = spring({ frame: f - 4, fps, config: { damping: 11, stiffness: 150 } });
  return (
    <div style={{ position: "absolute", top: 60, width: "100%", textAlign: "center", fontFamily: "Baloo2", fontSize: 210, lineHeight: 1, color: "#ffd83d", WebkitTextStroke: "38px #7a2f57", paintOrder: "stroke fill", transform: `scale(${s}) rotate(-2deg)`, opacity: interpolate(f, [86, 96], [1, 0], clamp) }}>
      Pisa na Poça!
    </div>
  );
};

export const PisaNaPoca: React.FC = () => {
  const f = useCurrentFrame();
  useFonte();
  const b = f / BEAT;
  const p = poseAt(f);
  const chuva = interpolate(b, [21, 24], [1, 0], clamp);
  const sh = 1 - p.y / 420;
  // câmera: fecha no rosto para bater palma, abre para bater o pé
  const z = 1 + 0.38 * (interpolate(b, [71.5, 72.7], [0, 1], ease) - interpolate(b, [79, 80], [0, 1], ease)) + 0.04 * interpolate(b, [12, 23, 24], [0, 1, 0], clamp);
  const canta = boca(b);
  const amigo = (chega: number, lado: number) => {
    const t = interpolate(b, [chega, chega + 3], [0, 1], clamp);
    return { x: lado * (1250 - 710 * t), y: hop(b) * (t < 1 ? 80 : 26), s: hit(b) * 0.09, up: b >= 56 ? 0.35 + hop(b) * 0.65 : hop(b) * 0.5 };
  };
  const sapo = amigo(39, -1), pato = amigo(43, 1);
  const refrao = REFROES.some((r) => b >= r && b < r + 16);
  return (
    <AbsoluteFill style={{ backgroundColor: "#fff0c4" }}>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        <g transform={`translate(960 300) scale(${z}) translate(-960 -300)`}>
          <Cenario f={f * 0.5} arco={interpolate(b, [23.5, 27], [0, 1], ease)} />
          <rect x={-100} y={-100} width={2120} height={1280} fill="#4a6fa0" opacity={chuva * 0.5} />
          <Chuva f={f} o={chuva} />
          {b >= 39 && ([[sapo, Sapo, 915], [pato, Pato, 915]] as [ReturnType<typeof amigo>, typeof Sapo, number][]).map(([a, Bicho, y], i) => (
            <g key={i} transform={`translate(${960 + a.x} ${y})`}>
              <ellipse rx={130} ry={18} cy={4} fill="#1f5a34" opacity={0.3} />
              <g transform={`translate(0 ${-a.y})`}><Bicho s={a.s} up={a.up} boca={refrao || b >= 72 ? canta : 0.3} /></g>
            </g>
          ))}
          <ellipse cx={960 + p.x} cy={GROUND + 5} rx={170 * sh} ry={25 * sh} fill="#1d5a6b" opacity={0.34 * sh} />
          <g transform={`translate(960 ${GROUND}) scale(${TAM})`}>
            <Capivara p={p} happy={REFROES.some((r) => b >= r + 6.2 && b < r + 8) || REFROES.some((r) => b >= r + 13 && b < r + 15.5) || b >= FIM} />
          </g>
          {respingos.map((s, i) => (
            <g key={i} transform={`translate(${960 + s.x} ${GROUND + 8})`}><Splash t={f - s.b * BEAT} n={s.n} v={s.v} seed={i} /></g>
          ))}
        </g>
      </svg>
      <Titulo f={f} />
      <Karaoke b={b} />
      <Audio src={staticFile("pisa-na-poca.wav")} />
    </AbsoluteFill>
  );
};
