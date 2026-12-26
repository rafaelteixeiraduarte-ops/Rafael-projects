import { useCurrentFrame } from "remotion";
import { calma } from "./BonecoPalavra";
import { Brilho, Ceu, Ele, Estrelas, Moldura, vai } from "./MolduraPalavra";
import { mistura } from "./PersonagemPalavra";

// Filipenses 4:6: um nó de pensamentos gira em cima da cabeça dele. Ele levanta a ponta
// do fio, alguém puxa lá do alto, e o nó se desfaz.

const CHAO = 1640;
const N = 130;

export const PalavraFio: React.FC = () => {
  const f = useCurrentFrame();
  const l = vai(f, [346, 440], [0, 1], calma);
  const c = (a: string, b: string) => mistura(l, a, b);
  const x = 540;
  const ergue = vai(f, [300, 344], [0, 1], calma);
  const solta = vai(f, [446, 470], [0, 1], calma);
  const m = { x: 20 + 42 * ergue, y: 12 - 118 * ergue };
  const E = 1.7;
  const M = { x: x + m.x * E, y: CHAO + 36 + (-114 + m.y) * E };
  const cx = x + 10; const cy = CHAO - 590;
  const pulsa = 1 + 0.05 * Math.sin(f / 5) + vai(f, [0, 300], [0, 0.12]);
  const pts: [number, number][] = [];
  for (let i = 0; i <= N; i++) {
    const p = i / N; // 0 na mão, 1 no céu
    const a = i * 2.05 + Math.sin(i * 1.3) * 0.9 + f * 0.012; const r = 168 * pulsa * (0.25 + 0.85 * Math.abs(Math.sin(i * 0.91)));
    const nx = cx + Math.cos(a) * r * 1.12; const ny = cy + Math.sin(a) * r * 0.95;
    const junta = Math.min(1, p / 0.02); // perto da mão, o fio desce até ela
    const kx = M.x + (nx - M.x) * junta; const ky = M.y + (ny - M.y) * junta;
    const t = vai(l * 1.7 - (1 - p) * 0.7, [0, 1], [0, 1], calma); // desfaz de cima para baixo
    // sobe pela direita, para não passar em cima do texto
    const sx = M.x + (985 - M.x) * vai(p, [0, 0.34], [0, 1], calma) + Math.sin(p * 7 + f / 16) * 14 * p; const sy = M.y - (M.y + 200) * p;
    pts.push([kx + (sx - kx) * Math.cbrt(t), ky + (sy - ky) * t - solta * 2100]);
  }
  const n = (v: number) => v.toFixed(1);
  const d = `M ${n(pts[0][0])} ${n(pts[0][1])} ` + pts.slice(1, -1).map((q, i) => `Q ${n(q[0])} ${n(q[1])} ${n((q[0] + pts[i + 2][0]) / 2)} ${n((q[1] + pts[i + 2][1]) / 2)}`).join(" ");
  return (
    <Moldura som="palavra-fio" fundo="#17132b" gancho={["A cabeça", "não para?"]} verso={["“Não andem", "ansiosos por", "coisa alguma...”"]} fonte="Filipenses 4:6" aplica={["Entrega o nó", "pra Deus."]} final={["Ora.", "Ele desata."]}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <Ceu id="ceuNo" cores={[c("#151128", "#0d4a5e"), c("#251d42", "#1f8f92"), c("#3a2d5c", "#b9ecc8")]} />
        <Estrelas f={f} o={0.7 * (1 - l)} />
        <Brilho id="luzNo" cor="#f4ffe0" x={x + 100} y={1000} r={760} o={0.55 * l} />
        <path d={`M -20 1920 V ${CHAO - 70} Q 200 ${CHAO - 190} 430 ${CHAO - 90} T 860 ${CHAO - 110} T 1100 ${CHAO - 80} V 1920 Z`} fill={c("#211a3a", "#4fb59a")} />
        <path d={`M -20 1920 V ${CHAO + 4} Q 540 ${CHAO - 36} 1100 ${CHAO + 4} V 1920 Z`} fill={c("#1a1430", "#1f7a6d")} />
        <path d={`M -20 ${CHAO + 4} Q 540 ${CHAO - 36} 1100 ${CHAO + 4}`} stroke={c("#4a3a70", "#d8f7c8")} strokeWidth={9} fill="none" />
        <ellipse cx={x} cy={CHAO + 38} rx={92} ry={12} fill="#0b0818" opacity={0.4} />
        <path d={d} stroke={c("#0c0818", "#17646a")} strokeWidth={15} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.6} />
        <path d={d} stroke={c("#ff6d7e", "#fff3c4")} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <Ele f={f} x={x} y={CHAO + 36} esc={E} pes={[{ x: 11, y: 0 }, { x: -11, y: 0 }]} mao={solta > 0 ? { x: 12 - 76 * solta, y: 13 - 105 * solta } : ergue < 0.2 ? { x: 30, y: -96 + 109 * vai(f, [280, 306], [0, 1], calma) } : undefined} maoFundo={{ x: m.x + 10 * solta, y: m.y + 10 * solta }} dobraFundo={1 - 0.6 * ergue} inclina={vai(f, [0, 290, 340, 450], [9, 11, 2, -3], calma)} humor={vai(f, [0, 260, 340, 400, 440], [0.08, 0.04, 0.25, 0.7, 1])} roupa={{ cor: c("#5a4a86", "#ffd05c"), luz: c("#7768a6", "#ffe79c"), manga: c("#4b3d72", "#e8b03a"), mangaFundo: c("#3c305d", "#c28f24") }} cabeca={{ noite: 0.35 * (1 - l), suor: f < 300, giro: vai(f, [0, 40, 80, 120, 160, 200, 290, 330, 450], [14, 4, 16, 4, 16, 14, 14, -18, -18], calma), olharY: f > 310 ? -1.5 : 1, fechado: (f > 306 && f < 346) || f > 545 }} />
        {/* pássaros quando a cabeça fica leve */}
        {l > 0.7 ? [0, 1, 2].map((i) => { const w = Math.sin(f / 4 + i * 2) * 15; return <path key={i} transform={`translate(${-60 + (f - 420) * 5.6 - i * 90} ${1150 + (i % 2) * 60 + Math.sin(f / 15 + i) * 12})`} d={`M -34 ${-w} Q -14 ${-w - 10} 0 0 Q 14 ${-w - 10} 34 ${-w}`} stroke="#fffbe8" strokeWidth={7} fill="none" strokeLinecap="round" />; }) : null}
      </svg>
    </Moldura>
  );
};
