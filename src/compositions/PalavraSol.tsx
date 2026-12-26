import { useCurrentFrame } from "remotion";
import { calma } from "./BonecoPalavra";
import { Brilho, Ceu, Ele, Estrelas, Moldura, vai } from "./MolduraPalavra";
import { mistura } from "./PersonagemPalavra";

// Música: O Sol (Vitor Kley). João 8:12: no escuro, uma luzinha aparece. Ele vai atrás, e
// por onde a luz passa o dia nasce.

const CHAO = 1620;

const Campo: React.FC<{ v: number; id: string; wx: number; f: number }> = ({ v, id, wx, f }) => {
  const c = (a: string, b: string) => mistura(v, a, b);
  return (
    <g>
      <Ceu id={`ceu${id}`} cores={[c("#070b18", "#0e6a8c"), c("#0d1428", "#35a3b8"), c("#141d36", "#ffe3a0")]} />
      {v ? null : <Estrelas f={f} o={0.5} />}
      <g transform={`translate(${-wx * 0.1} 0)`}><path d="M -50 1920 V 1420 Q 160 1290 380 1400 T 820 1370 T 1400 1400 V 1920 Z" fill={c("#111a30", "#6fc0a0")} /></g>
      <g transform={`translate(${-wx * 0.25} 0)`}><path d="M -50 1920 V 1500 Q 260 1420 560 1490 T 1100 1480 T 1700 1490 V 1920 Z" fill={c("#0d1526", "#3f9d7c")} />
        {[180, 620, 1080, 1500].map((x) => <g key={x} transform={`translate(${x} 1482)`}><rect x={-42} y={-70} width={84} height={76} fill={c("#18223c", "#fff0d2")} /><path d="M -56 -66 L 0 -116 L 56 -66 Z" fill={c("#10182c", "#e8604a")} /><rect x={-12} y={-34} width={24} height={40} fill={c("#0b1120", "#8a4a34")} /></g>)}
      </g>
      <rect y={CHAO - 36} width={1080} height={420} fill={c("#0a101e", "#2b7d58")} />
      <path d={`M 0 ${CHAO - 36} H 1080`} stroke={c("#1b2743", "#b9e07a")} strokeWidth={10} />
      <g transform={`translate(${-wx} 0)`}>
        {Array.from({ length: 40 }, (_, i) => {
          const y = CHAO + 20 + ((i * 71) % 240);
          return <g key={i} transform={`translate(${-80 + i * 66} ${y}) scale(${0.8 + (i % 3) * 0.2})`}><path d="M 0 10 V -46" stroke={c("#1b2743", "#8fd06a")} strokeWidth={6} />{v ? [0, 60, 120, 180, 240, 300].map((a) => <ellipse key={a} transform={`rotate(${a + Math.sin(f / 18 + i) * 7} 0 -54)`} cy={-70} rx={8} ry={15} fill={["#ffd23c", "#ffffff", "#ff8a5c"][i % 3]} />) : <ellipse cy={-54} rx={9} ry={14} fill="#24324f" />}<circle cy={-54} r={v ? 8 : 0} fill="#b5651c" /></g>;
        })}
      </g>
    </g>
  );
};

export const PalavraSol: React.FC = () => {
  const f = useCurrentFrame();
  const wx = vai(f, [96, 440], [0, 1120]) + vai(f, [0, 96], [0, 40]);
  const anda = vai(f, [0, 90, 104, 430, 444], [0.25, 0.25, 1, 1, 0]);
  const sx = vai(f, [0, 90, 340, 440], [930, 860, 800, 720], calma);
  const sy = vai(f, [0, 90, 340, 440, 520], [1390, 1330, 1290, 1150, 1090], calma) + Math.sin(f / 15) * 12;
  const r = vai(f, [0, 60, 330, 430], [60, 170, 330, 3200], calma);
  const tam = vai(f, [0, 60, 330, 440], [16, 34, 56, 116], calma);
  const l = vai(f, [330, 410], [0, 1]);
  const c = (a: string, b: string) => mistura(l, a, b);
  const vence = vai(f, [446, 474], [0, 1], calma);
  return (
    <Moldura som="palavra-sol" fundo="#070b18" gancho={["Tá tudo", "escuro aí?"]} verso={["“...Eu sou a luz", "do mundo.", "Quem me segue,", "nunca andará", "em trevas...”"]} fonte="Jesus, em João 8:12" aplica={["Não precisa", "ver tudo.", "Só seguir."]} final={["Vai atrás", "da Luz."]}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <defs>
          <radialGradient id="bordaSo"><stop offset="0.35" stopColor="#fff" /><stop offset="1" stopColor="#000" /></radialGradient>
          <mask id="abreSo" maskUnits="userSpaceOnUse" x={0} y={0} width={1080} height={1920}><circle cx={sx} cy={sy} r={r * 1.5} fill="url(#bordaSo)" /></mask>
        </defs>
        <Campo v={0} id="SlA" wx={wx} f={f} />
        <g mask="url(#abreSo)" opacity={vai(f, [0, 330, 400], [0.55, 0.85, 1])}><Campo v={1} id="SlB" wx={wx} f={f} /></g>
        <Brilho id="luzSl" cor="#ffe48f" x={sx} y={sy} r={Math.min(r * 1.25, 560)} o={0.95} />
        <g transform={`translate(${sx} ${sy}) rotate(${f * 0.8})`}>
          {Array.from({ length: 10 }, (_, i) => <path key={i} transform={`rotate(${i * 36})`} d={`M 0 ${-tam * 1.28} V ${-tam * (1.55 + 0.1 * Math.sin(f / 6 + i))}`} stroke="#ffd23c" strokeWidth={tam * 0.16} strokeLinecap="round" />)}
          <circle r={tam} fill="#ffd23c" />
          <circle r={tam * 0.78} fill="#fff0a6" />
        </g>
        <ellipse cx={400} cy={CHAO + 38} rx={80} ry={11} fill="#04070f" opacity={0.35} />
        <Ele f={f} x={400} y={CHAO + 36} esc={1.5} andado={wx} anda={anda} vence={vence} humor={vai(f, [0, 80, 130, 330, 400], [0.05, 0.15, 0.4, 0.62, 1])} maoFundo={vence > 0 ? undefined : { x: vai(f, [100, 130], [20, 62], calma), y: vai(f, [100, 130], [12, -66], calma) }} inclina={vai(f, [0, 90, 120, 440], [12, 10, 7, -3])} roupa={{ cor: c("#2b3f63", "#f07a3c"), luz: c("#466290", "#ffa468"), manga: c("#233453", "#d2622a"), mangaFundo: c("#1a2740", "#ad4d1f") }} cabeca={{ noite: 0.45 * (1 - l), giro: vai(f, [0, 70, 100, 440, 474], [16, 16, -8, -10, -20], calma), olharY: f > 90 ? -1 : 1.5, fechado: f > 545 }} />
      </svg>
    </Moldura>
  );
};
