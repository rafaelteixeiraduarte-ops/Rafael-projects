import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Boneco, calma, mix, passos } from "./BonecoPalavra";
import { Texto, Versiculo, trava } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Story bíblico (Salmo 23:4): ele atravessa um vale escuro. Pegadas de luz
// aparecem ao lado das dele e vão com ele até o campo aberto.

const CHAO = 1590;
const ESC = 1.35;
const VEL = 3;
const LUZES = 238;
const SAIDA = 1750;

const rocha = (semente: number, base: number, alt: number, de: number, ate: number) => {
  let d = `M ${de} 2000 L ${de} ${base - alt}`;
  for (let x = de, i = 0; x < ate; x += 95, i++) d += ` L ${x + 30} ${base - alt - ((i * 71 + semente) % 130)} L ${x + 70} ${base - alt + 30 - ((i * 43 + semente) % 90)}`;
  return `${d} L ${ate + 20} ${base - alt * 0.7} L ${ate + 90} ${base - alt * 0.32} L ${ate + 200} ${base} L ${ate + 210} 2000 Z`;
};

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [LUZES, 330, 400, 490], [0, 0.18, 0.35, 1], trava);
  const c = (a: string, b: string) => mistura(l, a, b);
  const wx = 200 + f * VEL;
  const cam = wx - 440;
  const zoom = interpolate(f, [0, 94, 150, 480, 590], [1.12, 1.17, 1, 1, 1.04], calma);
  const balanco = Math.sin((wx / (4 * 28 * ESC)) * 2 * Math.PI) * 26;
  const vence = interpolate(f, [484, 510], [0, 1], calma);
  const luz = interpolate(f, [LUZES, 300], [0, 1], calma);
  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="ceuVa" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c("#0d0b16", "#2f6fb0")} />
          <stop offset="0.45" stopColor={c("#1b1730", "#8cc3dc")} />
          <stop offset="0.82" stopColor={c("#332a4d", "#fff0c0")} />
        </linearGradient>
        <radialGradient id="passoVa">
          <stop offset="0" stopColor="#ffe08a" stopOpacity={0.7} />
          <stop offset="1" stopColor="#ffe08a" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ceuVa)" />
      {Array.from({ length: 26 }, (_, i) => <circle key={i} cx={(i * 211) % 1080} cy={70 + ((i * 137) % 900)} r={2 + (i % 3)} fill="#efe6ff" opacity={(1 - l) * (0.3 + 0.25 * Math.sin(f / 13 + i * 2))} />)}
      <g transform={`translate(440 ${CHAO}) scale(${zoom}) translate(-440 ${-CHAO})`}>
        <circle cx={800} cy={1400 - 260 * l} r={104} fill="#fffbe0" opacity={interpolate(l, [0.3, 0.9], [0, 1], trava)} />
        <g transform={`translate(${-cam * 0.25} 0)`}>
          <path d="M -300 1900 V 1420 Q 200 1330 620 1410 T 1500 1390 V 1900 Z" fill={c("#221c38", "#9ed3a2")} />
        </g>
        <g transform={`translate(${-cam * 0.55} 0)`}>
          <path d="M -300 1900 V 1520 Q 300 1470 900 1520 T 2300 1500 V 1900 Z" fill={c("#1d1830", "#6cba80")} />
          <path d={rocha(17, 1560, 380, -500, 860)} fill={c("#241d3c", "#8d79a8")} />
        </g>
        <g transform={`translate(${-cam} 0)`}>
          <path d={rocha(53, CHAO, 290, -700, SAIDA - 230)} fill={c("#191429", "#6f5c8c")} />
          {/* árvores secas */}
          {[[330, 1], [690, 1.2], [1010, 0.95], [1380, 1.15]].map(([x, e], i) => (
            <path key={x} transform={`translate(${x} ${CHAO}) scale(${i % 2 ? -e : e} ${e})`} d="M -12 0 Q 4 -90 -8 -180 M -4 -110 L 60 -186 L 56 -234 M 34 -156 L 88 -170 M -6 -150 L -62 -216 L -54 -262 M -36 -186 L -84 -196" stroke={c("#0c0915", "#4d3d5e")} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          ))}
          {/* olhos na escuridão */}
          {[[420, 1330], [600, 1420], [860, 1350], [180, 1400], [760, 1250], [1000, 1400]].map(([x, y], i) => {
            const o = interpolate(f, [6 + i * 22, 30 + i * 22, LUZES + 10, LUZES + 40], [0, 1, 1, 0], trava) * (Math.sin(f / 17 + i * 2.3) > 0.94 ? 0.1 : 1);
            return <g key={i} transform={`translate(${x} ${y})`} opacity={o}><ellipse cx={-16} rx={9} ry={7} fill="#ffd34d" /><ellipse cx={16} rx={9} ry={7} fill="#ffd34d" /><circle cx={-15} r={3.4} fill="#0c0915" /><circle cx={17} r={3.4} fill="#0c0915" /></g>;
          })}
          <rect x={-700} y={CHAO - 26} width={4200} height={900} fill={c("#120e1e", "#4a9a5e")} />
          <path d={`M -700 ${CHAO - 26} H 3500 V ${CHAO + 118} H -700 Z`} fill={c("#292140", "#e9cd94")} />
          <path d={`M -700 ${CHAO - 26} H 3500`} stroke={c("#4a3d68", "#fff3cd")} strokeWidth={9} />
          {/* campo depois do vale */}
          {Array.from({ length: 30 }, (_, i) => {
            const x = SAIDA - 60 + ((i * 197) % 1500);
            const y = CHAO + 176 + ((i * 53) % 160);
            return (
              <g key={i} transform={`translate(${x} ${y}) scale(${1.1})`} opacity={interpolate(l, [0.4, 0.8], [0, 1], trava)}>
                <path d="M 0 0 V -30" stroke="#2f7a4c" strokeWidth={6} strokeLinecap="round" />
                {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 9} cy={-36 + Math.sin((a * Math.PI) / 180) * 9} r={8} fill={["#fff4e0", "#ff9f86", "#ffe06a"][i % 3]} />)}
                <circle cy={-36} r={6} fill="#e8903c" />
              </g>
            );
          })}
          {[[1960, 1.1], [2230, 0.9], [2540, 1.2]].map(([x, e]) => (
            <g key={x} transform={`translate(${x} ${CHAO - 24}) scale(${e})`}>
              <path d="M 0 0 V -110" stroke={c("#0c0915", "#8a5a3a")} strokeWidth={20} strokeLinecap="round" />
              <circle cx={-40} cy={-140} r={52} fill={c("#1d1830", "#3b9a66")} /><circle cx={40} cy={-140} r={52} fill={c("#1d1830", "#3b9a66")} /><circle cy={-190} r={60} fill={c("#221c38", "#52b57a")} />
            </g>
          ))}

          {/* pegadas de luz ao lado dele */}
          {Array.from({ length: 34 }, (_, i) => {
            const px = 780 + i * 62;
            const em = (px - 200 - 60) / VEL;
            const o = interpolate(f, [em - 5, em + 5], [0, 1], calma) * (px < wx + 200 ? 1 : 0);
            const nova = interpolate(f, [em, em + 40], [1, 0], trava);
            return o > 0 ? (
              <g key={i} transform={`translate(${px} ${CHAO + 62 + (i % 2) * 28})`} opacity={o}>
                <ellipse rx={74 + 40 * nova} ry={32 + 16 * nova} fill="url(#passoVa)" />
                <path transform={`scale(${1 + 0.25 * nova})`} d="M -24 0 C -24 -13 -8 -11 0 -8 C 12 -13 25 -9 25 0 C 25 9 12 12 0 8 C -8 11 -24 13 -24 0 Z" fill={mistura(nova, "#ffd467", "#fffbe6")} />
              </g>
            ) : null;
          })}
          <circle cx={wx + 40} cy={CHAO - 100} r={360} fill="url(#passoVa)" opacity={0.55 * luz * (1 - 0.7 * l)} />

          <ellipse cx={wx} cy={CHAO + 12} rx={70} ry={9} fill="#05030a" opacity={0.35} />
          <Boneco
            x={wx}
            y={CHAO + 12}
            esc={ESC}
            pes={passos(wx, ESC, 27)}
            inclina={interpolate(f, [0, LUZES, 300, 484, 510], [14, 14, 4, 4, -2], calma)}
            mao={mix(vence, { x: 12 + balanco, y: 13 - Math.abs(balanco) * 0.3 }, { x: -56, y: -96 })}
            maoFundo={mix(vence, { x: 20 - balanco, y: 12 - Math.abs(balanco) * 0.3 }, { x: 66, y: -100 })}
            dobra={1 - 1.5 * vence}
            dobraFundo={1 - 0.5 * vence}
            calca={["#33405e", "#4a5c84"]}
            sapato={["#d9d2c4", "#ffffff"]}
            roupa={{ cor: c("#4c6a8a", "#ff8a4c"), luz: c("#6b8aa8", "#ffba86"), manga: c("#3e5874", "#dd6a30"), mangaFundo: c("#324860", "#b85423") }}
            cabeca={{ f, humor: interpolate(f, [0, LUZES, 300, 400], [0, 0.04, 0.6, 1], trava), noite: 0.35 * (1 - l), suor: f < 230, giro: interpolate(f, [0, 50, 74, 120, 146, 236, 256, 330, 350, 480, 510], [10, 10, -18, -18, 10, 10, 24, 24, -4, -4, -18], calma), olharY: f > 246 && f < 340 ? 2 : 0, fechado: f > 545 }}
          />
        </g>
        {/* neblina baixa */}
        {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={((i * 420 - cam * 1.2 + f) % 1700 + 1700) % 1700 - 300} cy={CHAO + 170 + i * 26} rx={330} ry={46} fill="#7a6a9c" opacity={0.2 * (1 - l)} style={{ filter: "blur(14px)" }} />)}
      </g>
    </svg>
  );
};

export const PalavraVale: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#0d0b16" }}>
    <Audio src={staticFile("palavra-vale.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}>
      <Texto linhas={["Passando por", "um vale escuro?"]} dura={94} tamanho={118} claro modo="peso" />
    </Sequence>
    <Sequence from={96} durationInFrames={240}>
      <Versiculo dura={240} tamanho={83} tamanhoResto={83} grande={["“Mesmo quando eu", "andar por um vale de", "trevas e morte, não", "temerei perigo algum,"]} resto={["pois tu estás", "comigo...”"]} fonte="Salmo 23:4" passo={6} quandoResto={106} quandoFonte={140} />
    </Sequence>
    <Sequence from={344} durationInFrames={108}>
      <Texto linhas={["Olhe o chão:", "Deus anda", "do seu lado."]} dura={108} tamanho={126} passo={5} claro />
    </Sequence>
    <Sequence from={462}>
      <Texto linhas={["E todo vale", "tem saída."]} dura={138} tamanho={142} passo={7} claro fica />
    </Sequence>
  </AbsoluteFill>
);
