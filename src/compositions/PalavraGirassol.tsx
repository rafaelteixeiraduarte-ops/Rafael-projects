import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Boneco, calma, mix } from "./BonecoPalavra";
import { Texto, Versiculo, trava } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Story bíblico (Salmo 30:5): ele chora à noite num campo de girassóis caídos.
// A noite passa, o sol nasce e as flores se levantam com ele.

const CHAO = 1600;
const ESC = 1.45;

const Girassol: React.FC<{ h: number; abre: number; f: number; k: number; c: (a: string, b: string) => string }> = ({ h, abre, f, k, c }) => {
  const v = Math.sin(f / 24 + k) * 5;
  const px = 62 * (1 - abre) + v + 8 * abre;
  const py = -h + 62 * (1 - abre);
  const gira = 104 * (1 - abre) + v * 0.6;
  const tam = 0.62 + 0.38 * abre;
  const verde = c("#2b3a44", "#3d8a4a");
  return (
    <g>
      <path d={`M 0 0 C ${v * 0.3} ${-h * 0.5} ${v * 0.4} ${-h - 34 * (1 - abre)} ${px} ${py}`} stroke={verde} strokeWidth={13} strokeLinecap="round" fill="none" />
      <path d={`M 0 ${-h * 0.36} Q 34 ${-h * 0.5 + 30 * (1 - abre)} 66 ${-h * 0.4 + 46 * (1 - abre)} Q 34 ${-h * 0.26 + 14 * (1 - abre)} 0 ${-h * 0.36} Z`} fill={verde} />
      <path d={`M 0 ${-h * 0.54} Q -34 ${-h * 0.68 + 30 * (1 - abre)} -62 ${-h * 0.58 + 46 * (1 - abre)} Q -34 ${-h * 0.44 + 14 * (1 - abre)} 0 ${-h * 0.54} Z`} fill={verde} />
      <g transform={`translate(${px} ${py}) rotate(${gira}) scale(${tam})`}>
        {Array.from({ length: 14 }, (_, i) => (
          <path key={i} transform={`rotate(${(i / 14) * 360})`} d={`M -13 -28 Q -16 ${-54 - 14 * abre} 0 ${-58 - 20 * abre} Q 16 ${-54 - 14 * abre} 13 -28 Z`} fill={c("#6d6550", i % 2 ? "#ffc21f" : "#ffad14")} />
        ))}
        <circle r={36} fill={c("#2f2830", "#6b3a22")} />
        <circle r={23} fill={c("#3b323a", "#8a4e2b")} />
      </g>
    </g>
  );
};

