import { useCurrentFrame } from "remotion";
import { calma } from "./BonecoPalavra";
import { Ceu, Ele, Moldura, vai } from "./MolduraPalavra";
import { mistura } from "./PersonagemPalavra";

// Provérbios 14:30: de olho no jardim do vizinho, ele deixa o dele secar. Quando vira
// de costas para a cerca e rega o próprio, tudo floresce.

const CHAO = 1600;

const Flor: React.FC<{ x: number; y: number; s: number; v: number; cor: string; f: number }> = ({ x, y, s, v, cor, f }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M 0 0 Q ${(1 - v) * 26} ${-50 - 40 * v} ${(1 - v) * 50 + Math.sin(f / 19 + x) * 4} ${-48 - 66 * v}`} stroke={mistura(v, "#8a7446", "#5fb35a")} strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d="M 2 -20 Q 34 -40 46 -24 Q 26 -8 2 -20 Z" fill={mistura(v, "#94804e", "#74c768")} />
    <g transform={`translate(${(1 - v) * 50 + Math.sin(f / 19 + x) * 4} ${-48 - 66 * v}) scale(${0.45 + 0.65 * v})`}>
      {[0, 60, 120, 180, 240, 300].map((a) => <ellipse key={a} transform={`rotate(${a})`} cy={-24} rx={13} ry={22} fill={mistura(v, "#a08a58", cor)} />)}
      <circle r={12} fill={mistura(v, "#7a663a", "#ffd23c")} />
    </g>
  </g>
);

export const PalavraInveja: React.FC = () => {
  const f = useCurrentFrame();
  const vira = f >= 346;
  const l = vai(f, [350, 440], [0, 1], calma);
  const c = (a: string, b: string) => mistura(l, a, b);
  const x = vai(f, [350, 384], [545, 470], calma);
  const rega = vai(f, [356, 372, 446, 460], [0, 1, 1, 0], calma);
  const vence = vai(f, [462, 486], [0, 1], calma);
  const mao = { x: 40, y: -6 - 22 * rega };
  const lado = vira ? -1 : 1;
  const inc = vai(f, [0, 90, 130, 340, 352], [4, 8, 14, 14, 3], calma);
  const R = (inc * Math.PI) / 180;
  const px = x + lado * 1.6 * (mao.x * Math.cos(R) - mao.y * Math.sin(R));
  const py = CHAO + 40 + 1.6 * (-114 + mao.x * Math.sin(R) + mao.y * Math.cos(R));
  const cores = ["#ff7a8a", "#ffb13c", "#ffffff", "#c98aff"];
  return (
    <Moldura som="palavra-inveja" fundo="#24331f" gancho={["A grama do", "vizinho é", "mais verde?"]} verso={["“O coração em paz", "dá vida ao corpo,", "mas a inveja", "apodrece os ossos.”"]} fonte="Provérbios 14:30" aplica={["Para de olhar.", "Rega a sua."]} final={["A sua também", "floresce."]}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <Ceu id="ceuIn" cores={[c("#2b3524", "#0f5a52"), c("#56603c", "#2f9a7c"), c("#94925a", "#ffe7a0")]} />
        <circle cx={250} cy={1160} r={96} fill={c("#c9bf82", "#fff1ae")} opacity={0.9} />
        {/* casas dos dois lados */}
        {[[90, c("#9a8a66", "#ffd9a0"), c("#6b5a40", "#e8604a")], [760, "#ffe3b8", "#d9583f"]].map(([hx, p, t], i) => (
          <g key={i} transform={`translate(${hx} ${CHAO - 20})`}>
            <rect y={-250} width={260} height={250} fill={p as string} /><path d="M -34 -244 L 130 -372 L 294 -244 Z" fill={t as string} />
            <rect x={40} y={-180} width={70} height={74} rx={6} fill={i || l > 0.5 ? "#7fc4d6" : "#5f6a5c"} /><rect x={152} y={-140} width={68} height={140} rx={6} fill={i ? "#8a4a34" : c("#5a4a34", "#8a4a34")} />
          </g>
        ))}
        <rect y={CHAO - 20} width={640} height={400} fill={c("#8a7a4c", "#4fae5a")} />
        <rect x={640} y={CHAO - 20} width={440} height={400} fill="#4fae5a" />
        {l < 0.7 ? <path d={`M 60 ${CHAO + 120} l 70 30 l 40 -20 M 260 ${CHAO + 210} l 60 -30 l 60 24 M 400 ${CHAO + 110} l 60 34`} stroke="#6d5f38" strokeWidth={7} fill="none" strokeLinecap="round" opacity={1 - l} /> : null}
        <Ele f={f + 40} x={890} y={CHAO + 14} esc={1.45} lado={-1} humor={1} mao={{ x: 40, y: -26 }} roupa={{ cor: "#c98aff", luz: "#e3c2ff", manga: "#a968e0", mangaFundo: "#8a4cc0" }} cabeca={{ penteado: "coque", giro: 2 }} />
        {/* plantas do vizinho */}
        {[[720, 40, 0.9], [810, 150, 1.2], [930, 100, 1.05], [1020, 60, 0.95], [1000, 210, 1.2], [700, 230, 1.15]].map(([a, b, s], i) => <Flor key={i} x={a} y={CHAO + b} s={s} v={1} cor={cores[i % 4]} f={f} />)}
        {/* cerca */}
        {[0, 1, 2].map((i) => <path key={i} transform={`translate(${612 + i * 24} ${CHAO + i * 92})`} d="M -17 0 V -170 L 0 -196 L 17 -170 V 0 Z" fill="#fff4dc" stroke="#d9c6a0" strokeWidth={5} />)}
        <Ele f={f} x={x} y={CHAO + 40} esc={1.6} lado={lado} pes={[{ x: 12, y: 0 }, { x: -12, y: 0 }]} mao={vence > 0 ? { x: 40 - 104 * vence, y: -6 - 86 * vence } : mao} maoFundo={vence > 0 ? { x: 20 + 52 * vence, y: 12 - 108 * vence } : undefined} inclina={inc} humor={vai(f, [0, 100, 200, 346, 390, 450], [0.35, 0.2, 0.05, 0.05, 0.6, 1])} roupa={{ cor: c("#7f8f3a", "#ff7a5c"), luz: c("#9cab55", "#ffa68c"), manga: c("#6a782f", "#e06045"), mangaFundo: c("#556124", "#b94c34") }} cabeca={{ tomPele: "claro", giro: vai(f, [0, 90, 130, 346, 352, 460, 490], [4, 0, -6, -6, 10, 10, -14], calma), fechado: f > 545 }} />
        {/* regador */}
        {vence < 0.5 ? (
          <g transform={`translate(${px} ${py + 12}) scale(${lado} 1) rotate(${34 * rega})`} opacity={1 - 2 * vence}>
            <path d="M -30 0 Q 0 -36 30 0" stroke="#3b7fb0" strokeWidth={9} fill="none" />
            <path d="M -36 0 H 36 L 42 66 H -42 Z" fill="#4f9fd4" /><path d="M 36 46 L 92 6 M 84 -6 L 100 16" stroke="#4f9fd4" strokeWidth={14} strokeLinecap="round" />
          </g>
        ) : <g transform={`translate(560 ${CHAO + 150})`}><path d="M -30 0 Q 0 -36 30 0" stroke="#3b7fb0" strokeWidth={9} fill="none" /><path d="M -36 0 H 36 L 42 66 H -42 Z" fill="#4f9fd4" /><path d="M -36 46 L -86 10" stroke="#4f9fd4" strokeWidth={14} strokeLinecap="round" /></g>}
        {rega > 0.2 ? Array.from({ length: 16 }, (_, i) => { const t = ((f * 1.6 + i * 9) % 44) / 44; return <path key={i} transform={`translate(${px - 98 - 130 * t - (i % 4) * 14} ${py + 70 + 190 * t * t})`} d="M 0 -12 Q 9 4 0 9 Q -9 4 0 -12 Z" fill="#9fdcf5" opacity={rega * (1 - t * 0.5)} />; }) : null}
        {/* jardim dele */}
        {[[70, 40, 0.95], [170, 130, 1.2], [270, 60, 1], [360, 160, 1.15], [90, 240, 1.25], [250, 250, 1.1], [420, 260, 1.05]].map(([a, b, s], i) => <Flor key={i} x={a} y={CHAO + b} s={s} v={vai(f, [384 + i * 9, 424 + i * 9], [0, 1], calma)} cor={cores[(i + 1) % 4]} f={f} />)}
        {l > 0.6 ? [0, 1].map((i) => <g key={i} transform={`translate(${220 + i * 130 + Math.sin(f / 21 + i * 3) * 80} ${1360 + Math.cos(f / 17 + i) * 50})`}><ellipse cx={-12} rx={14 * Math.abs(Math.sin(f / 3 + i))} ry={18} fill="#ffb13c" /><ellipse cx={12} rx={14 * Math.abs(Math.sin(f / 3 + i))} ry={18} fill="#ffb13c" /><rect x={-3} y={-15} width={6} height={30} rx={3} fill="#5a3a24" /></g>) : null}
      </svg>
    </Moldura>
  );
};
