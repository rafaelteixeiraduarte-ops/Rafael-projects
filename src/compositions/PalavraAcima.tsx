import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Boneco, calma, mix, passos } from "./BonecoPalavra";
import { FONTE, Texto, Versiculo, trava } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Story bíblico (Romanos 8:31): ele sobe a escadaria do morro à noite, com medo,
// inveja e dúvida na cola. Na laje, a luz desce: acima dele, só Deus.

const CHAO = 1600;
const ESC = 1.3;
const DX = 40;
const DY = 28;
const INC = DY / DX;
const TOPO = 1120;
const ALTO = -INC * TOPO;
const chao = (x: number) => (x < 0 ? 0 : x < TOPO ? -INC * x : ALTO);
const ESTOURA = 344;

const DEGRAUS = Array.from({ length: TOPO / DX }, (_, i) => `V ${-DY * (i + 1)} H ${DX * (i + 1)}`).join(" ");
const TINTAS = ["#c8553a", "#e8a33c", "#2f9c8c", "#e7dcc4", "#d9786a", "#4f86c4"];
const CASAS = Array.from({ length: 22 * 11 }, (_, n) => {
  const k = n % 22;
  const r = Math.floor(n / 22);
  return { x: -620 + k * 138, y: ALTO + 44 + r * 128, k, r, n };
}).filter((h) => h.y > Math.max(chao(h.x), chao(h.x + 138)) + 26 || h.x > TOPO - 20);

