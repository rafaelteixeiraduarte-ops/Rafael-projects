import { useCurrentFrame } from "remotion";
import { calma } from "./BonecoPalavra";
import { Brilho, Ceu, Ele, Fagulhas, Moldura, vai } from "./MolduraPalavra";
import { mistura } from "./PersonagemPalavra";

// Efésios 4:26: brigados, um de costas para o outro, com o sol descendo. Antes de ele
// sumir, os dois se viram e dão as mãos.

const CHAO = 1600;

const Rabisco: React.FC<{ x: number; y: number; f: number; o: number }> = ({ x, y, f, o }) => {
  let d = "";
  for (let i = 0; i <= 90; i++) { const a = i * 0.62 + f * 0.05; const r = 30 + 26 * Math.sin(i * 1.7); d += `${i ? "L" : "M"} ${(Math.cos(a) * (r + 20)).toFixed(1)} ${(Math.sin(a * 1.13) * r * 0.75).toFixed(1)} `; }
  return <path transform={`translate(${x} ${y}) scale(${0.5 + 0.5 * o})`} d={d} stroke="#1b0d16" strokeWidth={7} fill="none" strokeLinejoin="round" opacity={o} />;
};

export const PalavraBriga: React.FC = () => {
  const f = useCurrentFrame();
  const l = vai(f, [344, 440], [0, 1], calma);
  const c = (a: string, b: string) => mistura(l, a, b);
  const sol = vai(f, [0, 340, 600], [1130, 1450, 1500]);
  const eleV = f >= 350; // ele se vira primeiro
  const elaV = f >= 388;
  const ex = vai(f, [0, 354, 396], [330, 330, 432], calma);
  const ax = vai(f, [0, 392, 430], [750, 750, 662], calma);
  const mao = vai(f, [372, 398], [0, 1], calma);
  const maoB = vai(f, [404, 432], [0, 1], calma);
  const sobe = vai(f, [464, 490], [0, 1], calma) * (0.9 + 0.1 * Math.sin(f / 8));
  const alcance = { x: 68, y: -34 - 62 * sobe };
  const bravo = vai(f, [0, 200, 340, 356], [0.75, 0.55, 0.4, 0]);
  const bravoB = vai(f, [0, 200, 388, 408], [0.75, 0.6, 0.45, 0]);
  return (
    <Moldura som="palavra-briga" fundo="#2b1426" gancho={["Brigou com", "quem você", "ama?"]} verso={["“...Apaziguem", "a sua ira antes", "que o sol", "se ponha.”"]} fonte="Efésios 4:26" aplica={["Engole", "o orgulho.", "Vai lá."]} final={["Faz as pazes", "hoje."]}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <Ceu id="ceuBr" cores={[c("#2a1326", "#2a1a5e"), c("#6b2433", "#b8407a"), c("#c25a35", "#ffb45e")]} />
        <Brilho id="solBr" cor="#ffd98a" x={540} y={sol} r={vai(l, [0, 1], [380, 600])} o={0.85} />
        <circle cx={540} cy={sol} r={170} fill={c("#ff9a4d", "#ffe08a")} />
        {[0, 1, 2].map((i) => <ellipse key={i} cx={160 + i * 390 + Math.sin(f / 60 + i) * 30} cy={1090 + (i % 2) * 110} rx={150} ry={18} fill={c("#8a3140", "#ff9f7a")} opacity={0.65} />)}
        <path d="M -20 1920 V 1500 Q 180 1410 380 1480 T 760 1470 T 1100 1500 V 1920 Z" fill={c("#4a1c2c", "#6b2a63")} />
        <path d={`M -20 1920 V ${CHAO + 20} Q 540 ${CHAO - 30} 1100 ${CHAO + 20} V 1920 Z`} fill={c("#2f121f", "#3f1a4d")} />
        <path d={`M -20 ${CHAO + 20} Q 540 ${CHAO - 30} 1100 ${CHAO + 20}`} stroke={c("#8a3a35", "#ffb27a")} strokeWidth={9} fill="none" />
        {/* rachadura entre os dois, que se fecha */}
        <path d={`M ${540 - 34 * (1 - l)} ${CHAO - 4} L 528 ${CHAO + 80} L 552 ${CHAO + 150} L 536 ${CHAO + 320} L 552 ${CHAO + 320} L ${552 + 22 * (1 - l)} ${CHAO + 150} L ${528 + 26 * (1 - l)} ${CHAO + 80} L ${540 + 34 * (1 - l)} ${CHAO - 4} Z`} fill="#14060e" opacity={1 - l} />
        {Array.from({ length: 16 }, (_, i) => { const g = vai(f, [430 + i * 3, 460 + i * 3], [0, 1], calma); const x = 40 + i * 67; return g > 0 ? <g key={i} transform={`translate(${x} ${CHAO + 80 + ((i * 53) % 190)}) scale(${g})`}><path d="M 0 0 V -40" stroke="#8a4f9c" strokeWidth={6} />{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} transform={`rotate(${a} 0 -46)`} cy={-60} rx={8} ry={13} fill={i % 2 ? "#ffb45e" : "#ff8fa8"} />)}<circle cy={-46} r={6} fill="#fff0c0" /></g> : null; })}
        <ellipse cx={ex} cy={CHAO + 40} rx={84} ry={11} fill="#14060e" opacity={0.4} /><ellipse cx={ax} cy={CHAO + 40} rx={84} ry={11} fill="#14060e" opacity={0.4} />
        <Ele f={f + 33} x={ax} y={CHAO + 38} esc={1.62} lado={elaV ? -1 : 1} andado={Math.abs(ax - 750) * 1.2} anda={vai(f, [390, 396, 424, 432], [0, 1, 1, 0])} mao={maoB > 0 ? undefined : { x: 34, y: -26 }} maoFundo={maoB > 0 ? { x: 20 + (alcance.x - 20) * maoB, y: 12 + (alcance.y - 12) * maoB } : { x: 30, y: -34 }} inclina={vai(f, [0, 388, 400], [-3, -3, 3])} humor={vai(f, [0, 360, 388, 430], [0.05, 0.1, 0.35, 1])} roupa={{ cor: "#2fa39a", luz: "#66d1c6", manga: "#23857d", mangaFundo: "#1a6861" }} calca={["#3d2f55", "#554373"]} cabeca={{ penteado: "coque", raiva: bravoB * 0.7, giro: vai(f, [0, 360, 376, 388, 420], [-8, -8, 4, 4, -4], calma), fechado: f > 540 || (f > 30 && f < 150) }} />
        <Ele f={f} x={ex} y={CHAO + 38} esc={1.68} lado={eleV ? 1 : -1} andado={(ex - 330) * 1.2} anda={vai(f, [352, 358, 390, 398], [0, 1, 1, 0])} mao={mao > 0 ? undefined : { x: 34, y: -26 }} maoFundo={mao > 0 ? { x: 20 + (alcance.x - 20) * mao, y: 12 + (alcance.y - 12) * mao } : { x: 30, y: -34 }} inclina={vai(f, [0, 200, 340, 356], [-3, 3, 10, 3], calma)} humor={vai(f, [0, 200, 340, 380, 430], [0.05, 0.12, 0.2, 0.5, 1])} roupa={{ cor: "#f0a83a", luz: "#ffd07a", manga: "#cf8a22", mangaFundo: "#a86c17" }} cabeca={{ raiva: bravo * 0.7, giro: vai(f, [0, 180, 240, 340, 356, 430], [-8, -8, 14, 14, 2, -4], calma), olharY: f > 230 && f < 340 ? 2 : 0, fechado: f > 540 }} />
        <Rabisco x={330} y={CHAO - 470} f={f} o={vai(f, [330, 356], [1, 0])} />
        <Rabisco x={750} y={CHAO - 460} f={f + 50} o={vai(f, [372, 400], [1, 0])} />
        <Fagulhas f={f} x={546} y={CHAO - 60} o={vai(f, [464, 496], [0, 1])} largo={620} />
      </svg>
    </Moldura>
  );
};
