import { AbsoluteFill, Audio, Easing, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Boneco, calma, mix } from "./BonecoPalavra";
import { FONTE, Texto, Versiculo, trava } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Story bíblico (Isaías 43:19): ele encara a última folha do ano. O vento leva
// a folha velha e o dia 1 aparece, junto com os fogos.

const CHAO = 1600;
const ESC = 1.45;
const SOLTA = 338;

const Folha: React.FC<{ topo: string; dia: string; cor: string; velha?: boolean }> = ({ topo, dia, cor, velha }) => (
  <g>
    <rect x={-170} y={0} width={340} height={390} rx={14} fill={velha ? "#cfc6b8" : "#fffaf0"} />
    <path d="M -170 92 V 14 Q -170 0 -156 0 H 156 Q 170 0 170 14 V 92 Z" fill={cor} />
    <text x={0} y={66} textAnchor="middle" fontFamily={FONTE} fontSize={52} fill="#fff7e8">{topo}</text>
    <text x={0} y={310} textAnchor="middle" fontFamily={FONTE} fontSize={226} fill={velha ? "#5d5650" : "#16284a"}>{dia}</text>
    {velha ? <path d="M 170 330 L 122 390 H 156 Q 170 390 170 376 Z" fill="#a89e8f" /> : null}
    {velha ? <path d="M -150 130 l 40 22 M 96 140 l 44 -16 M -140 350 l 30 -14" stroke="#b5ab9c" strokeWidth={4} strokeLinecap="round" /> : null}
  </g>
);

