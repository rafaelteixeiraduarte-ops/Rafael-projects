import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Boneco, calma, mix } from "./BonecoPalavra";
import { Texto, Versiculo, trava } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Story bíblico (Salmo 139:14): de tanto olhar a vida dos outros, ele se vê
// pequeno e apagado no espelho. Com a Palavra, o reflexo volta ao tamanho certo.

const CHAO = 1590;
const ESC = 1.5;
const VIRA = 340;

// Fotos "perfeitas" dos outros
const FOTOS = [
  { x: 118, y: 1010, g: -9, d: "praia" },
  { x: 300, y: 1000, g: 6, d: "trofeu" },
  { x: 486, y: 1056, g: -5, d: "carro" },
  { x: 520, y: 1262, g: 8, d: "casa" },
];
const Foto: React.FC<{ d: string }> = ({ d }) => (
  <g>
    <rect x={-74} y={-84} width={148} height={172} rx={10} fill="#fdfbff" />
    <rect x={-62} y={-72} width={124} height={112} rx={5} fill={{ praia: "#8fd6ea", trofeu: "#f7a8b8", carro: "#ffd77a", casa: "#a9dfb0" }[d]} />
    {d === "praia" ? <path d="M -62 14 Q 0 -4 62 14 V 40 H -62 Z M 20 -50 a 13 13 0 1 0 0.1 0 M -30 12 Q -26 -20 -36 -44 M -36 -44 q -20 -6 -24 8 M -36 -44 q 18 -10 26 4" fill="#ffe9a8" stroke="#c98f4a" strokeWidth={4} strokeLinecap="round" /> : null}
    {d === "trofeu" ? <path d="M -22 -52 H 22 V -30 Q 20 -6 4 -4 V 12 H 18 V 24 H -18 V 12 H -4 V -4 Q -20 -6 -22 -30 Z M -22 -44 H -36 Q -34 -22 -18 -20 M 22 -44 H 36 Q 34 -22 18 -20" fill="#ffc93f" stroke="#d99a1d" strokeWidth={4} strokeLinejoin="round" /> : null}
    {d === "carro" ? <g><path d="M -48 14 V -8 Q -46 -14 -34 -16 L -20 -36 H 14 L 32 -16 Q 48 -14 48 0 V 14 Z" fill="#e2503f" /><path d="M -12 -30 H 10 L 20 -16 H -20 Z" fill="#fff" /><circle cx={-26} cy={14} r={12} fill="#33293f" /><circle cx={26} cy={14} r={12} fill="#33293f" /></g> : null}
    {d === "casa" ? <path d="M -40 26 V -16 L 0 -50 L 40 -16 V 26 H 12 V 0 H -12 V 26 Z" fill="#fff" stroke="#4f9a62" strokeWidth={5} strokeLinejoin="round" /> : null}
    <path d="M -50 58 c -7 -9 -18 0 -9 10 l 9 8 l 9 -8 c 9 -10 -2 -19 -9 -10 Z" fill="#e8506a" />
    <path d="M -28 64 H 34" stroke="#d9d2e3" strokeWidth={8} strokeLinecap="round" />
  </g>
);

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [150, 320, 448, 500], [0, 0.3, 0.46, 1], trava);
  const c = (a: string, b: string) => mistura(l, a, b);
  const zoom = interpolate(f, [0, 94, 150, 600], [1.03, 1.06, 1, 1], calma);
  const cresce = interpolate(f, [VIRA, VIRA + 70], [0, 1], { ...trava, easing: calma.easing });
  const abre = interpolate(f, [470, 500], [0, 1], calma);
  const humor = interpolate(f, [0, 150, 310, VIRA + 40, VIRA + 90], [0, 0.04, 0.38, 0.62, 1], trava);
  const guarda = interpolate(f, [280, 310], [0, 1], calma);
  const larga = 0.55 + 0.45 * cresce;

  const giro = interpolate(f, [0, 110, 170, 300, VIRA, 480], [14, 14, -6, -4, 0, -4], calma);
  const comum = {
    pes: [{ x: 13, y: 0 }, { x: -15, y: 0 }] as [{ x: number; y: number }, { x: number; y: number }],
    inclina: interpolate(f, [0, 160, 330, 470], [9, 5, 2, -2], calma) + Math.sin(f / 21) * 0.6,
    mao: mix(abre, mix(guarda, { x: 44, y: -22 }, { x: 12, y: 12 }), { x: 24, y: -14 }),
    maoFundo: mix(abre, mix(guarda, { x: 52, y: -26 }, { x: 20, y: 12 }), { x: 60, y: -112 + Math.sin(f / 5) * 6 * abre }),
    dobra: 1 + 0.5 * abre,
    dobraFundo: 1 - 1.7 * abre,
  };
  const fechado = f > 548;

  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="paredeE" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c("#3a3547", "#a88be8")} />
          <stop offset="0.8" stopColor={c("#5d566c", "#d9c8fa")} />
        </linearGradient>
        <linearGradient id="vidroE" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={c("#6f7180", "#fff6d6")} />
          <stop offset="1" stopColor={c("#4d4e5e", "#ffe39c")} />
        </linearGradient>
        <radialGradient id="brilhoE">
          <stop offset="0" stopColor="#ffe9a6" stopOpacity={0.9} />
          <stop offset="1" stopColor="#ffe9a6" stopOpacity={0} />
        </radialGradient>
        <clipPath id="moldura">
          <rect x={654} y={1048} width={316} height={516} rx={150} />
        </clipPath>
      </defs>
      <rect width={1080} height={1920} fill="url(#paredeE)" />
      <g transform={`translate(400 ${CHAO}) scale(${zoom}) translate(-400 ${-CHAO})`}>
        <circle cx={812} cy={1300} r={480} fill="url(#brilhoE)" opacity={l * 0.85} />
        <rect x={-200} y={CHAO - 26} width={1500} height={26} fill={c("#6b647b", "#f3ebff")} />
        <rect x={-200} y={CHAO} width={1500} height={700} fill={c("#292533", "#7a5cc0")} />
        <ellipse cx={330} cy={CHAO + 64} rx={300} ry={46} fill={c("#383244", "#ffd76a")} />
        <ellipse cx={330} cy={CHAO + 64} rx={236} ry={33} fill={c("#403a4d", "#ffe7a3")} />

        {/* espelho */}
        <path d={`M 690 ${CHAO + 30} L 720 1500 M 934 ${CHAO + 30} L 904 1500`} stroke={c("#4d4452", "#e0a02f")} strokeWidth={18} strokeLinecap="round" />
        <rect x={634} y={1028} width={356} height={556} rx={170} fill={c("#6a5d58", "#f7bd3f")} />
        <rect x={654} y={1048} width={316} height={516} rx={150} fill="url(#vidroE)" />
        <g clipPath="url(#moldura)">
          <g transform={`translate(812 1550) scale(${larga} ${larga})`} opacity={0.6 + 0.4 * cresce}>
            <Boneco
              x={0}
              y={0}
              esc={ESC * 1.02}
              lado={-1}
              {...comum}
              calca={[c("#4a4a58", "#34406b"), c("#575766", "#475893")]}
              sapato={[c("#3a3640", "#4a2c20"), c("#4a4550", "#6b3f2b")]}
              roupa={{ cor: c("#6d6a78", "#2ba58f"), luz: c("#84818f", "#68d0b6"), manga: c("#5f5c69", "#218473"), mangaFundo: c("#54515d", "#1b6f61") }}
              cabeca={{ f, humor, noite: 1 - l, giro, fechado }}
            />
          </g>
          <path d="M 640 1300 L 840 1030 H 900 L 640 1390 Z" fill="#fff" opacity={0.13} />
        </g>
        {/* brilhos da moldura */}
        {[[646, 1090], [996, 1190], [660, 1500], [968, 1040]].map(([x, y], i) => {
          const s = interpolate(f, [400 + i * 14, 418 + i * 14], [0, 1], calma) * (0.8 + 0.25 * Math.sin(f / 9 + i * 2));
          return <path key={x} transform={`translate(${x} ${y}) scale(${s})`} d="M 0 -30 Q 4 -4 30 0 Q 4 4 0 30 Q -4 4 -30 0 Q -4 -4 0 -30 Z" fill="#fffdf2" />;
        })}

        <Boneco
          x={300}
          y={CHAO + 40}
          esc={ESC}
          {...comum}
          calca={["#34406b", "#475893"]}
          sapato={["#4a2c20", "#6b3f2b"]}
          roupa={{ cor: c("#4b8078", "#2ba58f"), luz: c("#6fa399", "#68d0b6"), manga: c("#3d6a63", "#218473"), mangaFundo: c("#335a54", "#1b6f61") }}
          cabeca={{ f, humor, noite: 0.35 * (1 - l), giro, olharY: f < 120 ? 2 : 0, fechado }}
        />
        {/* celular */}
        <g opacity={1 - guarda} transform={`translate(${300 + 66 * ESC} ${CHAO + 40 - 142 * ESC}) rotate(16)`}>
          <rect x={-19} y={-36} width={38} height={70} rx={8} fill="#17141f" />
          <rect x={-14} y={-30} width={28} height={56} rx={3} fill="#cfe3ff" />
        </g>
        {/* fotos dos outros, que caem quando ele para de olhar */}
        {FOTOS.map((p, i) => {
          const q = 268 + i * 10;
          const t = Math.max(0, f - q);
          return (
            <g key={p.d} transform={`translate(${p.x + t * (i - 1.4) * 1.2} ${p.y + Math.sin(f / 19 + i * 1.7) * 9 + t * t * 0.55}) rotate(${p.g + Math.sin(f / 23 + i) * 2 + t * (i % 2 ? 1.6 : -1.6)}) scale(0.92)`} opacity={interpolate(t, [18, 34], [1, 0], trava)}>
              <Foto d={p.d} />
            </g>
          );
        })}
      </g>
    </svg>
  );
};

export const PalavraEspelho: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#3a3547" }}>
    <Audio src={staticFile("palavra-espelho.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}>
      <Texto linhas={["Vive se", "comparando?"]} dura={94} tamanho={126} claro modo="peso" />
    </Sequence>
    <Sequence from={96} durationInFrames={246}>
      <Versiculo dura={246} tamanho={100} grande={["“Eu te louvo", "porque me fizeste", "de modo especial", "e admirável.”"]} resto={[]} fonte="Salmo 139:14" quandoFonte={100} />
    </Sequence>
    <Sequence from={348} durationInFrames={108}>
      <Texto linhas={["Você não", "é cópia", "de ninguém."]} dura={108} tamanho={132} passo={5} claro />
    </Sequence>
    <Sequence from={462}>
      <Texto linhas={["Você é", "obra de", "Deus."]} dura={138} tamanho={146} passo={7} fica />
    </Sequence>
  </AbsoluteFill>
);
