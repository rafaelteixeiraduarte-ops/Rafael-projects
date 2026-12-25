import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Boneco, calma, mix } from "./BonecoPalavra";
import { Texto, Versiculo, trava } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Story bíblico (Mateus 6:26): no banco da praça, carteira vazia. Os passarinhos
// chegam, a mãe alimenta o ninho, e um deles pousa na mão dele.

const CHAO = 1610;
const ESC = 1.42;

const Passaro: React.FC<{ f: number; voa: number; cor: string; luz: string }> = ({ f, voa, cor, luz }) => {
  const asa = voa > 0.05 ? Math.sin(f * 1.1) * 52 * voa : 0;
  return (
    <g strokeLinecap="round">
      {voa < 0.5 ? <path d="M -4 20 V 34 M 7 20 V 34" stroke="#d98324" strokeWidth={4} /> : null}
      <path d="M -26 2 L -58 -6 L -54 10 L -24 12 Z" fill={cor} />
      <path d="M -30 4 C -26 -26 6 -24 14 -34 C 40 -44 48 -14 32 4 C 22 28 -20 28 -30 4 Z" fill={cor} />
      <path d="M 30 0 C 24 24 -6 28 -16 18 C 6 18 18 6 22 -8 Z" fill={luz} />
      <path d="M 40 -24 L 58 -17 L 40 -12 Z" fill="#ffb02e" />
      <circle cx={28} cy={-22} r={4.2} fill="#1c1a22" />
      <path transform={`rotate(${asa} 0 -4)`} d="M 6 -6 C -4 -22 -40 -20 -46 4 C -28 12 0 12 6 -6 Z" fill={cor} stroke={luz} strokeWidth={3} />
    </g>
  );
};

