import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { ComponentProps } from "react";
import { Boneco, calma, mix } from "./BonecoPalavra";
import { Texto, Versiculo, trava } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Story bíblico (Mateus 5:16): uma vela só no escuro. Ele acende a da pessoa ao
// lado, ela passa adiante, e a noite inteira se enche de luzinhas.

const CHAO = 1610;
const ESC = 1.28;

const GENTE: { x: number; em: number; passa: number; esc: number; roupa: [string, string, string, string]; calca: [string, string]; cab: Partial<ComponentProps<typeof Boneco>["cabeca"]> }[] = [
  { x: 170, em: -100, passa: 212, esc: 1, roupa: ["#e8503f", "#ff8f7c", "#c23a2e", "#9f2c24"], calca: ["#33405e", "#4a5c84"], cab: {} },
  { x: 410, em: 238, passa: 284, esc: 0.97, roupa: ["#3fa7a0", "#8bdcd4", "#2d847e", "#226863"], calca: ["#4a4266", "#645a8a"], cab: { penteado: "coque" } },
  { x: 644, em: 310, passa: 352, esc: 1.03, roupa: ["#f0a92e", "#ffd682", "#cc8718", "#a86d10"], calca: ["#3a3a44", "#54545f"], cab: { penteado: "curto", tomPele: "moreno", corCabelo: "#17151c" } },
  { x: 872, em: 378, passa: 9999, esc: 0.94, roupa: ["#8f7be8", "#c9bdff", "#6f5cc6", "#594a9f"], calca: ["#5a4a66", "#75628a"], cab: { penteado: "coque", corCabelo: "#e9e6ee" } },
];
const MULTIDAO = Array.from({ length: 74 }, (_, i) => {
  const fila = i % 4;
  return { x: ((i * 157 + fila * 31) % 1120) - 20, y: 1486 - fila * 44, r: 23 - fila * 4, em: 392 + Math.abs(((i * 157 + fila * 31) % 1120) - 560) * 0.05 + fila * 13 + ((i * 7) % 9) };
});

