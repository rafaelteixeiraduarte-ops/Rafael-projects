import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Boneco, calma, mix } from "./BonecoPalavra";
import { Texto, Versiculo, trava } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Story bíblico (2 Coríntios 5:7): na neblina ele não vê o caminho. Só quando
// dá o passo é que a próxima pedra aparece.

const CHAO = 1500;
const ESC = 1.4;
const INICIO = 344;
const RITMO = 31; // quadros por passo
const PEDRAS = [352, 474, 596, 718];
const PARADAS = [212, ...PEDRAS, 846];

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [INICIO, 500], [0, 1], calma);
  const c = (a: string, b: string) => mistura(l, a, b);
  const zoom = interpolate(f, [0, 94, 150, 500, 590], [1.16, 1.2, 1, 1, 1.05], calma);
  const foco = interpolate(f, [94, 150, 500, 590], [230, 540, 540, 860], calma);

  const total = Math.max(0, Math.min((f - INICIO) / RITMO, PARADAS.length - 1));
  const n = Math.min(Math.floor(total), PARADAS.length - 2);
  const k = interpolate(total - n, [0.12, 0.88], [0, 1], calma);
  const x = PARADAS[n] + (PARADAS[n + 1] - PARADAS[n]) * k;
  const noAr = Math.sin(k * Math.PI);
  const andando = total > 0 && total < PARADAS.length - 1;
  const afunda = (i: number) => {
    const s = f - (INICIO + (i + 0.86) * RITMO);
    return s > 0 ? 12 * Math.exp(-s / 9) * Math.sin(s / 3.2) : 0;
  };
  const y = CHAO - noAr * 44;

  const humor = interpolate(f, [0, 150, 320, INICIO + 40, 480, 505], [0, 0.05, 0.4, 0.6, 0.8, 1], trava);
  const ensaia = interpolate(f, [296, 326, INICIO], [0, 1, 0], calma);
  const abre = interpolate(f, [506, 532], [0, 1], calma);
  const equil = andando ? 1 : 0;

  const neblina = (yy: number, v: number, o: number, e: number, i: number) => (
    <path
      key={`${yy}${v}`}
      transform={`translate(${((f * v + i * 400) % 700) - 500} ${yy}) scale(${e})`}
      opacity={o}
      d="M 0 60 C -40 10 60 -30 130 0 C 170 -60 300 -60 350 -8 C 420 -50 540 -40 570 10 C 640 -30 760 -20 790 30 C 860 -10 980 0 1000 44 C 1080 10 1200 30 1200 70 C 1180 120 40 130 0 60 Z"
      fill={c("#a4b0bb", "#eefaf4")}
    />
  );

  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="ceuPs" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c("#46525f", "#2c6e62")} />
          <stop offset="0.45" stopColor={c("#5d6a77", "#4b9a80")} />
          <stop offset="0.8" stopColor={c("#87949f", "#d5efc9")} />
        </linearGradient>
        <linearGradient id="rioPs" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c("#6d7b88", "#58c0b4")} />
          <stop offset="1" stopColor={c("#46525f", "#1f7f83")} />
        </linearGradient>
        <filter id="nevoa" x="-20%" y="-60%" width="140%" height="220%">
          <feGaussianBlur stdDeviation={22} />
        </filter>
      </defs>
      <rect width={1080} height={1920} fill="url(#ceuPs)" />
      <g transform={`translate(${foco} ${CHAO}) scale(${zoom}) translate(${-foco} ${-CHAO})`}>
        <circle cx={600} cy={1210} r={92} fill="#fffbe0" opacity={l} />
        <path d="M -200 1700 V 1370 Q 100 1250 380 1350 T 840 1300 T 1400 1360 V 1700 Z" fill={c("#7b8893", "#8cc79a")} opacity={0.35 + 0.65 * l} />
        <path d="M -200 1700 V 1440 Q 260 1390 620 1440 T 1400 1420 V 1700 Z" fill={c("#74818d", "#5fae80")} opacity={0.35 + 0.65 * l} />
        <rect x={-300} y={CHAO + 6} width={1800} height={900} fill="url(#rioPs)" />
        {Array.from({ length: 14 }, (_, i) => (
          <path key={i} d={`M ${300 + ((i * 149) % 540) + Math.sin(f / 18 + i) * 14} ${CHAO + 70 + i * 27} h ${60 + (i % 3) * 26}`} stroke={c("#8c99a5", "#c8f2e6")} strokeWidth={6} strokeLinecap="round" opacity={0.6} />
        ))}

        {/* outra margem, com a casa */}
        <g opacity={interpolate(f, [INICIO + 20, 480], [0, 1], trava)}>
          <path d={`M 800 ${CHAO} H 1400 V 2300 H 850 Q 780 1800 822 1660 Q 770 1560 800 ${CHAO} Z`} fill="#9a6d47" />
          <path d={`M 792 ${CHAO - 8} H 1400 V ${CHAO + 22} H 820 Q 780 ${CHAO + 20} 792 ${CHAO - 8} Z`} fill="#5aa65f" />
          <path d="M 940 1500 V 1376 H 1100 V 1500 Z" fill="#fff4dc" />
          <path d="M 912 1384 L 1020 1286 L 1140 1384 Z" fill="#e0683f" />
          <rect x={966} y={1424} width={48} height={76} rx={5} fill="#8a5236" />
        </g>
        {/* margem de cá */}
        <path d={`M -400 ${CHAO} H 268 Q 300 1560 262 1650 Q 310 1790 250 2300 H -400 Z`} fill={c("#7a8590", "#9a6d47")} />
        <path d={`M -400 ${CHAO - 8} H 274 Q 286 ${CHAO + 20} 248 ${CHAO + 22} H -400 Z`} fill={c("#83919a", "#5aa65f")} />
        {[20, 74, 122].map((gx, i) => (
          <path key={gx} d={`M ${gx - 9} ${CHAO - 6} q ${-2 + Math.sin(f / 13 + i) * 4} -16 -7 -28 M ${gx} ${CHAO - 6} l ${Math.sin(f / 13 + i) * 4} -38 M ${gx + 9} ${CHAO - 6} q 2 -14 8 -24`} stroke={c("#56646a", "#3f8b4c")} strokeWidth={5} strokeLinecap="round" fill="none" />
        ))}

        {/* neblina de trás */}
        <g filter="url(#nevoa)" opacity={1 - 0.9 * l}>
          {neblina(1330, 0.9, 0.75, 1.3, 0)}
          {neblina(1440, -0.7, 0.8, 1.4, 1)}
        </g>

        {/* pedras que surgem a cada passo */}
        {PEDRAS.map((px, i) => {
          const s = interpolate(f, [INICIO + i * RITMO + 2, INICIO + i * RITMO + 17], [0, 1], calma);
          return s > 0 ? (
            <g key={px} transform={`translate(${px} ${CHAO + 8 + 90 * (1 - s) + afunda(i)})`} opacity={s}>
              <ellipse cy={46} rx={92} ry={15} fill="none" stroke="#e9fff6" strokeWidth={5} opacity={0.6} />
              <path d="M -52 6 Q -50 -10 -28 -12 L 30 -12 Q 52 -10 54 8 L 44 50 Q 0 62 -44 50 Z" fill="#7f8f86" />
              <path d="M -52 6 Q -50 -10 -28 -12 L 30 -12 Q 52 -10 54 8 Q 0 22 -52 6 Z" fill="#b9cbb9" />
            </g>
          ) : null;
        })}

        <Boneco
          x={x}
          y={y + (andando && n > 0 && k === 0 ? afunda(n - 1) : 0)}
          esc={ESC}
          pes={[
            mix(noAr, mix(ensaia, { x: 13, y: 0 }, { x: 40, y: -10 }), n % 2 ? { x: -26, y: 4 } : { x: 38, y: -8 }),
            mix(noAr, { x: -14, y: 0 }, n % 2 ? { x: 38, y: -8 } : { x: -26, y: 4 }),
          ]}
          inclina={interpolate(f, [0, 150, 300, INICIO, 500, 530], [9, 7, 2, 4, 3, -3], calma) + Math.sin(f / 21) * 0.6}
          mao={mix(abre, mix(equil, { x: 12, y: 13 }, { x: -44, y: -20 - 14 * noAr }), { x: 12, y: 13 })}
          maoFundo={mix(abre, mix(equil, { x: 20, y: 12 }, { x: 62, y: -34 - 14 * noAr }), { x: 58, y: -114 + Math.sin(f / 6) * 5 })}
          dobraFundo={1 - 1.7 * abre}
          calca={["#4d3b5e", "#6a5480"]}
          sapato={["#3c2720", "#5b3a2d"]}
          roupa={{ cor: c("#b98a3c", "#f3b233"), luz: c("#d1a961", "#ffd772"), manga: c("#a0762f", "#d4951f"), mangaFundo: c("#876326", "#b67d17") }}
          cabeca={{ f, humor, noite: 0.15 * (1 - l), suor: f < 150, giro: interpolate(f, [0, 130, 200, 300, INICIO, 500], [14, 14, -8, 4, 2, -8], calma), olharY: f < 140 ? 2 : f > 280 && f < INICIO + 90 ? 1.5 : 0, fechado: f > 550 }}
        />
        {/* neblina da frente */}
        <g filter="url(#nevoa)" opacity={1 - 0.95 * l}>
          <g transform={`translate(${300 + 500 * l} 0)`}>{neblina(1470, 0.5, 0.95, 1.2, 1)}</g>
          <g transform={`translate(${200 + 500 * l} 0)`}>{neblina(1590, -0.6, 0.85, 1.4, 2)}</g>
          {neblina(1720, 0.7, 0.6, 1.5, 0)}
        </g>
      </g>
    </svg>
  );
};

export const PalavraPasso: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#46525f" }}>
    <Audio src={staticFile("palavra-passo.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}>
      <Texto linhas={["Não enxerga", "o caminho?"]} dura={94} tamanho={134} claro modo="peso" />
    </Sequence>
    <Sequence from={96} durationInFrames={236}>
      <Versiculo dura={236} tamanho={108} grande={["“Porque vivemos", "por fé, e não", "pelo que vemos.”"]} resto={[]} fonte="2 Coríntios 5:7" quandoFonte={88} />
    </Sequence>
    <Sequence from={342} durationInFrames={122}>
      <Texto linhas={["Dê o passo.", "A pedra", "aparece."]} dura={122} tamanho={134} passo={8} claro />
    </Sequence>
    <Sequence from={470}>
      <Texto linhas={["Deus já vê", "o outro lado."]} dura={130} tamanho={132} passo={7} claro fica />
    </Sequence>
  </AbsoluteFill>
);