const SOMBRAS = [
  { t: "medo", dx: -205, dy: -330, de: 40, r: 74 },
  { t: "inveja", dx: 215, dy: -290, de: 64, r: 84 },
  { t: "dúvida", dx: -225, dy: -130, de: 88, r: 86 },
];

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [ESTOURA - 40, ESTOURA + 30, 470], [0, 0.45, 1], trava);
  const c = (a: string, b: string) => mistura(l, a, b);

  const wx = interpolate(f, [0, 432], [0, 1250], trava);
  const anda = interpolate(f, [424, 438], [1, 0], trava);
  const vence = interpolate(f, [440, 466], [0, 1], calma);
  const y = chao(wx);
  const ladeira = interpolate(wx, [0, 40, TOPO - 10, TOPO + 30], [0, 1, 1, 0], trava) * INC;
  const pes = passos(wx, ESC, 9 + 17 * anda).map((p) => ({ x: p.x, y: p.y - p.x * ladeira })) as [{ x: number; y: number }, { x: number; y: number }];
  const balanco = Math.sin((wx / (4 * 28 * ESC)) * 2 * Math.PI) * 26 * anda;
  const inc = interpolate(f, [0, 200, ESTOURA, ESTOURA + 24, 440, 466], [15, 15, 13, 7, 5, -4], calma);
  const zoom = interpolate(f, [0, 94, 140, 440, 500, 600], [1.12, 1.15, 1, 1, 0.9, 0.93], calma);
  const camX = wx;
  const tela = interpolate(f, [436, 500], [450, 540], calma);
  const camY = y;
  const peito = `translate(${wx} ${y + 6}) scale(${ESC}) translate(0 -114) rotate(${inc})`;

  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="ceuAc" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c("#07090c", "#05302b")} />
          <stop offset="0.5" stopColor={c("#0f1519", "#0f7462")} />
          <stop offset="0.86" stopColor={c("#1f2a2e", "#ffc94f")} />
        </linearGradient>
        <linearGradient id="feixeAc" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe9a8" stopOpacity={0} />
          <stop offset="0.45" stopColor="#ffe9a8" stopOpacity={0.12} />
          <stop offset="1" stopColor="#ffe9a8" stopOpacity={0.6} />
        </linearGradient>
        <radialGradient id="haloAc">
          <stop offset="0" stopColor="#ffe9a8" stopOpacity={0.6} />
          <stop offset="1" stopColor="#ffe9a8" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ceuAc)" />
      {Array.from({ length: 46 }, (_, i) => (
        <circle key={i} cx={(i * 211) % 1080} cy={(60 + ((i * 137) % 1200) - camY * 0.1) % 1300} r={2 + (i % 3)} fill="#fff3d0" opacity={(0.25 + 0.5 * l) * (0.6 + 0.4 * Math.sin(f / 12 + i * 2))} />
      ))}
      {/* morros e cidade lá embaixo */}
      <g transform={`translate(0 ${-camY * 0.16 - 60})`}>
        <path d="M -200 2600 V 1440 Q 40 1400 120 1300 Q 190 1190 270 1300 Q 330 1400 480 1410 T 760 1330 Q 900 1230 1010 1330 T 1300 1400 V 2600 Z" fill={c("#141c20", "#0d5a50")} />
      </g>
      <g transform={`translate(0 ${-camY * 0.2 - 60})`}>
        <path d="M -200 2600 V 1500 Q 300 1450 620 1500 T 1300 1480 V 2600 Z" fill={c("#10171a", "#0a443d")} />
        {Array.from({ length: 90 }, (_, i) => (
          <circle key={i} cx={(i * 173) % 1090} cy={1512 + ((i * 59) % 260)} r={2.5 + (i % 3)} fill={i % 4 ? "#ffd06a" : "#fff4d6"} opacity={0.35 + 0.45 * Math.abs(Math.sin(f / 25 + i))} />
        ))}
      </g>

      <g transform={`translate(${tela} ${CHAO}) scale(${zoom}) translate(${-camX} ${-camY})`}>
        {/* luz que desce sobre ele */}
        <path d={`M ${wx - 60} ${y - 1700} H ${wx + 60} L ${wx + 250} ${y + 10} H ${wx - 250} Z`} fill="url(#feixeAc)" style={{ filter: "blur(16px)" }} opacity={interpolate(f, [ESTOURA - 16, ESTOURA + 10], [0, 1], trava)} />
        <circle cx={wx} cy={y - 190} r={330} fill="url(#haloAc)" opacity={0.8 * vence} />

        {/* morro de casinhas */}
        <path d={`M -900 2200 V 0 H 0 L ${TOPO} ${ALTO} H 1900 V 2200 Z`} fill={c("#12181b", "#4a2b26")} />
        {CASAS.map((h) => {
          const tinta = TINTAS[(h.k * 5 + h.r * 3) % 6];
          const acesa = (h.k * 7 + h.r * 11) % 5 < 3;
          const j = 6 + ((h.n * 13) % 12);
          return (
            <g key={h.n} transform={`translate(${h.x} ${h.y})`}>
              <rect x={2} y={j} width={134} height={128 - j + 8} fill={mistura(0.2 + 0.72 * l, "#151b1f", tinta)} />
              <rect x={-3} y={j - 5} width={144} height={10} fill={mistura(0.2 + 0.6 * l, "#0e1316", "#8a5a48")} />
              <rect x={22} y={44} width={36} height={40} rx={3} fill={acesa ? "#ffcf6b" : c("#0c1114", "#33514e")} opacity={acesa ? 0.75 + 0.25 * Math.sin(h.n) : 1} />
              <path d="M 40 44 V 84 M 22 64 H 58" stroke={c("#12181b", "#5a3a30")} strokeWidth={3} />
              {h.n % 2 ? <rect x={82} y={56} width={32} height={78} rx={3} fill={c("#0c1114", "#5a3a30")} /> : <rect x={82} y={48} width={28} height={30} rx={3} fill={(h.n % 3) ? c("#0c1114", "#33514e") : "#ffb84d"} />}
            </g>
          );
        })}
        {/* escadaria */}
        <path d={`M -900 0 H 0 ${DEGRAUS} H ${TOPO} V ${ALTO + 40} L 0 44 H -900 Z`} fill={c("#2b3539", "#d8c7a4")} />
        <path d={`M -900 0 H 0 ${DEGRAUS}`} fill="none" stroke={c("#46545a", "#fff0cd")} strokeWidth={5} />
        {/* laje */}
        <rect x={TOPO - 6} y={ALTO} width={800} height={36} fill={c("#343f44", "#e6d5b0")} />
        <g transform={`translate(1460 ${ALTO})`}>
          <path d="M -56 0 L -48 -100 H 48 L 56 0 Z" fill={c("#1d3f5a", "#2f86d6")} />
          <rect x={-58} y={-116} width={116} height={20} rx={8} fill={c("#25506f", "#58a6ec")} />
        </g>
        <path d={`M 1360 ${ALTO} V ${ALTO - 210} M 1322 ${ALTO - 196} H 1398 M 1330 ${ALTO - 168} H 1390 M 1338 ${ALTO - 140} H 1382`} stroke={c("#46545a", "#5a3a30")} strokeWidth={6} strokeLinecap="round" />

        <ellipse cx={wx} cy={y + 6} rx={62} ry={9} fill="#05080a" opacity={0.35 * (1 - ladeira)} />
        <Boneco
          x={wx}
          y={y + 6}
          esc={ESC}
          pes={pes}
          inclina={inc}
          mao={mix(vence, { x: 12 + balanco, y: 13 - Math.abs(balanco) * 0.3 }, { x: -66, y: -92 })}
          maoFundo={mix(vence, { x: 20 - balanco, y: 12 - Math.abs(balanco) * 0.3 }, { x: 72, y: -96 })}
          dobra={1 - 1.5 * vence}
          dobraFundo={1 - 0.5 * vence}
          calca={["#3b4a58", "#566a7c"]}
          sapato={["#d9d2c4", "#ffffff"]}
          roupa={{ cor: c("#20262b", "#23292e"), luz: c("#3b454c", "#46525a"), manga: c("#2c353b", "#343e45"), mangaFundo: c("#161b1f", "#1a2024") }}
          cabeca={{ f, humor: interpolate(f, [0, 150, ESTOURA - 10, ESTOURA + 20], [0.18, 0.22, 0.35, 1], trava), noite: 0.2 * (1 - l), suor: f > 60 && f < 300, giro: interpolate(f, [0, 94, 130, 250, ESTOURA - 20, ESTOURA + 8, 436, 470], [-6, -6, 4, -8, -8, -24, -14, -26], calma), olharY: vence > 0.5 ? -1.5 : 0, fechado: f > 540 }}
        />
        {/* corrente com cruz */}
        <g transform={peito}>
          <path d="M -4 -60 Q 4 -34 11 -30 Q 20 -40 21 -60" stroke="#ffc83c" strokeWidth={4} fill="none" strokeLinecap="round" />
          <path d="M 11 -30 V -12 M 5 -24 H 17" stroke="#ffc83c" strokeWidth={5} strokeLinecap="round" />
        </g>

        {/* sombras na cola */}
        {SOMBRAS.map((s, i) => {
          const o = interpolate(f, [s.de, s.de + 34], [0, 1], calma) * (f < ESTOURA + i * 5 ? 1 : 0);
          const px = wx + s.dx + Math.sin(f / 13 + i * 2) * 14 - 60 * (1 - o);
          const py = y + s.dy + Math.cos(f / 11 + i) * 10;
          const t = interpolate(f, [ESTOURA + i * 5, ESTOURA + 26 + i * 5], [0, 1], trava);
          const ex = 1250 * ((ESTOURA + i * 5) / 432);
          return (
            <g key={s.t}>
              {o > 0 ? (
                <g transform={`translate(${px} ${py}) scale(${0.6 + 0.4 * o})`} opacity={o}>
                  {[0, 1, 2, 3, 4, 5, 6].map((j) => {
                    const a = (j / 7) * Math.PI * 2 + f / 40;
                    return <circle key={j} cx={Math.cos(a) * s.r * 0.72} cy={Math.sin(a) * s.r * 0.4} r={s.r * (0.42 + 0.06 * Math.sin(f / 8 + j))} fill="#040607" stroke="#c43c36" strokeWidth={3} />;
                  })}
                  <ellipse rx={s.r * 1.02} ry={s.r * 0.66} fill="#040607" />
                  <text y={15} textAnchor="middle" fontFamily={FONTE} fontSize={46} fill="#ff9a8c">{s.t}</text>
                </g>
              ) : null}
              {t > 0 && t < 1 ? Array.from({ length: 12 }, (_, j) => {
                const a = (j / 12) * Math.PI * 2 + i;
                const d = 40 + (150 + (j % 3) * 40) * t;
                return <circle key={j} cx={ex + s.dx + Math.cos(a) * d} cy={chao(ex) + s.dy + Math.sin(a) * d * 0.8} r={(j % 3) * 3 + 7} fill={j % 2 ? "#ffd06a" : "#fff4d6"} opacity={1 - t} />;
              }) : null}
            </g>
          );
        })}
        {/* fagulhas douradas na laje */}
        {Array.from({ length: 22 }, (_, i) => {
          const t = ((f + i * 23) % 100) / 100;
          return <circle key={i} cx={wx - 230 + ((i * 137) % 460)} cy={y - 10 - 620 * t} r={3 + (i % 3) * 1.5} fill="#ffe9a8" opacity={vence * Math.sin(t * Math.PI) * 0.9} />;
        })}
      </g>
    </svg>
  );
};

export const PalavraAcima: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#07090c" }}>
    <Audio src={staticFile("palavra-acima.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}>
      <Texto linhas={["Acima de mim,", "só Deus."]} dura={94} tamanho={116} claro modo="peso" />
    </Sequence>
    <Sequence from={96} durationInFrames={240}>
      <Versiculo dura={240} tamanho={126} grande={["“...Se Deus", "é por nós,", "quem será", "contra nós?”"]} resto={[]} fonte="Romanos 8:31" quandoFonte={86} />
    </Sequence>
    <Sequence from={346} durationInFrames={106}>
      <Texto linhas={["Nada disso", "te alcança."]} dura={106} tamanho={136} passo={7} claro />
    </Sequence>
    <Sequence from={462}>
      <Texto linhas={["Acima", "de mim,", "só Deus."]} dura={138} tamanho={156} passo={8} claro fica />
    </Sequence>
  </AbsoluteFill>
);
