import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Boneco, calma, mix, passos } from "./BonecoPalavra";
import { Texto, Versiculo, trava } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Story bíblico (Eclesiastes 4:10): ele caiu num buraco. O amigo chega, baixa
// uma escada e espera na borda com a mão estendida.

const CHAO = 1300;
const FUNDO = 1690;
const ESC = 1.3;
const DESCE = 318; // a escada desce
const LEVANTA = 366;
const SOBE = 398;
const SAI = 470;

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [120, 300, 440, 510], [0, 0.4, 0.5, 1], trava);
  const c = (a: string, b: string) => mistura(l, a, b);
  const zoom = interpolate(f, [0, 94, 150, 470, 560, 600], [1.1, 1.14, 1, 1, 1.12, 1.14], calma);
  const foco = interpolate(f, [94, 150, 460, 540], [640, 540, 540, 230], calma);

  // amigo
  const anda = interpolate(f, [150, 238], [0, 1], { ...trava });
  const recua = interpolate(f, [366, 398], [0, 1], calma);
  const xB = -150 + 415 * anda - 115 * recua;
  const espia = interpolate(f, [236, 262, 420, 470], [0, 1, 1, 0], calma);
  const baixa = interpolate(f, [DESCE - 22, DESCE, DESCE + 34, DESCE + 46], [0, 1, 1, 0], calma);
  const estende = interpolate(f, [430, 456], [0, 1], calma);

  // escada
  const cai = interpolate(f, [DESCE, DESCE + 34], [0, 1], calma);
  const topo = -480 + (CHAO - 66 + 480) * cai;

  // ele
  const ergue = interpolate(f, [LEVANTA, LEVANTA + 18], [0, 1], calma);
  const ate = interpolate(f, [LEVANTA + 12, SOBE], [0, 1], calma);
  const subida = interpolate(f, [SOBE, SAI], [0, 1], trava);
  const saida = interpolate(f, [SAI, SAI + 26], [0, 1], calma);
  const xEsc = 690 + (512 - 690) * ate;
  const xA = xEsc + (346 - xEsc) * saida;
  const yA = FUNDO + (CHAO + 44 - FUNDO) * subida - 44 * saida - Math.sin(saida * Math.PI) * 60;
  const escalando = Math.min(interpolate(f, [SOBE - 6, SOBE + 4], [0, 1], trava), 1 - saida);
  const g = Math.sin(subida * Math.PI * 7);
  const sentado = { x: 58, y: 0 };
  const parado = passos((1 - ate) * 178, ESC, interpolate(f, [LEVANTA + 14, LEVANTA + 20, SOBE - 6, SOBE], [9, 26, 26, 9], trava));
  const peA = mix(escalando, mix(ergue, sentado, parado[0]), { x: 20, y: -16 - 15 * g });
  const peB = mix(escalando, mix(ergue, { x: 44, y: 0 }, parado[1]), { x: 20, y: -16 + 15 * g });
  const humor = interpolate(f, [0, 236, 300, LEVANTA, SOBE + 30, SAI + 20], [0, 0.04, 0.4, 0.55, 0.75, 1], trava);
  const cumpr = interpolate(f, [SAI + 14, SAI + 34], [0, 1], calma);
  const balanca = Math.sin(Math.max(0, f - SAI - 34) / 3.4) * 5 * interpolate(f, [SAI + 34, SAI + 74], [1, 0], trava);
  const giroA = interpolate(f, [0, 200, 250, LEVANTA, SOBE, SAI, SAI + 26], [16, 16, -24, -24, -12, -12, -2], calma);

  const maoA = mix(cumpr, mix(escalando, mix(ergue, { x: 52, y: -10 }, { x: 14, y: 12 }), { x: 42, y: -78 + 18 * g }), { x: 73, y: -52 + balanca });
  const maoA2 = mix(escalando, mix(ergue, { x: 50, y: -16 }, { x: 22, y: 12 }), { x: 44, y: -78 - 18 * g });
  const feliz = f > 526;

  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="ceuA" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c("#26414a", "#3fa7b5")} />
          <stop offset="0.7" stopColor={c("#48646a", "#c9ecd9")} />
        </linearGradient>
        <linearGradient id="poco" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c("#3b2f33", "#a8653f")} />
          <stop offset="1" stopColor={c("#161115", "#5a3229")} />
        </linearGradient>
        <linearGradient id="raio" gradientUnits="userSpaceOnUse" x1="0" y1={CHAO} x2="0" y2={FUNDO}>
          <stop offset="0" stopColor="#ffe6ad" stopOpacity={0.55} />
          <stop offset="1" stopColor="#ffe6ad" stopOpacity={0.1} />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ceuA)" />
      <g transform={`translate(${foco} 1500) scale(${zoom}) translate(${-foco} -1500)`}>
        <circle cx={860} cy={1130 - 70 * l} r={74} fill="#fff1bf" opacity={interpolate(f, [260, 470], [0, 1], trava)} />
        <path d="M -200 1310 V 1230 Q 20 1130 240 1210 T 660 1200 T 1010 1190 T 1300 1220 V 1310 Z" fill={c("#35525a", "#84c79d")} />
        {/* terra em corte */}
        <rect x={-200} y={CHAO} width={1500} height={900} fill={c("#2b2126", "#7c4933")} />
        {[
          [60, 1450, 34], [170, 1590, 24], [260, 1420, 20], [120, 1770, 38], [300, 1700, 22], [930, 1440, 28], [1010, 1580, 36], [900, 1700, 22], [990, 1800, 28], [560, 1830, 30], [720, 1800, 20],
        ].map(([x, y, r], i) => (
          <path key={i} d={`M ${x - r} ${y} L ${x - r * 0.5} ${y - r * 0.7} L ${x + r * 0.6} ${y - r * 0.6} L ${x + r} ${y + r * 0.1} L ${x + r * 0.4} ${y + r * 0.6} L ${x - r * 0.6} ${y + r * 0.5} Z`} fill={c("#3a2e33", "#94603f")} />
        ))}
        {/* buraco */}
        <path d={`M 420 ${CHAO - 4} L 436 1400 L 424 1500 L 442 1610 L 434 ${FUNDO} Q 620 ${FUNDO + 14} 812 ${FUNDO} L 802 1600 L 822 1490 L 806 1390 L 826 ${CHAO - 4} Z`} fill="url(#poco)" />
        <path d={`M 420 ${CHAO - 4} L 436 1400 L 424 1500 L 442 1610 L 434 ${FUNDO} Q 620 ${FUNDO + 14} 812 ${FUNDO} L 802 1600 L 822 1490 L 806 1390 L 826 ${CHAO - 4} Z`} fill="url(#raio)" opacity={interpolate(f, [150, 300], [0.12, 1], trava)} />
        {/* grama */}
        {[
          `M -200 ${CHAO - 16} H 426 Q 436 ${CHAO + 14} 414 ${CHAO + 16} Q 350 ${CHAO + 32} 290 ${CHAO + 16} T 120 ${CHAO + 18} T -200 ${CHAO + 16} Z`,
          `M 1300 ${CHAO - 16} H 820 Q 810 ${CHAO + 14} 832 ${CHAO + 16} Q 890 ${CHAO + 32} 960 ${CHAO + 16} T 1300 ${CHAO + 18} Z`,
        ].map((d) => (
          <path key={d} d={d} fill={c("#3f6257", "#5fae72")} />
        ))}
        {[[902, 0], [956, 1], [1016, 2]].map(([x, i]) => {
          const b = interpolate(f, [420 + i * 14, 450 + i * 14], [0, 1], calma);
          return (
            <g key={x} transform={`translate(${x} ${CHAO - 14}) scale(${b})`}>
              <path d="M 0 0 Q 4 -22 0 -42" stroke="#3d8b57" strokeWidth={6} strokeLinecap="round" fill="none" />
              {[0, 72, 144, 216, 288].map((a) => (
                <ellipse key={a} transform={`translate(0 -48) rotate(${a + i * 20})`} cx={0} cy={-11} rx={7} ry={10} fill={i === 1 ? "#ffffff" : "#ff8f70"} />
              ))}
              <circle cy={-48} r={6} fill="#ffd15c" />
            </g>
          );
        })}

        {/* escada */}
        <g transform={`translate(0 ${topo})`} opacity={cai > 0 ? 1 : 0}>
          <path d={`M 436 0 V ${FUNDO - CHAO + 62} M 482 0 V ${FUNDO - CHAO + 62}`} stroke={c("#a9793f", "#e0a651")} strokeWidth={11} strokeLinecap="round" />
          {Array.from({ length: 10 }, (_, i) => (
            <path key={i} d={`M 436 ${24 + i * 45} H 482`} stroke={c("#8d6233", "#c98b3b")} strokeWidth={9} strokeLinecap="round" />
          ))}
        </g>

        <Boneco
          x={xA}
          y={yA}
          lado={-1}
          hy={-30 - 77 * ergue + Math.sin(f / 20) * (1 - ergue)}
          pes={[peA, peB]}
          inclina={interpolate(f, [0, 236, 280, LEVANTA + 18, SOBE], [16, 16, 6, 6, 2], calma)}
          mao={maoA}
          maoFundo={maoA2}
          calca={["#27395c", "#38507c"]}
          sapato={["#4a2c20", "#6b3f2b"]}
          roupa={{ cor: "#d8553f", luz: "#f08a68", manga: "#b8432f", mangaFundo: "#983626" }}
          cabeca={{ f, humor, noite: 0.75 * (1 - l), giro: giroA, olharY: f < 220 ? 2 : f < SAI ? -2 : 0, fechado: feliz }}
        />
        <Boneco
          x={xB}
          y={CHAO - 6}
          pes={passos(415 * anda - 115 * recua, ESC, interpolate(f, [150, 156, 230, 240, 366, 372, 392, 398], [9, 28, 28, 9, 9, 24, 24, 9], trava))}
          inclina={2 + 20 * espia}
          mao={mix(estende, mix(baixa, { x: 10, y: 14 }, { x: 74, y: -34 }), { x: 73, y: -54 + balanca })}
          maoFundo={mix(baixa, { x: 20, y: 12 }, { x: 76, y: -46 })}
          calca={["#4a4238", "#655a4b"]}
          sapato={["#2d2622", "#443832"]}
          roupa={{ cor: "#eab54a", luz: "#f8d584", manga: "#cf9732", mangaFundo: "#b07f28" }}
          cabeca={{ f: f + 20, humor: interpolate(f, [236, 258, 300, SOBE, SAI], [0.8, 0.35, 0.65, 0.8, 1], trava), noite: 0, penteado: "curto", tomPele: "moreno", giro: 14 * espia, olharY: 2 * espia, fechado: feliz }}
        />
      </g>
    </svg>
  );
};

export const PalavraAmigo: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#26414a" }}>
    <Audio src={staticFile("palavra-amigo.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}>
      <Texto linhas={["Caiu e não", "consegue", "levantar?"]} dura={94} tamanho={136} claro modo="peso" />
    </Sequence>
    <Sequence from={96} durationInFrames={236}>
      <Versiculo dura={236} tamanho={114} grande={["“Se um cair,", "o amigo pode", "ajudá-lo a", "levantar-se.”"]} resto={[]} fonte="Eclesiastes 4:10" quandoFonte={92} />
    </Sequence>
    <Sequence from={338} durationInFrames={122}>
      <Texto linhas={["Aceite ajuda.", "Isso não é", "fraqueza."]} dura={122} tamanho={126} passo={6} claro />
    </Sequence>
    <Sequence from={466}>
      <Texto linhas={["E hoje,", "levante", "alguém."]} dura={134} tamanho={140} passo={7} fica />
    </Sequence>
  </AbsoluteFill>
);