const FOGOS = [
  { x: 230, y: 960, em: 372, cor: "#ffd257", r: 175 },
  { x: 540, y: 880, em: 398, cor: "#ff7d6b", r: 180 },
  { x: 860, y: 930, em: 424, cor: "#7fe3d0", r: 165 },
  { x: 340, y: 890, em: 458, cor: "#ff9ed0", r: 180 },
  { x: 700, y: 900, em: 490, cor: "#ffd257", r: 185 },
  { x: 200, y: 950, em: 522, cor: "#7fe3d0", r: 165 },
  { x: 860, y: 890, em: 548, cor: "#ff7d6b", r: 175 },
  { x: 480, y: 890, em: 574, cor: "#ffd257", r: 185 },
];

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [140, 320, 380], [0, 0.4, 1], trava);
  const c = (a: string, b: string) => mistura(l, a, b);
  const zoom = interpolate(f, [0, 94, 150, 480, 590], [1.08, 1.12, 1, 1, 1.05], calma);

  const vento = interpolate(f, [200, SOLTA], [0, 1], trava);
  const levanta = Math.sin(f / 6) * 3 * vento;
  const t = Math.max(0, f - SOLTA);
  const voa = interpolate(t, [0, 62], [0, 1], { ...trava, easing: Easing.in(Easing.quad) });

  const vibra = interpolate(f, [SOLTA + 40, SOLTA + 58], [0, 1], calma);
  const pulo = f > 400 ? Math.abs(Math.sin((f - 400) / 9)) * 46 * interpolate(f, [400, 410, 500, 540], [0, 1, 1, 0], trava) : 0;
  const humor = interpolate(f, [0, 150, SOLTA - 10, SOLTA + 40], [0, 0.05, 0.42, 1], trava);
  const estica = pulo > 8 ? 1 : 0;

  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="ceuNo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c("#26282d", "#0f3b4c")} />
          <stop offset="0.8" stopColor={c("#4c4e55", "#1f7f86")} />
        </linearGradient>
        <radialGradient id="claraoN">
          <stop offset="0" stopColor="#fff1c4" stopOpacity={0.8} />
          <stop offset="1" stopColor="#fff1c4" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ceuNo)" />
      <g transform={`translate(520 ${CHAO}) scale(${zoom}) translate(-520 ${-CHAO})`}>
        {/* fogos */}
        {FOGOS.map((q, i) => {
          const s = f - q.em;
          if (s < -16 || s > 58) return null;
          if (s < 0) {
            const k = (s + 16) / 16;
            return <path key={i} d={`M ${q.x} ${1480 - (1480 - q.y) * k + 46} V ${1480 - (1480 - q.y) * k}`} stroke={q.cor} strokeWidth={6} strokeLinecap="round" opacity={0.8} />;
          }
          const e = 1 - (1 - Math.min(1, s / 34)) ** 3;
          const o = interpolate(s, [0, 26, 58], [1, 0.95, 0], trava);
          return (
            <g key={i} opacity={o} transform={`translate(${q.x} ${q.y + s * s * 0.012})`}>
              <circle r={q.r * 1.5} fill="url(#claraoN)" opacity={interpolate(s, [0, 5, 24], [0, 0.55, 0], trava)} />
              {Array.from({ length: 14 }, (_, j) => {
                const a = (j / 14) * Math.PI * 2 + i;
                const r = q.r * e * (j % 2 ? 1 : 0.72);
                const r0 = r * interpolate(s, [0, 40], [0.35, 0.86], trava);
                return (
                  <g key={j}>
                    <path d={`M ${Math.cos(a) * r0} ${Math.sin(a) * r0} L ${Math.cos(a) * r} ${Math.sin(a) * r}`} stroke={j % 2 ? q.cor : "#fff4d4"} strokeWidth={6} strokeLinecap="round" />
                  </g>
                );
              })}
            </g>
          );
        })}
        {/* cidade */}
        <path d="M -200 1700 V 1440 H -60 V 1390 H 40 V 1470 H 130 V 1420 H 210 V 1500 H 320 V 1440 H 420 V 1490 H 520 V 1410 H 610 V 1480 H 720 V 1430 H 860 V 1490 H 960 V 1400 H 1060 V 1460 H 1300 V 1700 Z" fill={c("#34363c", "#14505e")} />
        {Array.from({ length: 20 }, (_, i) => (
          <rect key={i} x={-20 + ((i * 211) % 1090)} y={1506 + ((i * 37) % 60)} width={14} height={18} rx={3} fill="#ffe09a" opacity={l * (0.55 + 0.35 * Math.sin(i * 3))} />
        ))}
        <rect x={-200} y={CHAO - 4} width={1500} height={900} fill={c("#232428", "#0c313f")} />
        <rect x={-200} y={CHAO - 4} width={1500} height={16} fill={c("#54565d", "#37a096")} />

        {/* calendário gigante */}
        <g transform={`translate(740 1212)`}>
          <path d="M -150 380 L -186 408 H 186 L 150 380 Z" fill={c("#3b3c42", "#b98242")} />
          <rect x={-184} y={-14} width={368} height={404} rx={18} fill={c("#3b3c42", "#d99a4e")} />
          <Folha topo="JANEIRO" dia="1" cor="#f2643d" />
          <circle cy={200} r={330} fill="url(#claraoN)" opacity={interpolate(f, [SOLTA + 6, SOLTA + 22, SOLTA + 70], [0, 0.7, 0], trava)} />
          <g
            opacity={interpolate(voa, [0.75, 1], [1, 0], trava)}
            transform={`translate(${voa * 420} ${-voa * 330 + Math.sin(t / 7) * 26 * Math.min(1, t / 10)}) rotate(${levanta + voa * 78} 0 0) skewX(${levanta * 1.4}) scale(${1 - 0.3 * voa} ${1 - 0.06 * vento * Math.abs(Math.sin(f / 6)) - 0.3 * voa})`}
          >
            <Folha topo="DEZEMBRO" dia="31" cor="#77706a" velha />
          </g>
          {[-96, 96].map((x) => (
            <g key={x}>
              <circle cx={x} cy={18} r={9} fill="#2b2c31" />
              <path d={`M ${x} 18 V -34`} stroke={c("#8d9098", "#e8edf2")} strokeWidth={10} strokeLinecap="round" />
            </g>
          ))}
        </g>
        {/* riscos do vento */}
        {[0, 1, 2].map((i) => {
          const k = ((f * 1.4 + i * 47) % 140) / 140;
          return <path key={i} d={`M ${-120 + 1000 * k} ${1250 + i * 96} q 60 -22 120 0 t 110 0`} stroke="#dfe7ea" strokeWidth={6} strokeLinecap="round" fill="none" opacity={Math.sin(k * Math.PI) * 0.45 * interpolate(f, [200, 230, SOLTA + 16, SOLTA + 40], [0, 1, 1, 0], trava)} />;
        })}

        <ellipse cx={300} cy={CHAO + 44} rx={92 - pulo * 0.7} ry={14 - pulo * 0.1} fill="#000" opacity={0.25} />
        <Boneco
          x={296}
          y={CHAO + 36 - pulo}
          esc={ESC}
          pes={[mix(estica, { x: 13, y: 0 }, { x: 16, y: 2 }), mix(estica, { x: -14, y: 0 }, { x: -20, y: -8 })]}
          inclina={interpolate(f, [0, 150, SOLTA, SOLTA + 44], [13, 10, 3, -3], calma) + Math.sin(f / 21) * 0.6}
          mao={mix(vibra, { x: 12, y: 13 }, { x: -46, y: -122 + Math.sin(f / 4) * 5 })}
          maoFundo={mix(vibra, { x: 20, y: 12 }, { x: 58, y: -118 + Math.sin(f / 4 + 1) * 5 })}
          dobra={1 - 0.4 * vibra}
          dobraFundo={1 - 1.7 * vibra}
          calca={["#34374a", "#4a4f6a"]}
          sapato={["#5a2f22", "#87472f"]}
          roupa={{ cor: c("#8b8982", "#f7efe0"), luz: c("#a9a79f", "#ffffff"), manga: c("#77756f", "#dcd0ba"), mangaFundo: c("#66645f", "#c5b89f") }}
          cabeca={{ f, humor, noite: 0.35 * (1 - l), giro: interpolate(f, [0, 130, 230, SOLTA, SOLTA + 44], [15, 15, 0, -6, -14], calma), olharY: f < 140 ? 2 : 0, fechado: f > 552 }}
        />
        {/* papel picado */}
        {Array.from({ length: 34 }, (_, i) => {
          const s = f - 372 - (i % 12) * 5;
          if (s < 0) return null;
          const y = 1040 + ((s * (3 + (i % 4) * 0.7) + i * 41) % 560);
          return <rect key={i} transform={`translate(${((i * 137) % 1060) + Math.sin(s / 11 + i) * 22} ${y}) rotate(${s * 6 + i * 30})`} x={-7} y={-4} width={14} height={8} rx={2} fill={["#ffd257", "#ff7d6b", "#7fe3d0", "#fff4d4"][i % 4]} opacity={interpolate(y, [1040, 1090, 1540, 1600], [0, 1, 1, 0], trava)} />;
        })}
      </g>
    </svg>
  );
};

export const PalavraNovo: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#26282d" }}>
    <Audio src={staticFile("palavra-novo.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}>
      <Texto linhas={["Ano difícil?"]} dura={94} tamanho={150} claro modo="peso" />
    </Sequence>
    <Sequence from={96} durationInFrames={236}>
      <Versiculo dura={236} tamanho={118} tamanhoResto={80} grande={["“Vejam, estou", "fazendo uma", "coisa nova!"]} resto={["Ela já está surgindo!”"]} fonte="Isaías 43:19" quandoFonte={104} />
    </Sequence>
    <Sequence from={344} durationInFrames={110}>
      <Texto linhas={["Vire", "a página."]} dura={110} tamanho={150} passo={7} claro />
    </Sequence>
    <Sequence from={460}>
      <Texto linhas={["Deus já está", "no ano novo."]} dura={140} tamanho={132} passo={7} claro fica />
    </Sequence>
  </AbsoluteFill>
);