const FUNDO = [-10, 120, 236, 372, 500, 628, 744, 872, 1000, 1110].map((x, i) => ({ x, h: 196 + ((i * 53) % 60), y: CHAO - 6 + (i % 2) * 12, e: 0.72 }));
const FRENTE = [{ x: 640, h: 290 }, { x: 830, h: 340 }, { x: 1000, h: 270 }];

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [230, 330, 420, 475], [0, 0.16, 0.42, 1], trava);
  const c = (a: string, b: string) => mistura(l, a, b);
  const zoom = interpolate(f, [0, 94, 150, 480, 590], [1.12, 1.16, 1, 1, 1.05], calma);
  const sol = interpolate(f, [312, 500], [0, 1], calma);
  const lua = interpolate(f, [90, 340], [0, 1], calma);

  const ergue = interpolate(f, [424, 450], [0, 1], calma);
  const abraca = interpolate(f, [470, 496], [0, 1], calma);
  const chora = interpolate(f, [0, 220, 300], [1, 1, 0], trava);
  const soluco = Math.max(0, Math.sin(f / 5)) * 2.4 * chora;
  const humor = interpolate(f, [0, 250, 350, 420, 460], [0, 0.03, 0.4, 0.75, 1], trava);
  const seca = interpolate(f, [292, 306, 326, 342], [0, 1, 1, 0], calma);

  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="ceuGi" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c("#171433", "#ffb347")} />
          <stop offset="0.5" stopColor={c("#2a2350", "#ffd27a")} />
          <stop offset="0.82" stopColor={c("#4a3a6c", "#fff3cf")} />
        </linearGradient>
        <radialGradient id="solGi">
          <stop offset="0" stopColor="#fffbe6" stopOpacity={0.95} />
          <stop offset="0.35" stopColor="#fff0b0" stopOpacity={0.5} />
          <stop offset="1" stopColor="#fff0b0" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ceuGi)" />
      {Array.from({ length: 36 }, (_, i) => (
        <circle key={i} cx={(i * 283 + 60) % 1080} cy={60 + ((i * 331) % 1240)} r={1.8 + (i % 3)} fill="#e9e6ff" opacity={interpolate(l, [0, 0.35], [0.6, 0], trava) * (0.7 + 0.3 * Math.sin(f / 13 + i))} />
      ))}
      <g transform={`translate(400 ${CHAO}) scale(${zoom}) translate(-400 ${-CHAO})`}>
        <g transform={`translate(${760 + 130 * lua} ${1080 + 430 * lua})`} opacity={interpolate(lua, [0.5, 1], [1, 0], trava)}>
          <path d="M 18 -62 A 64 64 0 1 0 62 24 A 52 52 0 0 1 18 -62 Z" fill="#efeaff" />
        </g>
        <circle cx={640} cy={1560 - 380 * sol} r={430} fill="url(#solGi)" opacity={sol} />
        <circle cx={640} cy={1560 - 380 * sol} r={112} fill="#fffdf0" opacity={interpolate(f, [312, 340], [0, 1], trava)} />
        <path d="M -300 1720 V 1450 Q 0 1370 330 1440 T 900 1420 T 1500 1440 V 1720 Z" fill={c("#2a2549", "#f0b560")} />
        <path d="M -300 1720 V 1520 Q 160 1460 520 1510 T 1500 1490 V 1720 Z" fill={c("#221f3e", "#a9b654")} />
        <rect x={-300} y={CHAO - 26} width={1800} height={900} fill={c("#1a1a30", "#6b9c45")} />
        {FUNDO.map((g, i) => (
          <g key={i} transform={`translate(${g.x} ${g.y}) scale(${g.e})`} opacity={0.96}>
            <Girassol h={g.h} k={i} f={f} c={c} abre={interpolate(f, [352 + (i % 5) * 9, 404 + (i % 5) * 9], [0, 1], calma)} />
          </g>
        ))}
        <path d={`M -300 2300 V ${CHAO + 10} Q 300 ${CHAO - 8} 700 ${CHAO + 12} T 1500 ${CHAO + 8} V 2300 Z`} fill={c("#15152a", "#4f8a3f")} />

        <Boneco
          x={300}
          y={CHAO + 44}
          esc={ESC}
          hy={-32 - 75 * ergue - soluco}
          pes={[mix(ergue, { x: 56, y: 0 }, { x: 12, y: 0 }), mix(ergue, { x: 42, y: 0 }, { x: -14, y: 0 })]}
          inclina={interpolate(f, [0, 220, 320, 424, 450, 496], [20, 20, 8, 6, 0, -5], calma) + Math.sin(f / 21) * 0.6}
          mao={mix(abraca, mix(ergue, { x: 54, y: -20 }, { x: 12, y: 13 }), { x: -52, y: -104 })}
          maoFundo={mix(abraca, mix(ergue, mix(seca, { x: 58, y: -24 }, { x: 40, y: -96 }), { x: 20, y: 12 }), { x: 62, y: -108 })}
          dobraFundo={1 - 1.7 * abraca}
          dobra={1 - 0.4 * abraca}
          calca={["#32375c", "#4a5288"]}
          sapato={["#3a2420", "#64402f"]}
          roupa={{ cor: c("#4c4a78", "#3d7fd6"), luz: c("#66639a", "#82b4f2"), manga: c("#3d3b64", "#2b63ad"), mangaFundo: c("#333155", "#225090") }}
          cabeca={{ f, humor, noite: 0.6 * (1 - l), lagrima: chora, giro: interpolate(f, [0, 220, 320, 450, 496], [16, 16, 2, -2, -10], calma) + soluco * 0.6, olharY: f < 250 ? 2 : 0, fechado: f > 500 }}
        />
        {FRENTE.map((g, i) => (
          <g key={i} transform={`translate(${g.x} ${CHAO + 60 + (i % 2) * 24})`}>
            <Girassol h={g.h} k={i * 2 + 1} f={f} c={c} abre={interpolate(f, [368 + i * 14, 424 + i * 14], [0, 1], calma)} />
          </g>
        ))}
      </g>
    </svg>
  );
};

export const PalavraGirassol: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#171433" }}>
    <Audio src={staticFile("palavra-girassol.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}>
      <Texto linhas={["Noite difícil?"]} dura={94} tamanho={140} claro modo="peso" />
    </Sequence>
    <Sequence from={96} durationInFrames={240}>
      <Versiculo dura={240} tamanho={110} grande={["“O choro pode", "persistir uma", "noite, mas de", "manhã irrompe", "a alegria.”"]} resto={[]} fonte="Salmo 30:5" quandoFonte={102} />
    </Sequence>
    <Sequence from={344} durationInFrames={92}>
      <Texto linhas={["Toda noite", "acaba."]} dura={92} tamanho={146} passo={6} claro />
    </Sequence>
    <Sequence from={452}>
      <Texto linhas={["Sua manhã", "vem vindo."]} dura={148} tamanho={142} passo={8} fica />
    </Sequence>
  </AbsoluteFill>
);
