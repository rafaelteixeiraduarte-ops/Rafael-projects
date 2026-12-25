import { AbsoluteFill, Audio, Easing, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Boneco, calma, mix } from "./BonecoPalavra";
import { Texto, Versiculo, trava } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Story bíblico (1 Pedro 5:7): a cabeça é um novelo de preocupações. Ele puxa o
// fio, solta para o alto, e o novelo vira linha de pipa.

const CHAO = 1600;
const ESC = 1.5;
const PUXA = 330;
const SOLTA = 372;
const NO = { x: 318, y: 1112 };
const N = 190;

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [130, 310, 360, 430], [0, 0.28, 0.75, 1], trava);
  const c = (a: string, b: string) => mistura(l, a, b);
  const zoom = interpolate(f, [0, 94, 150, 600], [1.08, 1.12, 1, 1], calma);

  const pega = interpolate(f, [PUXA - 22, PUXA, SOLTA - 4], [0, 1, 1], calma);
  const lanca = interpolate(f, [SOLTA - 4, SOLTA + 14], [0, 1], calma);
  const mao = mix(lanca, { x: 14, y: 12 }, { x: 66, y: -92 + Math.sin(f / 13) * 4 });
  const humor = interpolate(f, [0, 130, 300, SOLTA, SOLTA + 40], [0, 0.04, 0.35, 0.5, 1], trava);
  const xB = 300;
  const quadril = { x: xB, y: CHAO - 114 * ESC };
  const maoMundo = { x: quadril.x + mao.x * ESC, y: quadril.y + mao.y * ESC };

  // pipa
  const sobe = interpolate(f, [SOLTA, SOLTA + 88], [0, 1], { ...trava, easing: Easing.bezier(0.3, 0.1, 0.2, 1) });
  const px = NO.x + 70 + (824 - NO.x - 70) * sobe + Math.sin(f / 24) * 20 * sobe;
  const py = NO.y + (1092 - NO.y) * sobe - Math.sin(sobe * Math.PI) * 40 + Math.cos(f / 17) * 14 * sobe;
  const pg = 24 + Math.sin(f / 15) * 6;

  // um fio só: novelo -> linha esticada
  const agita = interpolate(f, [0, 300], [1, 0.55], trava);
  const pts = Array.from({ length: N }, (_, i) => {
    const u = i / (N - 1);
    const a = u * 78;
    const r = 0.62 + 0.38 * Math.sin(u * 21 + 1);
    const nx = NO.x + Math.cos(a * 1.0 + f * 0.03 * agita) * 128 * r + Math.sin(a * 2.7) * 14;
    const ny = NO.y + Math.sin(a * 1.31 + f * 0.043 * agita) * 88 * r + Math.cos(a * 1.9) * 12;
    const lx = maoMundo.x + (px - maoMundo.x) * u;
    const ly = maoMundo.y + (py - maoMundo.y) * u + Math.sin(u * Math.PI) * 70;
    const t = interpolate(f, [SOLTA + (1 - u) * 34, SOLTA + 36 + (1 - u) * 34], [0, 1], calma);
    return [nx + (lx - nx) * t, ny + (ly - ny) * t];
  });
  let fio = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < N - 1; i++) fio += ` Q ${pts[i][0]} ${pts[i][1]} ${(pts[i][0] + pts[i + 1][0]) / 2} ${(pts[i][1] + pts[i + 1][1]) / 2}`;
  const fino = interpolate(f, [SOLTA, SOLTA + 60], [0, 1], trava);

  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="ceuPi" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c("#4b4a4d", "#8fd0ec")} />
          <stop offset="0.72" stopColor={c("#8b8680", "#fdf3cf")} />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ceuPi)" />
      <g transform={`translate(300 ${CHAO}) scale(${zoom}) translate(-300 ${-CHAO})`}>
        {[[180, 1330, 0.9], [900, 1300, 1.1]].map(([x, y, e], i) => (
          <path key={x} transform={`translate(${x + f * 0.22 - i * 60} ${y}) scale(${e})`} d="M -110 24 C -144 20 -138 -20 -98 -16 C -90 -52 -36 -60 -18 -32 C 10 -62 66 -48 64 -14 C 106 -22 126 20 92 24 Z" fill={c("#9a958f", "#ffffff")} opacity={0.35 + 0.6 * l} />
        ))}
        <path d="M -200 2200 V 1540 Q 80 1450 380 1520 T 900 1490 T 1300 1530 V 2200 Z" fill={c("#6d6a64", "#a9d58c")} />
        {/* casinhas ao longe */}
        {[[720, 1462, "#ff9d76"], [806, 1454, "#ffd36b"], [884, 1452, "#7cc4d8"]].map(([x, y, k], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <rect x={-28} y={0} width={56} height={52} fill={c("#8a857e", "#fff7e6")} />
            <path d="M -38 4 L 0 -32 L 38 4 Z" fill={c("#5d5a56", k as string)} />
            <rect x={-8} y={20} width={16} height={32} fill={c("#5d5a56", "#a86a4c")} />
          </g>
        ))}
        <path d={`M -200 2300 V ${CHAO - 6} Q 200 ${CHAO - 24} 560 ${CHAO + 6} T 1300 ${CHAO + 20} V 2300 Z`} fill={c("#55534f", "#6dba66")} />
        {Array.from({ length: 16 }, (_, i) => {
          const x = 30 + ((i * 173) % 1040);
          const y = CHAO + 50 + ((i * 97) % 240);
          const v = Math.sin(f / 14 + i) * 5 * (0.3 + l);
          return <path key={i} d={`M ${x - 9} ${y} Q ${x - 10 + v} ${y - 14} ${x - 14 + v} ${y - 26} M ${x} ${y} Q ${x + v} ${y - 18} ${x + 2 + v} ${y - 34} M ${x + 9} ${y} Q ${x + 10 + v} ${y - 12} ${x + 16 + v} ${y - 24}`} stroke={c("#474541", "#4d9a50")} strokeWidth={5} strokeLinecap="round" fill="none" />;
        })}

        {/* pipa e rabiola */}
        <g opacity={interpolate(f, [SOLTA + 2, SOLTA + 14], [0, 1], trava)} transform={`translate(${px} ${py}) scale(${interpolate(f, [SOLTA + 2, SOLTA + 40], [0.2, 1], calma)})`}>
          <path d={`M -28 78 C ${-40 + Math.sin(f / 8) * 16} 130 ${-6 + Math.sin(f / 8 + 1) * 20} 170 ${-36 + Math.sin(f / 8 + 2) * 26} 236`} stroke="#23395d" strokeWidth={4} fill="none" strokeLinecap="round" />
          {[0.3, 0.6, 0.92].map((u, i) => (
            <path key={u} transform={`translate(${-28 + Math.sin(f / 8 + u * 2) * 18 * u - 4} ${78 + 158 * u}) rotate(${Math.sin(f / 6 + i) * 24})`} d="M 0 0 L -20 -11 L -20 11 Z M 0 0 L 20 -11 L 20 11 Z" fill={["#ffcf4a", "#3aa0b8", "#f2643d"][i]} />
          ))}
          <g transform={`rotate(${pg})`}>
            <path d="M 0 -96 L 66 -14 L 0 90 L -66 -14 Z" fill="#f2643d" />
            <path d="M 0 -96 L 66 -14 L 0 -14 Z M -66 -14 L 0 -14 L 0 90 Z" fill="#ffcf4a" />
            <path d="M 0 -96 V 90 M -66 -14 H 66" stroke="#b8401f" strokeWidth={4} />
          </g>
        </g>

        <Boneco
          x={xB}
          y={CHAO}
          esc={ESC}
          pes={[{ x: 12, y: 0 }, { x: -14, y: 0 }]}
          inclina={interpolate(f, [0, 200, PUXA, SOLTA, SOLTA + 16], [9, 5, 1, -2, -4], calma) + Math.sin(f / 21) * 0.6}
          mao={mao}
          maoFundo={mix(lanca, mix(pega, { x: 22, y: 10 }, { x: 54, y: -120 }), { x: 58, y: -70 + Math.sin(f / 13 + 1) * 4 })}
          dobraFundo={1 - 1.7 * pega * (1 - lanca)}
          calca={["#3b4a6b", "#50648e"]}
          sapato={["#4a2f28", "#6e4537"]}
          roupa={{ cor: c("#a86a55", "#f08a5b"), luz: c("#c48a72", "#ffb98c"), manga: c("#8f5744", "#d96f42"), mangaFundo: c("#7b4a3a", "#bd5c34") }}
          cabeca={{ f, humor, noite: 0.35 * (1 - l), suor: f < 210, giro: interpolate(f, [0, 130, 210, PUXA, SOLTA + 40], [12, 12, -14, -22, -16], calma), olharY: f < 130 ? 1.5 : -2, fechado: f > 546 }}
        />

        {/* o fio dos pensamentos */}
        <path d={fio} stroke={mistura(fino, c("#1f1d22", "#1f1d22"), "#23395d")} strokeWidth={8 - 4.5 * fino} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    </svg>
  );
};

export const PalavraPipa: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#4b4a4d" }}>
    <Audio src={staticFile("palavra-pipa.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}>
      <Texto linhas={["A cabeça", "não para?"]} dura={94} tamanho={150} claro modo="peso" />
    </Sequence>
    <Sequence from={96} durationInFrames={246}>
      <Versiculo dura={246} tamanho={112} tamanhoResto={74} grande={["“Lancem sobre", "ele toda a sua", "ansiedade,"]} resto={["porque ele tem", "cuidado de vocês.”"]} fonte="1 Pedro 5:7" quandoFonte={132} />
    </Sequence>
    <Sequence from={350} durationInFrames={106}>
      <Texto linhas={["Conte", "tudo a Ele."]} dura={106} tamanho={146} passo={6} />
    </Sequence>
    <Sequence from={462}>
      <Texto linhas={["Solte.", "Deus cuida", "de você."]} dura={138} tamanho={140} passo={7} fica />
    </Sequence>
  </AbsoluteFill>
);