const CHEGAM = [
  { de: { x: 1200, y: 820 }, ate: { x: 604, y: 1392 }, t0: 176, t1: 226, lado: -1, cor: "#ff8a4c", luz: "#ffe0c2" },
  { de: { x: -120, y: 900 }, ate: { x: 118, y: 1392 }, t0: 210, t1: 262, lado: 1, cor: "#4a8df0", luz: "#d8e8ff" },
  { de: { x: -140, y: 1040 }, ate: { x: 196, y: 1392 }, t0: 226, t1: 280, lado: 1, cor: "#ffc531", luz: "#fff1c4" },
];

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [200, 340, 446, 486], [0, 0.26, 0.45, 1], trava);
  const c = (a: string, b: string) => mistura(l, a, b);
  const zoom = interpolate(f, [0, 94, 150, 460, 590], [1.1, 1.15, 1, 1, 1.07], calma);
  const guarda = interpolate(f, [214, 244], [0, 1], calma);
  const mao = interpolate(f, [372, 396], [0, 1], calma);
  const x0 = 380;
  const mae = interpolate(f, [250, 330], [0, 1], calma);
  const volta = interpolate(f, [410, 470], [0, 1], calma);
  const vaiMao = interpolate(f, [396, 424], [0, 1], calma);

  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="ceuPs" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c("#2f3a3d", "#7fe0c4")} />
          <stop offset="0.82" stopColor={c("#5f6d6b", "#fdfbdc")} />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ceuPs)" />
      <g transform={`translate(460 ${CHAO}) scale(${zoom}) translate(-460 ${-CHAO})`}>
        <circle cx={360} cy={1230 + 130 * (1 - l)} r={124} fill="#fffdf0" opacity={interpolate(l, [0.4, 1], [0, 1], trava)} />
        <path d="M -300 1760 V 1480 Q 40 1380 360 1480 T 960 1450 T 1500 1480 V 1760 Z" fill={c("#48544f", "#8fd49a")} />
        <rect x={-300} y={CHAO - 20} width={1800} height={900} fill={c("#39433f", "#f0cf8e")} />
        <path d={`M -300 ${CHAO + 130} Q 300 ${CHAO + 90} 1500 ${CHAO + 150} V 2400 H -300 Z`} fill={c("#323b38", "#74bf7c")} />
        {/* árvore com o ninho */}
        <path d={`M 900 ${CHAO + 20} C 940 1500 930 1330 960 1160 H 1040 C 1020 1330 1040 1500 1080 ${CHAO + 20} Z`} fill={c("#4a413b", "#96603f")} />
        <path d="M 970 1330 Q 880 1290 780 1296" stroke={c("#4a413b", "#96603f")} strokeWidth={30} strokeLinecap="round" fill="none" />
        {[[960, 1080, 130], [1070, 1140, 120], [860, 1130, 96], [1030, 1010, 100]].map(([x, y, r], i) => <circle key={i} cx={x + Math.sin(f / 40 + i) * 4} cy={y} r={r} fill={c(["#46534c", "#4c5a52", "#3f4b45", "#53625a"][i], ["#3fae72", "#4bbd80", "#349e66", "#66cf92"][i])} />)}
        {/* filhotes */}
        {[-26, 6, 36].map((dx, i) => {
          const abre = f > 300 && f < 430 ? Math.abs(Math.sin(f / 4 + i)) : 0.15;
          return (
            <g key={i} transform={`translate(${810 + dx} ${1262 - 8 * abre})`}>
              <circle r={17} fill={["#ff8a4c", "#ffc531", "#ff8a4c"][i]} />
              <circle cx={-6} cy={-3} r={2.6} fill="#1c1a22" />
              <path d={`M -10 -10 L ${-19} ${-25 - 3 * abre} L -2 -15 L ${6 * abre} ${-28} L 5 -12 Z`} fill="#ffb02e" />
            </g>
          );
        })}
        <path d="M 756 1262 H 870 Q 866 1312 813 1312 Q 760 1312 756 1262 Z" fill={c("#5f5246", "#b98149")} />
        <path d="M 764 1278 L 860 1270 M 770 1294 L 854 1290 M 780 1266 L 836 1306" stroke={c("#7a6b5b", "#e0ac6d")} strokeWidth={5} strokeLinecap="round" />

        {/* banco */}
        <g fill={c("#54483f", "#c4703f")}>
          <rect x={60} y={1424} width={600} height={26} rx={9} />
          <rect x={60} y={1466} width={600} height={26} rx={9} />
          <rect x={50} y={1540} width={620} height={26} rx={9} />
        </g>
        <path d={`M 110 1420 V ${CHAO + 40} M 610 1420 V ${CHAO + 40}`} stroke={c("#2c3331", "#3f5a55")} strokeWidth={16} strokeLinecap="round" />

        <Boneco
          x={x0 - 50}
          y={CHAO + 44}
          esc={ESC}
          hy={-68}
          pes={[{ x: 58, y: 0 }, { x: 44, y: 0 }]}
          inclina={interpolate(f, [0, 200, 250, 340, 460], [15, 15, 3, 2, -2], calma)}
          mao={mix(guarda, { x: 44, y: -40 }, { x: 40, y: -4 })}
          maoFundo={mix(mao, mix(guarda, { x: 64, y: -44 }, { x: 50, y: -2 }), { x: 80, y: -64 })}
          calca={["#3a3f63", "#525a8c"]}
          sapato={["#3a2420", "#64402f"]}
          roupa={{ cor: c("#74584f", "#f0574f"), luz: c("#95776c", "#ff9a8f"), manga: c("#624a42", "#cf3f3c"), mangaFundo: c("#523d37", "#a92f30") }}
          cabeca={{ f, humor: interpolate(f, [0, 200, 250, 340, 420], [0, 0.03, 0.45, 0.75, 1], trava), noite: 0.25 * (1 - l), suor: f < 180, giro: interpolate(f, [0, 200, 230, 290, 330, 396, 430], [18, 18, -8, -8, -14, -4, 2], calma), olharY: f < 200 ? 2 : f > 420 ? 0.5 : -1, fechado: f > 526 }}
        />
        {/* carteira vazia virada para baixo: cai uma moedinha */}
        <g opacity={1 - guarda} transform={`translate(${x0 + 58} ${CHAO - 118}) rotate(${Math.sin(f / 5) * 7})`}>
          <path d="M -44 -30 H 40 L 46 12 H 4 L 0 -4 L -4 12 H -50 Z" fill={c("#8a5a3a", "#a9683c")} stroke="#5d3b27" strokeWidth={5} strokeLinejoin="round" />
          <path d="M -34 -20 H 30" stroke="#c98d5c" strokeWidth={4} strokeDasharray="8 7" />
        </g>
        {f > 24 && f < 200 ? (() => {
          const t = ((f - 24) % 60) / 26;
          return t < 1.6 ? <path transform={`translate(${x0 + 58 + 24 * t} ${CHAO - 100 + 140 * Math.min(1, t * t)}) rotate(${t * 80}) scale(${1 - 0.3 * t})`} d="M 0 0 q -12 -10 0 -20 q 12 10 0 20" fill="#c9c2b4" opacity={interpolate(t, [0, 0.2, 1, 1.6], [0, 1, 1, 0], trava)} /> : null;
        })() : null}

        {/* passarinhos que pousam no banco */}
        {CHEGAM.map((p, i) => {
          const t = interpolate(f, [p.t0, p.t1], [0, 1], calma);
          const v = i === 0 ? vaiMao : 0;
          const m = { x: 448, y: 1412 };
          const x = p.de.x + (p.ate.x - p.de.x) * t + (m.x - p.ate.x) * v;
          const y = p.de.y + (p.ate.y - p.de.y) * t - Math.sin(t * Math.PI) * 70 + (m.y - p.ate.y) * v - Math.sin(v * Math.PI) * 80;
          const pousa = t >= 1 && (v === 0 || v === 1);
          const pulinho = pousa ? Math.max(0, Math.sin(f / 9 + i * 2)) ** 6 * 14 : 0;
          return f >= p.t0 ? <g key={i} transform={`translate(${x} ${y - pulinho}) scale(${p.lado * 1.12} 1.12)`}><Passaro f={f + i * 5} voa={pousa ? 0 : 1} cor={p.cor} luz={p.luz} /></g> : null;
        })}
        {/* mãe com a minhoca */}
        {f >= 250 ? (() => {
          const x = 1220 + (722 - 1220) * mae + (-160 - 722) * volta;
          const y = 940 + (1240 - 940) * mae - Math.sin(mae * Math.PI) * 60 + (1010 - 1240) * volta;
          return (
            <g transform={`translate(${x} ${y + (mae >= 1 && volta === 0 ? Math.sin(f / 5) * 5 : 0)}) scale(${(mae < 0.85 || volta > 0 ? -1 : 1) * 1.25} 1.25)`}>
              {f < 372 ? <path d="M 56 -16 q 8 8 2 16 q -6 8 4 14" stroke="#ff7f9a" strokeWidth={6} strokeLinecap="round" fill="none" /> : null}
              <Passaro f={f} voa={1} cor="#ff8a4c" luz="#ffe0c2" />
            </g>
          );
        })() : null}
        {/* notas de canto */}
        {[0, 1, 2, 3].map((i) => {
          const t = interpolate(f, [440 + i * 34, 510 + i * 34], [0, 1], trava);
          const o = [{ x: 160, y: 1330 }, { x: 500, y: 1360 }][i % 2];
          return t > 0 && t < 1 ? <g key={i} transform={`translate(${o.x + 50 * t + Math.sin(t * 7) * 14} ${o.y - 170 * t}) rotate(${Math.sin(t * 6) * 14})`} opacity={Math.sin(t * Math.PI)} fill="#1b3350"><ellipse cx={-8} cy={20} rx={13} ry={10} /><path d="M 3 20 V -26 Q 20 -18 22 -2" stroke="#1b3350" strokeWidth={5} fill="none" /></g> : null;
        })}
      </g>
    </svg>
  );
};

export const PalavraPassaros: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#2f3a3d" }}>
    <Audio src={staticFile("palavra-passaros.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}>
      <Texto linhas={["Medo de", "faltar?"]} dura={94} tamanho={152} claro modo="peso" />
    </Sequence>
    <Sequence from={96} durationInFrames={236}>
      <Versiculo dura={236} tamanho={122} tamanhoResto={76} grande={["“Observem as", "aves do céu..."]} resto={["Não têm vocês muito", "mais valor do que elas?”"]} fonte="Mateus 6:26" quandoFonte={112} />
    </Sequence>
    <Sequence from={340} durationInFrames={112}>
      <Texto linhas={["Deus alimenta", "cada uma."]} dura={112} tamanho={126} passo={7} claro />
    </Sequence>
    <Sequence from={464}>
      <Texto linhas={["E cuida", "de você."]} dura={136} tamanho={150} passo={8} fica />
    </Sequence>
  </AbsoluteFill>
);
