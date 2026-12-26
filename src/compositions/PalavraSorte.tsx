import { useCurrentFrame } from "remotion";
import { calma } from "./BonecoPalavra";
import { Ceu, Ele, Fagulhas, Moldura, vai } from "./MolduraPalavra";
import { FONTE } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Música: Sujeito de Sorte (Belchior). 2 Coríntios 4:9: a vida bate três vezes,
// ele cai três vezes, e levanta como um joão-bobo.

const CHAO = 1640;
const SOCOS = [
  { em: 34, lado: 1, t: "não" },
  { em: 134, lado: -1, t: "conta" },
  { em: 238, lado: 1, t: "tombo" },
];

const Luva: React.FC<{ t: string; lado: number }> = ({ t, lado }) => (
  <g>
    <g transform={`scale(${lado} 1)`}>
      <rect x={120} y={-62} width={900} height={124} rx={20} fill="#5b1620" />
      <rect x={104} y={-76} width={86} height={152} rx={22} fill="#fff1d6" />
      <path d="M 120 -86 H 20 C -78 -92 -122 -46 -118 12 C -116 74 -66 92 0 88 H 120 Z" fill="#c9303a" />
      <path d="M -40 -84 C -60 -140 40 -150 78 -96 L 74 -58 C 30 -88 0 -70 -40 -84 Z" fill="#e2525a" />
      <path d="M -92 -34 Q -76 -62 -40 -66" stroke="#f58b8b" strokeWidth={10} strokeLinecap="round" fill="none" />
    </g>
    <text x={lado * 6} y={24} textAnchor="middle" fontFamily={FONTE} fontSize={54} fill="#fff6e6">{t}</text>
  </g>
);

export const PalavraSorte: React.FC = () => {
  const f = useCurrentFrame();
  const l = vai(f, [330, 372, 480], [0, 0.6, 1]);
  const c = (a: string, b: string) => mistura(l, a, b);
  // Cai para longe do soco, fica no chão e volta balançando.
  const gira = SOCOS.reduce((g, s) => {
    const t = f - s.em;
    if (t < 0 || t > 100) return g;
    const cai = vai(t, [0, 9], [0, -80 * s.lado]);
    const volta = t < 38 ? 1 : Math.exp(-(t - 38) / 13) * Math.cos((t - 38) / 6.2);
    return g + (t < 9 ? cai : -80 * s.lado * volta);
  }, 0);
  const vence = vai(f, [430, 456], [0, 1], calma);
  const pulo = f > 470 ? Math.abs(Math.sin((f - 470) / 9)) * 26 * vai(f, [470, 480, 570, 590], [0, 1, 1, 0]) : 0;
  return (
    <Moldura som="palavra-sorte" fundo="#1d1408" gancho={["A vida te", "derrubou", "esse ano?"]} verso={["“...abatidos,", "mas não", "destruídos.”"]} fonte="2 Coríntios 4:9" aplica={["Cair não é", "o fim."]} final={["Quem está", "com Deus", "levanta."]}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <Ceu id="ceuSo" cores={[c("#1a1207", "#8f4a06"), c("#33220c", "#d9820f"), c("#533811", "#ffc93a")]} />
        <g transform={`translate(540 ${CHAO - 160}) rotate(${f * 0.25})`} opacity={0.32 * l}>
          {Array.from({ length: 16 }, (_, i) => <path key={i} transform={`rotate(${i * 22.5})`} d="M 0 0 L -150 -2500 H 150 Z" fill="#ffe27a" />)}
        </g>
        <circle cx={540} cy={CHAO - 160} r={330} fill={c("#6b4a18", "#ffe27a")} opacity={0.55} />
        <rect y={CHAO} width={1080} height={400} fill={c("#241808", "#a04f10")} />
        <rect y={CHAO} width={1080} height={18} fill={c("#5a3d14", "#ffdc6b")} />
        <Fagulhas f={f} x={540} y={CHAO - 10} o={vence} cor="#fff4c2" largo={900} />
        <ellipse cx={540} cy={CHAO + 40} rx={90 + Math.abs(gira)} ry={13} fill="#120b03" opacity={0.4} />
        <g transform={`rotate(${gira} 540 ${CHAO + 36})`}>
          <Ele f={f} x={540} y={CHAO + 38 - pulo} esc={1.75} vence={vence} humor={vai(f, [0, 130, 300, 340, 380], [0.1, 0.2, 0.42, 0.5, 1])} roupa={{ cor: c("#7a5a1c", "#1f7a6d"), luz: c("#9a7730", "#38a897"), manga: c("#634813", "#17655a"), mangaFundo: c("#4d370d", "#104c44") }} inclina={vai(f, [0, 330, 380], [6, 6, -3])} cabeca={{ giro: vai(f, [0, 330, 380, 450], [6, 0, -8, -18]), fechado: Math.abs(gira) > 55 || f > 545 }} />
        </g>
        {SOCOS.map((s) => {
          const d = vai(f, [s.em - 13, s.em, s.em + 9, s.em + 34], [900, 150, 110, 1000]);
          return d < 890 ? <g key={s.t} transform={`translate(${540 + s.lado * d} ${CHAO - 250})`}><Luva t={s.t} lado={s.lado} /></g> : null;
        })}
        {SOCOS.map((s) => {
          const t = vai(f, [s.em, s.em + 16], [0, 1]);
          return t > 0 && t < 1 ? <g key={s.t} transform={`translate(${540 + s.lado * 40} ${CHAO - 270})`} stroke="#fff1c4" strokeWidth={12} strokeLinecap="round" opacity={1 - t}>{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} transform={`rotate(${i * 45})`} d={`M 0 ${-70 - 120 * t} V ${-110 - 150 * t}`} />)}</g> : null;
        })}
      </svg>
    </Moldura>
  );
};
