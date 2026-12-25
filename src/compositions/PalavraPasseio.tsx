import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Boneco, calma, mix, passos } from "./BonecoPalavra";
import { Texto, Versiculo, trava } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Story bíblico (1 Coríntios 13:4): com pressa atrás da avó, ele perde a
// paciência. Depois pega a sacola, oferece o braço e anda no passo dela.

const CHAO = 1600;
const ESC = 1.45;
const EV = 1.22;

const CASAS = [
  { w: 250, h: 330, cor: "#f28b6b", porta: "#7a3b2c", tipo: 0 },
  { w: 220, h: 400, cor: "#5bb3ad", porta: "#244e55", tipo: 1 },
  { w: 270, h: 300, cor: "#f6c750", porta: "#8a4a22", tipo: 0 },
  { w: 230, h: 370, cor: "#e77f9b", porta: "#6d2f49", tipo: 1 },
  { w: 250, h: 320, cor: "#7da5df", porta: "#2d4470", tipo: 0 },
];

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [150, 320, 440, 490], [0, 0.3, 0.42, 1], trava);
  const c = (a: string, b: string) => mistura(l, a, b);
  const zoom = interpolate(f, [0, 94, 150, 480, 590], [1.1, 1.14, 1, 1, 1.05], calma);

  const d = f * 1.55; // o passo é sempre o dela
  const chega = interpolate(f, [318, 358], [0, 1], calma);
  const pega = interpolate(f, [358, 384], [0, 1], calma);
  const braco = interpolate(f, [384, 408], [0, 1], calma);
  const xV = 700;
  const xA = 236 + 290 * chega + Math.sin(f / 19) * 12 * (1 - chega);
  const pesA = passos(d + 290 * chega, ESC, 17 + 9 * Math.sin(chega * Math.PI));
  const pesV = passos(d + 40, EV, 17);
  const balV = Math.sin((d / (4 * 28 * EV)) * 4 * Math.PI) * 2;
  const balA = Math.sin((d / (4 * 28 * ESC)) * 4 * Math.PI) * 2;
  const raiva = interpolate(f, [0, 20, 150, 240], [0.35, 0.5, 0.5, 0], trava);
  const relogio = interpolate(f, [100, 116, 176, 196], [0, 1, 1, 0], calma);

  const incV = 13;
  const incA = interpolate(f, [0, 220, 318, 408], [12, 8, 3, 4], calma);
  const ponto = (x: number, y: number, e: number, inc: number, p: { x: number; y: number }) => {
    const a = (inc * Math.PI) / 180;
    return { x: x + e * (p.x * Math.cos(a) - p.y * Math.sin(a)), y: y - 7 * e - 107 * e + e * (p.x * Math.sin(a) + p.y * Math.cos(a)) };
  };
  const yA = CHAO + 34 + balA;
  const yV = CHAO + 30 + balV;
  const maoV = { x: -8, y: 12 };
  const maoABase = { x: -4, y: 12 };
  const maoA = mix(relogio, mix(Math.sin(pega * Math.PI), maoABase, { x: 74, y: 14 }), { x: 40, y: -58 });
  const sacola = mix(interpolate(f, [370, 388], [0, 1], calma), ponto(xV, yV, EV, incV, maoV), ponto(xA, yA, ESC, incA, maoA));
  const bengala = ponto(xV, yV, EV, incV, { x: 52, y: -22 });
  const ponta = bengala.x + 14 + Math.sin(d / 22) * 14;

  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="ceuPa" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c("#454a3f", "#a6df9c")} />
          <stop offset="0.75" stopColor={c("#83836c", "#f8f7cf")} />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ceuPa)" />
      <g transform={`translate(440 ${CHAO}) scale(${zoom}) translate(-440 ${-CHAO})`}>
        <circle cx={850} cy={1060} r={78} fill="#fffce2" opacity={l} />
        {/* casinhas passando */}
        {Array.from({ length: 9 }, (_, i) => {
          const k = CASAS[i % 5];
          const x = -260 + i * 262 - d * 0.8;
          if (x > 1300 || x < -500) return null;
          const cor = c("#6f6d60", k.cor);
          const luz = c("#8d8a79", "#fff6dd");
          return (
            <g key={i} transform={`translate(${x} ${CHAO - 22})`}>
              <rect y={-k.h} width={k.w} height={k.h} fill={cor} />
              {k.tipo ? (
                <path d={`M -8 ${-k.h} H ${k.w + 8} V ${-k.h - 20} H ${k.w * 0.72} Q ${k.w / 2} ${-k.h - 70} ${k.w * 0.28} ${-k.h - 20} H -8 Z`} fill={luz} />
              ) : (
                <path d={`M -16 ${-k.h + 4} L 24 ${-k.h - 66} H ${k.w - 24} L ${k.w + 16} ${-k.h + 4} Z`} fill={c("#59503f", "#b9573a")} />
              )}
              <path d={`M ${k.w * 0.14} 0 V -150 Q ${k.w * 0.14} -178 ${k.w * 0.29} -178 Q ${k.w * 0.44} -178 ${k.w * 0.44} -150 V 0 Z`} fill={c("#4a4538", k.porta)} />
              <rect x={k.w * 0.58} y={-172} width={k.w * 0.3} height={86} rx={6} fill={luz} />
              <path d={`M ${k.w * 0.73} -172 V -86 M ${k.w * 0.58} -130 H ${k.w * 0.88}`} stroke={cor} strokeWidth={6} />
              {k.tipo ? <rect x={k.w * 0.34} y={-k.h + 40} width={k.w * 0.32} height={84} rx={6} fill={luz} /> : null}
              <rect x={k.w * 0.54} y={-84} width={k.w * 0.38} height={12} rx={4} fill={c("#59503f", "#8a4a22")} />
              {[0.6, 0.73, 0.86].map((q, j) => (
                <circle key={q} cx={k.w * q} cy={-92} r={10} fill={c("#6b6a55", j % 2 ? "#fff" : "#ef5f5f")} />
              ))}
            </g>
          );
        })}
        {/* calçada de ondas */}
        <rect x={-300} y={CHAO - 24} width={1800} height={900} fill={c("#8a8874", "#fbf1d8")} />
        <g transform={`translate(${-(d % 240)} 0)`}>
          {[0, 1, 2, 3].map((r) => (
            <path key={r} d={`M -300 ${CHAO + 40 + r * 92} ${Array.from({ length: 9 }, () => "q 60 -44 120 0 t 120 0").join(" ")} v 34 ${Array.from({ length: 9 }, () => "q -60 44 -120 0 t -120 0").join(" ")} Z`} fill={c("#5d5b4e", "#5f6b66")} opacity={0.85} />
          ))}
        </g>
        <rect x={-300} y={CHAO - 24} width={1800} height={12} fill={c("#6f6d5d", "#d8c9a4")} />

        {/* avó */}
        <path d={`M ${bengala.x - 12} ${bengala.y - 6} Q ${bengala.x + 2} ${bengala.y - 22} ${bengala.x + 10} ${bengala.y - 4} L ${ponta} ${CHAO + 24}`} stroke={c("#4d3b30", "#8a4a2a")} strokeWidth={9} strokeLinecap="round" fill="none" />
        <Boneco
          x={xV}
          y={yV}
          esc={EV}
          pes={pesV}
          inclina={incV}
          mao={mix(braco, maoV, { x: -58, y: -40 })}
          maoFundo={{ x: 52, y: -22 }}
          calca={["#6b5a72", "#8a7492"]}
          sapato={["#4d3a48", "#6d5266"]}
          roupa={{ cor: c("#7d6684", "#a565b8"), luz: c("#99829f", "#cf9adb"), manga: c("#6a5570", "#874b99"), mangaFundo: c("#5a475f", "#713d81") }}
          cabeca={{ f: f + 22, humor: interpolate(f, [0, 330, 390], [0.35, 0.42, 1], trava), noite: 0.2 * (1 - l), penteado: "coque", corCabelo: "#dcdce4", giro: interpolate(f, [0, 384, 408], [-4, -4, -12], calma), fechado: f > 506 }}
        />
        <Boneco
          x={xA}
          y={yA}
          esc={ESC}
          pes={pesA}
          inclina={incA}
          mao={maoA}
          maoFundo={mix(braco, { x: 20, y: 10 }, { x: 72, y: -34 })}
          calca={["#2f4157", "#45607d"]}
          sapato={["#3a2822", "#5d4032"]}
          roupa={{ cor: c("#9a5a3a", "#f0703a"), luz: c("#b67a58", "#ffa472"), manga: c("#80482d", "#c95424"), mangaFundo: c("#6c3c25", "#a9431a") }}
          cabeca={{ f, humor: interpolate(f, [0, 200, 318, 390, 430], [0.02, 0.04, 0.5, 0.75, 1], trava), raiva, noite: 0.2 * (1 - l), giro: interpolate(f, [0, 100, 116, 176, 196, 390, 430], [-6, -6, 12, 12, -2, -2, 2], calma), olharY: relogio > 0.4 ? 2 : 0, fechado: f > 506 }}
        />
        {relogio > 0.05 ? (() => {
          const p = ponto(xA, yA, ESC, incA, { x: maoA.x - 13, y: maoA.y + 4 });
          return <circle cx={p.x} cy={p.y} r={11} fill="#fffbe8" stroke="#3a2822" strokeWidth={5} opacity={relogio} />;
        })() : null}
        {/* sacola da feira */}
        <g transform={`translate(${sacola.x} ${sacola.y}) rotate(${Math.sin(f / 11) * 4})`}>
          <path d="M -20 40 Q -18 2 0 0 Q 18 2 20 40" stroke={c("#8a6d4c", "#c98d4f")} strokeWidth={6} fill="none" />
          <path d="M 12 44 Q 30 10 46 -4 M 18 44 Q 40 22 56 18" stroke={c("#55664a", "#3f9a4b")} strokeWidth={10} strokeLinecap="round" />
          <circle cx={-12} cy={38} r={15} fill={c("#8a5247", "#e8473c")} />
          <path d="M -38 38 H 38 L 31 104 H -31 Z" fill={c("#a58a66", "#e8b877")} />
          <path d="M 0 88 C -20 74 -16 58 -6 60 Q 0 62 0 66 Q 0 62 6 60 C 16 58 20 74 0 88 Z" fill={c("#8a5247", "#e8473c")} />
        </g>
        {/* coraçãozinho */}
        {[0, 1, 2].map((i) => {
          const t = interpolate(f, [414 + i * 46, 494 + i * 46], [0, 1], trava);
          return t > 0 && t < 1 ? <path key={i} transform={`translate(${578 + Math.sin(t * 6 + i) * 20} ${1230 - 150 * t}) scale(${0.4 + 0.3 * t})`} opacity={interpolate(t, [0, 0.15, 0.7, 1], [0, 1, 1, 0], trava)} d="M 0 36 C -46 6 -42 -32 -18 -34 C -8 -34 -2 -28 0 -20 C 2 -28 8 -34 18 -34 C 42 -32 46 6 0 36 Z" fill="#e8473c" /> : null;
        })}
      </g>
    </svg>
  );
};

export const PalavraPasseio: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#454a3f" }}>
    <Audio src={staticFile("palavra-passeio.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}>
      <Texto linhas={["Sem", "paciência?"]} dura={94} tamanho={148} claro modo="peso" />
    </Sequence>
    <Sequence from={96} durationInFrames={226}>
      <Versiculo dura={226} tamanho={122} grande={["“O amor é", "paciente,", "o amor é", "bondoso.”"]} resto={[]} fonte="1 Coríntios 13:4" quandoFonte={80} />
    </Sequence>
    <Sequence from={334} durationInFrames={118}>
      <Texto linhas={["Amar é andar", "no passo", "do outro."]} dura={118} tamanho={128} passo={6} claro />
    </Sequence>
    <Sequence from={462}>
      <Texto linhas={["Hoje, vá", "mais devagar."]} dura={138} tamanho={128} passo={8} fica />
    </Sequence>
  </AbsoluteFill>
);
