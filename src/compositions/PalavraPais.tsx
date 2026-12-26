import { useCurrentFrame } from "remotion";
import { calma } from "./BonecoPalavra";
import { Brilho, Ceu, Ele, Moldura, vai } from "./MolduraPalavra";
import { mistura } from "./PersonagemPalavra";

// Música: Como Nossos Pais (Belchior). Êxodo 20:12: o menino anda atrás do pai.
// O tempo passa, o cabelo do pai branqueia, e agora é o filho que dá o braço.

const CHAO = 1610;

export const PalavraPais: React.FC = () => {
  const f = useCurrentFrame();
  const l = vai(f, [300, 372], [0, 1], calma); // passagem dos anos
  const c = (a: string, b: string) => mistura(l, a, b);
  const wx = vai(f, [0, 330, 470, 530], [0, 900, 1230, 1310]);
  const anda = vai(f, [500, 530], [1, 0]);
  const filhoX = vai(f, [300, 372, 420, 460], [330, 330, 420, 508], calma);
  const esc = vai(f, [300, 372], [0.86, 1.5], calma);
  const junto = vai(f, [420, 462], [0, 1], calma);
  const paiX = 665;
  const passo = wx * 1.05;
  return (
    <Moldura som="palavra-pais" fundo="#2a1a36" gancho={["Seu pai já", "foi seu herói?"]} verso={["“Honra teu pai", "e tua mãe,", "a fim de que", "tenhas vida", "longa...”"]} fonte="Êxodo 20:12" aplica={["Um dia, quem", "ampara é você."]} final={["Liga pra eles", "hoje."]}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <Ceu id="ceuPa" cores={[c("#1f4a63", "#3a1f4d"), c("#4b8c96", "#a8455a"), c("#f2d79a", "#ffb35c")]} />
        <Brilho id="solPa" cor="#ffe2a0" x={540} y={1330} r={520} o={0.8} />
        <circle cx={540} cy={vai(f, [0, 600], [1180, 1360])} r={104} fill={c("#fff3cd", "#ffdf9a")} />
        <g transform={`translate(${-wx * 0.12} 0)`}><path d="M -100 1920 V 1400 Q 120 1290 330 1380 T 760 1350 T 1180 1390 T 1500 1340 V 1920 Z" fill={c("#5f9a8c", "#7d3a55")} /></g>
        <g transform={`translate(${-wx * 0.28} 0)`}><path d="M -100 1920 V 1480 Q 200 1410 480 1470 T 1040 1460 T 1700 1470 V 1920 Z" fill={c("#3f7d6d", "#5d2b48")} /></g>
        <g transform={`translate(${-wx} 0)`}>
          {[-60, 330, 780, 1170, 1560, 2010, 2380].map((x, i) => (
            <g key={x} transform={`translate(${x} ${CHAO - 30}) scale(${0.9 + (i % 3) * 0.14})`}>
              <path d="M -12 0 L -6 -170 H 8 L 14 0 Z M 0 -120 L 46 -176 M 0 -90 L -40 -150" fill={c("#5b4030", "#3a1c2c")} stroke={c("#5b4030", "#3a1c2c")} strokeWidth={8} />
              {[[0, -250, 82], [-58, -196, 58], [62, -200, 60]].map(([a, b, r], k) => <circle key={k} cx={a + Math.sin(f / 30 + i) * 3} cy={b} r={r} fill={k ? c("#5fae7f", "#d9643e") : c("#74c08c", "#f08a45")} />)}
            </g>
          ))}
        </g>
        <rect y={CHAO - 34} width={1080} height={400} fill={c("#d9b77c", "#8a4650")} />
        <path d={`M 0 ${CHAO - 34} H 1080`} stroke={c("#f7e2ae", "#d9795f")} strokeWidth={12} />
        <g transform={`translate(${-(wx % 180)} 0)`}>{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${i * 180} ${CHAO + 130} h 70 M ${i * 180 + 90} ${CHAO + 210} h 44`} stroke={c("#c09c62", "#73363f")} strokeWidth={10} strokeLinecap="round" />)}</g>
        {/* folhas levadas pelo vento enquanto os anos passam */}
        {Array.from({ length: 26 }, (_, i) => {
          const t = (f - 292 - (i % 9) * 5) / 74;
          return t > 0 && t < 1 ? <path key={i} transform={`translate(${1140 - 1300 * t} ${1090 + ((i * 97) % 480) + Math.sin(t * 9 + i) * 40}) rotate(${t * 700 + i * 40})`} d="M 0 -20 Q 18 0 0 20 Q -18 0 0 -20 Z" fill={i % 2 ? "#ffb35c" : "#f0703f"} /> : null;
        })}
        <ellipse cx={paiX} cy={CHAO + 40} rx={84} ry={11} fill="#2a1420" opacity={0.3} />
        <ellipse cx={filhoX} cy={CHAO + 40} rx={56 * esc} ry={8 * esc} fill="#2a1420" opacity={0.3} />
        <Ele f={f + 30} x={paiX} y={CHAO + 38} esc={1.5} andado={passo} anda={anda * (1 - 0.35 * l)} humor={0.95} inclina={vai(l, [0, 1], [2, 13])} roupa={{ cor: c("#3f6fae", "#5c6f92"), luz: c("#6a97d0", "#8596b5"), manga: c("#335c93", "#4d5f80"), mangaFundo: c("#28497a", "#3c4b68") }} calca={["#4a3a34", "#665045"]} sapato={["#3a2420", "#5a3a2c"]} cabeca={{ penteado: "curto", corCabelo: c("#2f1d18", "#eee6dc"), giro: vai(f, [0, 60, 110, 420, 470], [0, 0, -4, 4, -10], calma), fechado: f > 540 }} />
        <Ele f={f} x={filhoX} y={CHAO + 38} esc={esc} andado={passo} anda={anda} humor={vai(f, [0, 420, 460], [0.9, 0.8, 1])} inclina={2} maoFundo={junto > 0 ? { x: 20 + 56 * junto, y: 12 - 44 * junto } : undefined} roupa={{ cor: "#e8a02f", luz: "#ffc968", manga: "#c98522", mangaFundo: "#a86c17" }} cabeca={{ giro: vai(f, [0, 300, 372, 460], [-18, -18, -4, -4], calma) }} />
      </svg>
    </Moldura>
  );
};
