import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Boneco, calma, mix } from "./BonecoPalavra";
import { Texto, Versiculo, trava } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Story bíblico (Atos 20:35): ele tem um lanche só, e ao lado tem alguém sem
// nenhum. Dividido no meio, o lanche alegra dois.

const CHAO = 1640;
const ESC = 1.5;
const PARTE = 366;

// Sanduíche; lado -1 metade esquerda, 1 metade direita, 0 inteiro.
const Lanche: React.FC<{ lado: number }> = ({ lado }) => (
  <g>
    <clipPath id={`corte${lado}`}>
      {lado === 0 ? <rect x={-80} y={-50} width={160} height={100} /> : <path d={lado < 0 ? "M -80 -50 H 2 L -6 -20 L 5 0 L -5 24 L 2 50 H -80 Z" : "M 80 -50 H 2 L -6 -20 L 5 0 L -5 24 L 2 50 H 80 Z"} />}
    </clipPath>
    <g clipPath={`url(#corte${lado})`}>
      <path d="M -62 14 H 62 Q 62 36 40 36 H -40 Q -62 36 -62 14 Z" fill="#d98e45" />
      <path d="M -66 6 Q -52 22 -38 8 Q -24 22 -10 8 Q 4 22 18 8 Q 32 22 46 8 Q 58 18 66 6 V -2 H -66 Z" fill="#66b04f" />
      <rect x={-62} y={-8} width={124} height={12} rx={5} fill="#e4483a" />
      <path d="M -64 -14 H 64 L 50 2 L 36 -14 Z" fill="#ffd34f" />
      <path d="M -64 -14 Q -60 -46 0 -48 Q 60 -46 64 -14 Z" fill="#eda656" />
      <path d="M -40 -30 l 7 -3 M -14 -38 l 8 0 M 16 -34 l 8 2 M 38 -26 l 6 4" stroke="#fff0cf" strokeWidth={4} strokeLinecap="round" />
    </g>
  </g>
);

