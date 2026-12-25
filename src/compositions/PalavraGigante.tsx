import { AbsoluteFill, Audio, Easing, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Boneco, calma, mix } from "./BonecoPalavra";
import { Texto, Versiculo, trava } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Story bíblico (1 Samuel 17:47): pequeno diante do gigante, ele gira a funda.
// O gigante cai e o caminho fica livre.

const CHAO = 1610;
const ESC = 1.12;
const GE = 2.75;
const SOLTA = 354;
const ACERTA = 366;
const QUEDA = 404;

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [200, 340, 444, 484], [0, 0.22, 0.42, 1], trava);
  const c = (a: string, b: string) => mistura(l, a, b);
  const zoom = interpolate(f, [0, 94, 150, 480, 590], [1.08, 1.12, 1, 1, 1.05], calma);
  const treme = f >= QUEDA ? Math.sin((f - QUEDA) * 2.1) * 16 * Math.exp(-(f - QUEDA) / 7) : 0;

  const cai = interpolate(f, [ACERTA + 6, QUEDA], [0, 1], { ...trava, easing: Easing.in(Easing.quad) });
  const tonto = interpolate(f, [ACERTA, ACERTA + 6], [0, 1], trava);
  const bufa = Math.sin(f / 13) * 1.4 * (1 - tonto);
  const gx = 800;
  const gInc = 3 + bufa - 9 * tonto;

  const gira = interpolate(f, [286, 300], [0, 1], calma) * (f < SOLTA ? 1 : 0);
  const ang = (f - 286) * 0.62;
  const arremessa = interpolate(f, [SOLTA - 4, SOLTA + 4, SOLTA + 26], [0, 1, 0], calma);
  const vence = interpolate(f, [424, 448], [0, 1], calma);
  const maoG = mix(vence, mix(arremessa, mix(gira, { x: 20, y: 12 }, { x: 24 + Math.cos(ang) * 6, y: -128 + Math.sin(ang) * 5 }), { x: 78, y: -70 }), { x: 58, y: -112 });
  const inc = interpolate(f, [0, 150, 290, SOLTA, SOLTA + 8, 448], [-9, -6, 0, -6, 12, -4], calma);
  const a = (inc * Math.PI) / 180;
  const dx = 214;
  const dy = CHAO + 34;
  const P = (p: { x: number; y: number }) => ({ x: dx + ESC * (p.x * Math.cos(a) - p.y * Math.sin(a)), y: dy - 114 * ESC + ESC * (p.x * Math.sin(a) + p.y * Math.cos(a)) });
  const mg = P(maoG);
  const funda = gira > 0 ? { x: mg.x + Math.cos(ang) * 84, y: mg.y + Math.sin(ang) * 30 } : { x: mg.x + 4, y: mg.y + 62 };
  const voo = interpolate(f, [SOLTA, ACERTA], [0, 1], trava);
  const testa = { x: gx - 26 * GE, y: CHAO - 232 * GE };

  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="ceuGg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c("#3a2a2c", "#84b4ff")} />
          <stop offset="0.8" stopColor={c("#85604f", "#f3f6ff")} />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ceuGg)" />
      <g transform={`translate(${460 + treme * 0.4} ${CHAO + treme}) scale(${zoom}) translate(-460 ${-CHAO})`}>
        <circle cx={690} cy={1290} r={120} fill="#fffbe4" opacity={interpolate(l, [0.4, 1], [0, 1], trava)} />
        <path d="M -300 1700 V 1330 L -60 1210 L 130 1350 L 330 1250 L 560 1440 L 760 1450 L 980 1290 L 1180 1200 L 1500 1350 V 1700 Z" fill={c("#5f4540", "#a9bdf0")} />
        <path d="M -300 1700 V 1470 Q 60 1390 400 1500 T 860 1500 T 1500 1430 V 1700 Z" fill={c("#543c36", "#8fc48b")} />
        <rect x={-300} y={CHAO - 20} width={1800} height={900} fill={c("#6d4d3e", "#f1c983")} />
        <path d={`M 380 ${CHAO - 20} H 1500 V ${CHAO + 120} Q 900 ${CHAO + 110} 620 ${CHAO + 60} T 380 ${CHAO - 20} Z`} fill={c("#61443a", "#e8b968")} />
        {[[90, 130], [420, 190], [700, 150], [960, 230], [240, 260], [560, 280]].map(([x, y], i) => (
          <path key={i} d={`M ${x - 26} ${CHAO + y} q 4 -24 24 -24 q 24 0 30 24 Z`} fill={c("#8a6858", "#c99a58")} />
        ))}
        {/* sombra do gigante sobre ele */}
        <path d={`M ${gx - 60} ${CHAO + 20} L ${gx + 90} ${CHAO + 20} L 260 ${CHAO + 120} H 60 Z`} fill="#24161a" opacity={0.2 * (1 - cai) * (1 - l)} />

        {/* gigante */}
        <g transform={`rotate(${92 * cai} ${gx + 40} ${CHAO + 12})`}>
          <g opacity={interpolate(f, [QUEDA + 4, QUEDA + 20], [1, 0], trava)}>
          <path d={`M ${gx - 252} ${CHAO + 10} V 1010`} stroke={c("#4c382e", "#8a5a3a")} strokeWidth={20} strokeLinecap="round" />
          <path d={`M ${gx - 252} 900 L ${gx - 222} 1010 H ${gx - 282} Z`} fill={c("#8b8a8c", "#c9d2de")} />
          </g>
          <Boneco
            x={gx}
            y={CHAO + 14}
            esc={GE}
            lado={-1}
            pes={[{ x: 18, y: 0 }, { x: -18, y: 0 }]}
            inclina={gInc}
            mao={{ x: 26 + bufa, y: 4 }}
            maoFundo={{ x: 80, y: -30 }}
            calca={["#4a3a3a", "#5e4a48"]}
            sapato={["#2c1f1e", "#40302c"]}
            roupa={{ cor: c("#7d5638", "#b9793f"), luz: c("#9c7350", "#dba262"), manga: "#a56c4a", mangaFundo: "#8a583b" }}
            cabeca={{ f: f + 25, humor: 0.05, raiva: 0.7 * (1 - tonto), noite: 0.2 * (1 - l), tomPele: "moreno", penteado: "curto", giro: 8 - 24 * tonto, olharY: 2 * (1 - tonto) }}
          />
          {/* barba, capacete e cinturão, no mesmo eixo do corpo */}
          <g transform={`translate(${gx} ${CHAO + 14}) scale(${-GE} ${GE}) translate(0 -114) rotate(${gInc})`}>
            <path d="M -28 -12 H 30 V 2 H -28 Z" fill={c("#4a3226", "#7a4a2c")} />
            <circle cx={16} cy={-5} r={9} fill={c("#a58a50", "#ffd257")} />
            <g transform={`translate(-2 -116) rotate(${8 - 24 * tonto})`}>
              <path d="M -12 12 C -12 44 20 56 36 40 C 42 32 38 20 36 24 Q 24 30 12 27 Q 0 24 -4 8 Z" fill={c("#2a1c1a", "#3d2620")} />
              <path d="M 15 24 Q 21 20 28 24" stroke="#120b0b" strokeWidth={3} strokeLinecap="round" fill="none" />
              <path d="M -22 -6 C -26 -50 34 -58 38 -14 L 38 -8 H 4 L 2 12 L -14 14 Z" fill={c("#8c7446", "#f0b541")} />
              <path d="M -10 -46 C -18 -70 10 -78 24 -62 C 14 -60 8 -54 6 -46 Z" fill={c("#7a2f2e", "#d8433e")} />
              <path d="M -18 -14 H 36" stroke={c("#6f5a35", "#c98e25")} strokeWidth={4} />
            </g>
          </g>
        </g>
        {/* estrelinhas da pancada */}
        {f >= ACERTA && f < ACERTA + 22 ? [0, 1, 2, 3, 4].map((i) => {
          const t = (f - ACERTA) / 22;
          const an = -Math.PI * (0.15 + i * 0.18);
          return <path key={i} transform={`translate(${testa.x + Math.cos(an) * 150 * t} ${testa.y + Math.sin(an) * 150 * t}) scale(${1.1 - 0.5 * t})`} d="M 0 -26 L 7 -8 L 26 -6 L 11 6 L 16 25 L 0 14 L -16 25 L -11 6 L -26 -6 L -7 -8 Z" fill="#ffe07a" opacity={1 - t * t} />;
        }) : null}
        {/* poeira da queda */}
        {f >= QUEDA ? Array.from({ length: 10 }, (_, i) => {
          const t = interpolate(f, [QUEDA + (i % 3), QUEDA + 44 + i * 2], [0, 1], { ...trava, easing: Easing.out(Easing.quad) });
          return <circle key={i} cx={560 + i * 58 - 60 * t} cy={CHAO + 4 - (50 + (i % 4) * 34) * t} r={(24 + (i % 3) * 14) * (0.4 + t)} fill={c("#b08d74", "#fbe6bd")} opacity={0.85 * (1 - t)} />;
        }) : null}

        {/* ele e a funda */}
        <path d={`M ${mg.x} ${mg.y} Q ${(mg.x + funda.x) / 2} ${(mg.y + funda.y) / 2 + 8} ${funda.x} ${funda.y}`} stroke="#5a3a26" strokeWidth={6} strokeLinecap="round" fill="none" opacity={1 - vence} />
        {f < SOLTA ? <circle cx={funda.x} cy={funda.y} r={13} fill="#d9d2c8" /> : null}
        {f >= SOLTA && f < ACERTA ? (
          <>
            <path d={`M ${mg.x + (testa.x - mg.x) * Math.max(0, voo - 0.35)} ${mg.y + (testa.y - mg.y) * Math.max(0, voo - 0.35)} L ${mg.x + (testa.x - mg.x) * voo} ${mg.y + (testa.y - mg.y) * voo}`} stroke="#fff3d6" strokeWidth={10} strokeLinecap="round" opacity={0.55} />
            <circle cx={mg.x + (testa.x - mg.x) * voo} cy={mg.y + (testa.y - mg.y) * voo} r={14} fill="#d9d2c8" />
          </>
        ) : null}
        <Boneco
          x={dx}
          y={dy}
          esc={ESC}
          pes={[mix(gira + arremessa, { x: 13, y: 0 }, { x: 28, y: 0 }), mix(gira + arremessa, { x: -14, y: 0 }, { x: -26, y: 0 })]}
          inclina={inc}
          mao={mix(vence, { x: 12, y: 13 }, { x: -48, y: -106 })}
          maoFundo={maoG}
          dobra={1 - 0.4 * vence}
          dobraFundo={1 - 1.7 * vence}
          calca={["#33405e", "#4a5c84"]}
          sapato={["#3a2420", "#64402f"]}
          roupa={{ cor: c("#4d7a78", "#1fa39a"), luz: c("#74a09c", "#6fd3c8"), manga: c("#3e6462", "#17807a"), mangaFundo: c("#335352", "#116660") }}
          cabeca={{ f, humor: interpolate(f, [0, 180, 290, QUEDA + 10], [0.02, 0.1, 0.5, 1], trava), noite: 0.2 * (1 - l), suor: f < 200, giro: interpolate(f, [0, 200, SOLTA, QUEDA + 20], [-24, -20, -16, -4], calma), olharY: f < QUEDA ? -2 : 0, fechado: f > 526 }}
        />
      </g>
    </svg>
  );
};

export const PalavraGigante: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#3a2a2c" }}>
    <Audio src={staticFile("palavra-gigante.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}>
      <Texto linhas={["Problema", "gigante?"]} dura={94} tamanho={146} claro modo="peso" />
    </Sequence>
    <Sequence from={96} durationInFrames={226}>
      <Versiculo dura={226} tamanho={126} grande={["“...pois a", "batalha é do", "Senhor...”"]} resto={[]} fonte="1 Samuel 17:47" quandoFonte={70} />
    </Sequence>
    <Sequence from={330} durationInFrames={120}>
      <Texto linhas={["Seu Deus", "é maior."]} dura={120} tamanho={146} passo={7} claro />
    </Sequence>
    <Sequence from={464}>
      <Texto linhas={["Vá em frente.", "Deus luta", "por você."]} dura={136} tamanho={130} passo={6} fica />
    </Sequence>
  </AbsoluteFill>
);
