import { useCurrentFrame } from "remotion";
import { calma } from "./BonecoPalavra";
import { Brilho, Ceu, Ele, Moldura, vai } from "./MolduraPalavra";
import { mistura } from "./PersonagemPalavra";

// Música: Apenas um Rapaz Latino-Americano (Belchior). 1 Samuel 16:7: recém-chegado
// na cidade grande, de mala na mão, ninguém repara nele. Deus acende o coração.

const CHAO = 1640;
const CORACAO = "M 0 26 C -44 -6 -34 -44 -10 -40 Q -2 -38 0 -28 Q 2 -38 10 -40 C 34 -44 44 -6 0 26 Z";
const GENTE = [
  { x0: -260, v: 3.1, s: 1.62, y: -26, cab: "curto" as const },
  { x0: 1320, v: -2.7, s: 1.66, y: -30, cab: "coque" as const },
  { x0: -760, v: 3.4, s: 1.58, y: -22, cab: "topete" as const },
  { x0: 1900, v: -3.2, s: 1.64, y: -28, cab: "curto" as const },
  { x0: 220, v: 2.2, s: 1.6, y: -24, cab: "coque" as const },
];

export const PalavraRapaz: React.FC = () => {
  const f = useCurrentFrame();
  const l = vai(f, [338, 420], [0, 1], calma);
  const c = (a: string, b: string) => mistura(l, a, b);
  const bate = 1 + 0.1 * Math.max(0, Math.sin(f / 5));
  const vence = vai(f, [452, 480], [0, 1], calma);
  const tag = f < 344 ? Math.sin(f / 14) * 12 : 0;
  const cai = Math.max(0, f - 344);
  return (
    <Moldura som="palavra-rapaz" fundo="#15191f" gancho={["Te julgam", "pela roupa?"]} verso={["“...O homem vê", "a aparência,", "mas o Senhor vê", "o coração.”"]} fonte="1 Samuel 16:7" aplica={["Sem fama?", "Sem dinheiro?", "Deus te vê."]} final={["Seu valor", "vem de dentro."]}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <Ceu id="ceuRa" cores={[c("#14181e", "#4a1230"), c("#242a32", "#a12f42"), c("#3b434d", "#ff9a5a")]} />
        {Array.from({ length: 9 }, (_, i) => {
          const h = 330 + ((i * 173) % 260);
          return (
            <g key={i} transform={`translate(${-40 + i * 132} ${CHAO - 60 - h})`}>
              <rect width={124} height={h + 60} fill={c(i % 2 ? "#1b2027" : "#20262e", i % 2 ? "#6b1f3c" : "#7d2844")} />
              {Array.from({ length: 15 }, (_, k) => <rect key={k} x={16 + (k % 3) * 34} y={26 + Math.floor(k / 3) * 58} width={22} height={30} fill={(i * 5 + k * 7) % 4 === 0 || (l > 0.5 && (i + k) % 3 === 0) ? "#ffcf7a" : c("#2c343e", "#93374d")} />)}
            </g>
          );
        })}
        <rect y={CHAO - 60} width={1080} height={420} fill={c("#2d343d", "#5a2238")} />
        <path d={`M 0 ${CHAO - 60} H 1080`} stroke={c("#4a545f", "#ffa86b")} strokeWidth={8} />
        <path d={`M 0 ${CHAO + 120} H 1080`} stroke={c("#3a424c", "#7a3048")} strokeWidth={8} strokeDasharray="90 60" />
        <Brilho id="luzRa" cor="#ffd08a" x={540} y={CHAO - 170} r={440} o={l * 0.95} />
        {GENTE.map((g, i) => {
          const passo = Math.abs(g.v) * Math.min(f, 380) + Math.abs(g.v) * 0.25 * Math.max(0, f - 380);
          const x = ((((g.x0 + Math.sign(g.v) * passo + 300) % 1680) + 1680) % 1680) - 300;
          return (
            <g key={i}>
              <Ele f={f + i * 31} x={x} y={CHAO + g.y} esc={g.s} lado={Math.sign(g.v)} andado={passo} anda={1} humor={0.35 + 0.5 * l} roupa={{ cor: c("#3a424c", "#5f4a68"), luz: c("#4d5762", "#83698c"), manga: c("#303740", "#4e3c57"), mangaFundo: c("#272d35", "#3e2f46") }} calca={["#1e232a", "#2a3038"]} sapato={["#12151a", "#1b2026"]} cabeca={{ penteado: g.cab, noite: 0.9 * (1 - l) + 0.15, giro: 3 }} />
              <g transform={`translate(${x + 8 * Math.sign(g.v)} ${CHAO + g.y - 215 * (g.s / 1.6)}) scale(${0.62 * l * bate})`}><path d={CORACAO} fill="#ffc46b" /></g>
            </g>
          );
        })}
        <ellipse cx={540} cy={CHAO + 82} rx={90} ry={13} fill="#0b0d11" opacity={0.4} />
        {/* mala */}
        <g transform={`translate(${vai(vence, [0, 1], [590, 700])} ${CHAO + 78})`}>
          <path d="M -26 -96 V -118 H 26 V -96" stroke="#7a4a26" strokeWidth={10} fill="none" />
          <rect x={-66} y={-98} width={132} height={98} rx={12} fill="#b8713a" />
          <path d="M -34 -98 V 0 M 34 -98 V 0" stroke="#8a5228" strokeWidth={12} />
        </g>
        <Ele f={f} x={540} y={CHAO + 80} esc={1.62} vence={vence} mao={vence > 0 ? undefined : { x: 30, y: 20 }} humor={vai(f, [0, 200, 338, 400], [0.12, 0.2, 0.3, 1])} roupa={{ cor: c("#8b8577", "#f3ead6"), luz: c("#a7a090", "#fffaf0"), manga: c("#777163", "#ddd1b8"), mangaFundo: c("#615c50", "#c4b799") }} inclina={vai(f, [0, 340, 400], [8, 8, 0])} cabeca={{ giro: vai(f, [0, 40, 80, 150, 190, 338, 390], [10, 10, -10, -10, 8, 8, -14], calma), fechado: f > 540 }} />
        {/* etiqueta de julgamento, que cai */}
        {cai < 60 ? (
          <g transform={`translate(${560 + cai * 2} ${CHAO - 122 + cai * cai * 0.16}) rotate(${tag + cai * 6})`} opacity={vai(f, [16, 30], [0, 1])}>
            <path d="M 0 0 V 26" stroke="#e9dfca" strokeWidth={4} />
            <path d="M -30 38 L 0 22 L 30 38 V 104 H -30 Z" fill="#e9dfca" />
            <path d="M -14 58 H 14 M -14 74 H 14 M -14 90 H 4" stroke="#8b8577" strokeWidth={6} />
          </g>
        ) : null}
        <g transform={`translate(560 ${CHAO - 150}) scale(${1.15 * l * bate})`}><path d={CORACAO} fill="#ff5a4d" stroke="#ffe2b0" strokeWidth={5} /></g>
      </svg>
    </Moldura>
  );
};