const Coracao: React.FC<{ x: number; y: number; e: number; o: number; cor: string }> = ({ x, y, e, o, cor }) => (
  <path transform={`translate(${x} ${y}) scale(${e})`} opacity={o} d="M 0 36 C -46 6 -42 -32 -18 -34 C -8 -34 -2 -28 0 -20 C 2 -28 8 -34 18 -34 C 42 -32 46 6 0 36 Z" fill={cor} />
);

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [150, 320, 450, 500], [0, 0.28, 0.4, 1], trava);
  const c = (a: string, b: string) => mistura(l, a, b);
  const zoom = interpolate(f, [0, 94, 150, 470, 580, 600], [1.12, 1.16, 1, 1, 1.07, 1.08], calma);
  const foco = interpolate(f, [94, 150], [400, 540], calma);

  const xA = 330;
  const xB = 742;
  const guarda = interpolate(f, [0, 200, 300], [1, 1, 0], calma); // segura o lanche só para si
  const parte = interpolate(f, [PARTE, PARTE + 14], [0, 1], calma);
  const da = interpolate(f, [PARTE + 14, PARTE + 46], [0, 1], calma);
  const come = interpolate(f, [452, 474], [0, 1], calma);
  const mastiga = come * Math.max(0, Math.sin(f / 3.6)) * 2.5;

  const hy = -66;
  const quadril = { y: CHAO - 7 * ESC + hy * ESC };
  const incA = interpolate(f, [0, 140, 230, 320, PARTE + 46, 474], [12, 10, 4, 3, 9, 2], calma);
  const incB = interpolate(f, [0, 240, PARTE + 30, 474], [14, 11, 5, 2], calma) + Math.sin(f / 23) * 0.6;
  const rot = (g: number, p: { x: number; y: number }, lado: number, x: number) => {
    const a = (g * Math.PI) / 180;
    return { x: x + lado * ESC * (p.x * Math.cos(a) - p.y * Math.sin(a)), y: quadril.y + ESC * (p.x * Math.sin(a) + p.y * Math.cos(a)) };
  };

  // mãos dele
  const base = mix(guarda, { x: 52, y: -40 }, { x: 40, y: -46 });
  const boca = { x: 40, y: -80 - mastiga };
  const aL = mix(come, base, boca); // metade que fica
  const aR = mix(da, { x: base.x + 24 + 10 * parte, y: base.y }, { x: 84, y: -40 });
  const voltaR = interpolate(f, [PARTE + 50, PARTE + 74], [0, 1], calma);
  const maoR = mix(voltaR, aR, { x: aL.x + 12, y: aL.y + 8 });
  // mãos dela
  const recebe = interpolate(f, [PARTE + 8, PARTE + 44], [0, 1], calma);
  const puxa = interpolate(f, [PARTE + 50, PARTE + 76], [0, 1], calma);
  const bM = mix(come, mix(puxa, mix(recebe, { x: 42, y: -8 }, { x: 84, y: -40 }), { x: 52, y: -44 }), { x: 38, y: -80 - come * Math.max(0, Math.sin(f / 3.6 + 1.4)) * 2.5 });

  const pL = rot(incA, { x: aL.x + 12, y: aL.y - 8 }, 1, xA);
  const pR0 = rot(incA, { x: aR.x - 4, y: aR.y - 8 }, 1, xA);
  const pR1 = rot(incB, { x: bM.x + 8, y: bM.y - 8 }, -1, xB);
  const pR = mix(puxa, pR0, pR1);

  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="ceuPao" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c("#3f4a44", "#ff9f86")} />
          <stop offset="0.75" stopColor={c("#7f8a78", "#ffe6c7")} />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ceuPao)" />
      <g transform={`translate(${foco} ${CHAO}) scale(${zoom}) translate(${-foco} ${-CHAO})`}>
        <circle cx={540} cy={1270} r={120} fill="#fff4d6" opacity={0.9 * l} />
        {/* cidade */}
        <path d="M -200 1640 V 1370 H -20 V 1290 H 90 V 1390 H 170 V 1330 H 260 V 1420 H 420 V 1370 H 500 V 1440 H 640 V 1350 H 740 V 1400 H 820 V 1280 H 930 V 1380 H 1010 V 1320 H 1300 V 1640 Z" fill={c("#66715f", "#f6b392")} />
        <path d="M -200 1700 V 1500 Q 60 1440 240 1490 T 640 1480 T 1000 1490 T 1300 1480 V 1700 Z" fill={c("#4f5b49", "#83b86f")} />
        {/* árvore */}
        <path d={`M 990 ${CHAO} V 1380`} stroke={c("#3d3a30", "#8a5a3c")} strokeWidth={30} strokeLinecap="round" />
        <path d="M 880 1400 C 820 1390 830 1300 890 1300 C 880 1220 970 1190 1010 1230 C 1080 1190 1150 1250 1130 1310 C 1180 1350 1140 1420 1080 1410 Q 980 1440 880 1400 Z" fill={c("#46543f", "#5a9e58")} />
        <rect x={-200} y={CHAO} width={1500} height={800} fill={c("#59604f", "#e9b98a")} />
        <path d={`M -200 ${CHAO} H 1300 V ${CHAO + 14} H -200 Z`} fill={c("#6b725f", "#f7d3a8")} />

        {/* banco */}
        <path d={`M 190 ${CHAO + 4} V 1548 M 884 ${CHAO + 4} V 1548`} stroke={c("#2f342c", "#4d5866")} strokeWidth={18} strokeLinecap="round" />
        <path d={`M 190 1540 V 1410 M 884 1540 V 1410`} stroke={c("#2f342c", "#4d5866")} strokeWidth={14} strokeLinecap="round" />
        {[1408, 1450].map((y) => (
          <rect key={y} x={150} y={y} width={774} height={28} rx={9} fill={c("#6d5a45", "#c9743f")} />
        ))}
        <rect x={140} y={1532} width={794} height={30} rx={9} fill={c("#7d6850", "#de8a50")} />

        <Boneco
          x={xB}
          y={CHAO}
          esc={ESC}
          lado={-1}
          hy={hy}
          pes={[{ x: 56, y: 0 }, { x: 40, y: 0 }]}
          inclina={incB}
          mao={bM}
          maoFundo={mix(puxa, { x: 34, y: -6 }, { x: bM.x + 14, y: bM.y + 6 })}
          calca={["#4a4d66", "#62668a"]}
          sapato={["#7a3040", "#a8445a"]}
          roupa={{ cor: c("#a08544", "#f2b632"), luz: c("#bca265", "#ffd778"), manga: c("#8a7239", "#d39a22"), mangaFundo: c("#74602f", "#b5821a") }}
          cabeca={{ f: f + 25, humor: interpolate(f, [0, 300, PARTE + 6, PARTE + 40, 470], [0.02, 0.1, 0.3, 0.9, 1], trava), noite: 0.3 * (1 - l), penteado: "coque", giro: interpolate(f, [0, 250, 300, PARTE, 474], [18, 18, 4, 2, 0], calma), olharY: f < 250 ? 2 : 0, fechado: f > 500 }}
        />
        <Boneco
          x={xA}
          y={CHAO}
          esc={ESC}
          hy={hy}
          pes={[{ x: 56, y: 0 }, { x: 40, y: 0 }]}
          inclina={incA}
          mao={aL}
          maoFundo={parte > 0 ? maoR : { x: base.x + 24, y: base.y }}
          calca={["#27395c", "#38507c"]}
          sapato={["#4a2c20", "#6b3f2b"]}
          roupa={{ cor: "#2f7f86", luz: "#5cb0b0", manga: "#256a72", mangaFundo: "#1e575e" }}
          cabeca={{ f, humor: interpolate(f, [0, 130, 300, PARTE, PARTE + 46], [0.2, 0.12, 0.45, 0.6, 1], trava), noite: 0.3 * (1 - l), giro: interpolate(f, [0, 110, 160, PARTE, 474], [14, 14, -2, 2, 0], calma), olharY: f < 110 ? 2 : 0, fechado: f > 500 }}
        />
        {/* lanche */}
        <g transform={`translate(${pL.x + 14 - 12 * parte} ${pL.y}) rotate(${-6 * parte}) scale(0.82)`}>
          <g transform={`translate(${26 * parte} 0)`}>
            <Lanche lado={-1} />
          </g>
          {parte === 0 ? <Lanche lado={1} /> : null}
        </g>
        {parte > 0 ? (
          <g transform={`translate(${mix(parte, { x: pL.x + 14, y: 0 }, { x: pR.x, y: 0 }).x} ${mix(parte, { x: 0, y: pL.y }, { x: 0, y: pR.y }).y}) scale(0.82)`}>
            <g transform={`translate(${-26 * parte} 0)`}>
              <Lanche lado={1} />
            </g>
          </g>
        ) : null}
        {/* migalhas e corações */}
        {parte > 0 ? [0, 1, 2, 3, 4].map((i) => {
          const t = f - PARTE - 2;
          return <circle key={i} cx={pL.x + 40 + (i - 2) * t * 1.6} cy={pL.y + t * t * 0.16 - t * (2 + (i % 2))} r={5} fill="#eda656" opacity={interpolate(t, [0, 24, 34], [1, 1, 0], trava)} />;
        }) : null}
        {[0, 1, 2, 3, 4].map((i) => {
          const t = interpolate(f, [PARTE + 40 + i * 22, PARTE + 116 + i * 22], [0, 1], trava);
          return t > 0 && t < 1 ? <Coracao key={i} x={536 + Math.sin(t * 5 + i * 2) * 34 + (i - 2) * 26} y={1330 - 210 * t} e={0.35 + 0.4 * Math.sin(Math.min(1, t * 2) * (Math.PI / 2))} o={interpolate(t, [0, 0.15, 0.7, 1], [0, 1, 1, 0], trava)} cor={i % 2 ? "#ffffff" : "#e4485a"} /> : null;
        })}
      </g>
    </svg>
  );
};

export const PalavraPao: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#3f4a44" }}>
    <Audio src={staticFile("palavra-pao.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}>
      <Texto linhas={["Só dá quando", "sobra?"]} dura={94} tamanho={132} claro modo="peso" />
    </Sequence>
    <Sequence from={96} durationInFrames={236}>
      <Versiculo dura={236} tamanho={122} grande={["“Há maior", "felicidade em", "dar do que", "em receber.”"]} resto={[]} fonte="Atos 20:35" quandoFonte={88} />
    </Sequence>
    <Sequence from={340} durationInFrames={114}>
      <Texto linhas={["O pouco", "dividido", "vira muito."]} dura={114} tamanho={136} passo={6} claro />
    </Sequence>
    <Sequence from={462}>
      <Texto linhas={["Hoje,", "divida algo."]} dura={138} tamanho={138} passo={8} fica />
    </Sequence>
  </AbsoluteFill>
);