const Chama: React.FC<{ f: number; s?: number }> = ({ f, s = 1 }) => (
  <g transform={`scale(${s}) skewX(${Math.sin(f / 4) * 5})`}>
    <path d={`M 0 4 C -15 -4 -11 -20 0 ${-38 - Math.sin(f / 3) * 4} C 11 -20 15 -4 0 4 Z`} fill="#ffab32" />
    <path d="M 0 3 C -7 -2 -6 -11 0 -20 C 6 -11 7 -2 0 3 Z" fill="#fff4cf" />
  </g>
);

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [220, 380, 480], [0, 0.45, 1], trava);
  const c = (a: string, b: string) => mistura(l, a, b);
  const zoom = interpolate(f, [0, 94, 150, 480, 590], [1.12, 1.17, 1, 1, 1.03], calma);
  const foco = interpolate(f, [0, 94, 150], [360, 360, 540], calma);

  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="noiteVe" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c("#0b0d16", "#231a4e")} />
          <stop offset="0.55" stopColor={c("#121522", "#6b2f66")} />
          <stop offset="0.85" stopColor={c("#1a1d2b", "#e0793f")} />
        </linearGradient>
        <radialGradient id="haloVe">
          <stop offset="0" stopColor="#ffcb6b" stopOpacity={0.62} />
          <stop offset="0.4" stopColor="#ff9f3d" stopOpacity={0.22} />
          <stop offset="1" stopColor="#ff9f3d" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#noiteVe)" />
      {Array.from({ length: 26 }, (_, i) => <circle key={i} cx={(i * 211) % 1080} cy={70 + ((i * 137) % 1000)} r={2 + (i % 2)} fill="#fff0d0" opacity={0.2 + 0.5 * l * (0.6 + 0.4 * Math.sin(f / 13 + i))} />)}
      <g transform={`translate(${foco} ${CHAO}) scale(${zoom}) translate(${-foco} ${-CHAO})`}>
        <path d="M -300 1760 V 1380 Q 100 1290 420 1350 T 1000 1330 T 1500 1370 V 1760 Z" fill={c("#10121c", "#4a2350")} />
        {/* multidão ao fundo */}
        {[...MULTIDAO].sort((a, b) => a.y - b.y).map((p, i) => {
          const s = interpolate(f, [p.em, p.em + 12], [0, 1], trava);
          return (
            <g key={i} transform={`translate(${p.x} ${p.y})`}>
              <path d={`M ${-p.r * 1.5} 130 V ${p.r * 2.1} Q ${-p.r * 1.4} ${p.r} 0 ${p.r} Q ${p.r * 1.4} ${p.r} ${p.r * 1.5} ${p.r * 2.1} V 130 Z`} fill={mistura(s * 0.8, c("#0e1019", "#2c1637"), "#7a3350")} />
              <circle r={p.r} fill={mistura(s * 0.8, c("#0e1019", "#2c1637"), "#a8583f")} />
              {s > 0 ? <g transform={`translate(${p.r * 1.5} ${p.r * 0.7})`} opacity={s}><circle r={p.r * 2.6} fill="url(#haloVe)" /><Chama f={f + i * 7} s={p.r / 34} /></g> : null}
            </g>
          );
        })}
        <rect x={-300} y={CHAO - 26} width={1800} height={900} fill={c("#0d0f18", "#3a1c42")} />
        {GENTE.map((g, i) => {
          const s = interpolate(f, [g.em, g.em + 14], [0, 1], calma);
          return <ellipse key={i} cx={g.x + 50} cy={CHAO + 44} rx={190} ry={34} fill="#ffb14d" opacity={0.3 * s} />;
        })}

        {GENTE.map((g, i) => {
          const aceso = interpolate(f, [g.em, g.em + 14], [0, 1], calma);
          const vira = i > 0 && f < g.em + 20 && f >= 0 ? -1 : 1;
          const passa = interpolate(f, [g.passa, g.passa + 22, g.passa + 36, g.passa + 54], [0, 1, 1, 0], calma);
          const recebe = i > 0 ? interpolate(f, [g.em - 26, g.em - 4, g.em + 6, g.em + 18], [0, 1, 1, 0], calma) : 0;
          const ergue = interpolate(f, [452 + i * 5, 478 + i * 5], [0, 1], calma);
          const e = ESC * g.esc;
          const inc = 2 + passa * 11 + recebe * 7 - 4 * ergue;
          const hum = i === 0 ? interpolate(f, [0, 150, 212, 262], [0.1, 0.25, 0.6, 1], trava) : interpolate(f, [g.em - 20, g.em + 20], [0.12, 1], trava);
          const m = mix(ergue, mix(Math.max(passa, recebe), { x: 44, y: -34 }, { x: recebe > passa ? 52 : 74, y: -48 }), { x: 48, y: -112 });
          const a = (inc * Math.PI) / 180;
          const y = CHAO + 34;
          const hx = g.x + e * vira * (m.x * Math.cos(a) - m.y * Math.sin(a));
          const hy = y + e * (-114 + m.x * Math.sin(a) + m.y * Math.cos(a));
          const r = (n: number) => mistura(0.18 + 0.82 * aceso, "#1b1e2c", g.roupa[n]);
          return (
            <g key={i}>
              {aceso > 0 ? <circle cx={hx} cy={hy - 40} r={i === 0 ? 290 : 250} fill="url(#haloVe)" opacity={aceso * (0.9 + 0.1 * Math.sin(f / 5 + i * 2))} /> : null}
              <g style={{ filter: `brightness(${0.34 + 0.66 * aceso})` }}>
                <Boneco
                  x={g.x}
                  y={y}
                  esc={e}
                  lado={vira}
                  pes={[{ x: 13 + 10 * passa, y: 0 }, { x: -14 - 8 * passa, y: 0 }]}
                  inclina={inc}
                  mao={mix(ergue, { x: 12, y: 13 }, { x: 20, y: 6 })}
                  maoFundo={m}
                  dobraFundo={1 - 0.5 * ergue}
                  calca={g.calca}
                  sapato={["#2c2130", "#4c3a50"]}
                  roupa={{ cor: r(0), luz: r(1), manga: r(2), mangaFundo: r(3) }}
                  cabeca={{ f: f + i * 23, humor: hum, giro: i === 0 && f < 200 ? interpolate(f, [0, 60, 94, 130, 170], [6, 8, -12, -12, 0], calma) : 6 * Math.max(passa, recebe) - 9 * ergue, olharY: passa > 0.4 || recebe > 0.4 ? 1 : 0, fechado: f > 532, ...g.cab, noite: 0 }}
                />
              </g>
              <g transform={`translate(${hx} ${hy})`}>
                <rect x={-8} y={-30} width={16} height={48} rx={5} fill={mistura(0.3 + 0.7 * aceso, "#23263a", "#fff3dc")} />
                <path d="M -15 2 H 15 L 10 12 H -10 Z" fill={mistura(0.3 + 0.7 * aceso, "#23263a", "#e9c79a")} />
                <path d="M 0 -30 V -37" stroke="#3a2a24" strokeWidth={3} />
                {aceso > 0 ? <g transform="translate(0 -38)"><Chama f={f + i * 11} s={aceso} /></g> : null}
              </g>
            </g>
          );
        })}
        {/* fagulhas que sobem */}
        {Array.from({ length: 22 }, (_, i) => {
          const t = ((f + i * 29) % 120) / 120;
          return <circle key={i} cx={40 + ((i * 193) % 1000) + Math.sin(t * 6 + i) * 22} cy={1420 - 560 * t} r={3 + (i % 3)} fill="#ffcf7a" opacity={interpolate(f, [400, 460], [0, 1], trava) * Math.sin(t * Math.PI) * 0.85} />;
        })}
      </g>
    </svg>
  );
};

export const PalavraVela: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#0b0d16" }}>
    <Audio src={staticFile("palavra-vela.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}>
      <Texto linhas={["Uma luz só", "faz diferença?"]} dura={94} tamanho={128} claro modo="peso" />
    </Sequence>
    <Sequence from={96} durationInFrames={236}>
      <Versiculo dura={236} tamanho={116} grande={["“Assim brilhe", "a luz de vocês", "diante dos", "homens...”"]} resto={[]} fonte="Mateus 5:16" quandoFonte={90} />
    </Sequence>
    <Sequence from={340} durationInFrames={112}>
      <Texto linhas={["Acenda a luz", "de alguém."]} dura={112} tamanho={132} passo={7} claro />
    </Sequence>
    <Sequence from={464}>
      <Texto linhas={["A sua", "não diminui."]} dura={136} tamanho={138} passo={7} claro fica />
    </Sequence>
  </AbsoluteFill>
);
