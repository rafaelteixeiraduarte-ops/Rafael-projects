import { useCurrentFrame } from "remotion";
import { calma } from "./BonecoPalavra";
import { Brilho, Ceu, Ele, Fagulhas, Moldura, vai } from "./MolduraPalavra";
import { mistura } from "./PersonagemPalavra";

// Música: Dias de Luta, Dias de Glória (Charlie Brown Jr.). 2 Timóteo 4:7: no skate, ele
// cai, levanta, cai de novo, e na terceira voa por cima da rampa.

const CHAO = 1640;
const SALTO = 372;
const POUSA = 436;
const RAMPA = 2120; // onde a rampa termina, no eixo do chão
const RX = 330;
const RY = 190;

export const PalavraLuta: React.FC = () => {
  const f = useCurrentFrame();
  const l = vai(f, [330, 400, 470], [0, 0.7, 1]);
  const c = (a: string, b: string) => mistura(l, a, b);
  const wx = vai(f, [0, 56, 74, 128, 206, 224, 276, SALTO, POUSA, 540, 600], [0, 420, 500, 520, 1010, 1090, 1110, RAMPA, 2900, 3400, 3560]);
  const u = Math.min(Math.max((wx - (RAMPA - RX)) / RX, 0), 1);
  const t = (f - SALTO) / (POUSA - SALTO);
  const alto = t < 0 ? RY * u * u : t < 1 ? RY * (1 - t) + 4 * 150 * t * (1 - t) : 0;
  const incl = t < 0 ? -Math.atan((2 * RY * u) / RX) * 57.3 : t < 1 ? vai(t, [0, 0.35, 0.8, 1], [-49, -14, 10, 0]) : 0;
  const queda = (em: number, sobe: number) => vai(f, [em, em + 11, sobe, sobe + 20], [0, 84, 84, 0], calma);
  const cai = queda(58, 108) + queda(208, 254);
  const noChao = cai / 84;
  const vence = vai(f, [SALTO, SALTO + 16], [0, 1], calma);
  const cam = vai(f, [0, 300, SALTO, POUSA, 520], [380, 380, 470, 520, 520], calma);
  const skate = wx - noChao * 150;
  const y = CHAO - alto;
  return (
    <Moldura som="palavra-luta" fundo="#141021" gancho={["Caiu", "de novo?"]} verso={["“Combati o bom", "combate, terminei", "a corrida, guardei", "a fé.”"]} fonte="2 Timóteo 4:7" aplica={["Levanta.", "Tenta mais", "uma vez."]} final={["A glória", "vem depois", "da luta."]}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <Ceu id="ceuLu" cores={[c("#120e1e", "#1c1466"), c("#262038", "#7a2bb0"), c("#3d3450", "#ff7a4d")]} />
        <Brilho id="solLu" cor="#ffd27a" x={620} y={1300} r={620} o={l} />
        <circle cx={620} cy={vai(l, [0, 1], [1700, 1270])} r={190} fill="#ffc94f" opacity={l} />
        <g transform={`translate(${-((wx * 0.16) % 960)} 0)`}>
          {Array.from({ length: 18 }, (_, i) => <rect key={i} x={i * 120} y={1300 + (((i % 8) * 137) % 190)} width={112} height={500} fill={c((i % 8) % 2 ? "#1d182c" : "#231d34", (i % 8) % 2 ? "#43197a" : "#53208c")} />)}
        </g>
        <rect y={CHAO + 6} width={1080} height={400} fill={c("#2b2638", "#2c1152")} />
        <path d={`M 0 ${CHAO + 6} H 1080`} stroke={c("#575068", "#ff9a5c")} strokeWidth={10} />
        <g transform={`translate(${cam - wx} 0)`}>
          {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M ${-500 + i * 200} ${CHAO + 130} h 96`} stroke={c("#443d56", "#6a2fa0")} strokeWidth={12} strokeLinecap="round" />)}
          {[540, 1130].map((x) => <path key={x} d={`M ${x - 26} ${CHAO + 4} L ${x - 12} ${CHAO - 30} L ${x + 16} ${CHAO - 26} L ${x + 30} ${CHAO + 4} Z`} fill="#7d7590" />)}
          <path d={`M ${RAMPA - RX} ${CHAO + 6} Q ${RAMPA - RX / 2} ${CHAO + 6} ${RAMPA} ${CHAO + 6 - RY} V ${CHAO + 6} Z`} fill={c("#6b5f86", "#ff5d6c")} stroke={c("#9489ad", "#ffd0a0")} strokeWidth={8} />
          <ellipse cx={wx} cy={CHAO + 14} rx={92 - alto * 0.12} ry={10} fill="#08050f" opacity={t > 0 || u === 0 ? 0.4 : 0} />
          {/* rastro do salto */}
          {t > 0 ? Array.from({ length: 12 }, (_, i) => { const k = Math.min(t, 1) - i * 0.05; return k > 0 && t < 1.3 ? <circle key={i} cx={RAMPA + 780 * k} cy={CHAO - (RY * (1 - k) + 600 * k * (1 - k))} r={13 - i} fill="#ffe08a" opacity={(1 - i / 12) * vai(t, [1, 1.3], [1, 0])} /> : null; }) : null}
          <g transform={`translate(${skate} ${y}) rotate(${incl + noChao * 14})`}>
            <path d="M -88 -30 Q -74 -18 -54 -18 H 54 Q 74 -18 88 -30" stroke={c("#c9a35a", "#ffd23c")} strokeWidth={13} strokeLinecap="round" fill="none" />
            {[-46, 46].map((k) => <circle key={k} cx={k} cy={-6} r={12} fill="#fff1dc" />)}
          </g>
          <g transform={`translate(${wx} ${y}) rotate(${incl + cai})`}>
            <Ele f={f} x={0} y={-24 + 24 * noChao} esc={1.45} pes={[{ x: 30, y: 0 }, { x: -30, y: 0 }]} hy={vai(f, [300, 340, SALTO, SALTO + 12, POUSA - 4, POUSA + 6, POUSA + 24], [-102, -84, -84, -98, -98, -76, -102])} vence={Math.max(vence, 0.6 * vai(cai, [0, 30, 84], [0, 1, 0.3]))} mao={vence > 0 || cai > 0 ? undefined : { x: -40, y: -30 + Math.sin(f / 6) * 6 }} maoFundo={vence > 0 || cai > 0 ? undefined : { x: 56, y: -34 - Math.sin(f / 6) * 6 }} inclina={vai(f, [0, 300, 340, SALTO, 480], [8, 8, 16, 4, -2])} humor={vai(f, [0, 56, 62, 128, 206, 212, 276, 340, SALTO], [0.6, 0.6, 0, 0.3, 0.4, 0, 0.35, 0.5, 1])} roupa={{ cor: c("#3a3550", "#17c3b2"), luz: c("#544d70", "#6ff0e2"), manga: c("#2f2b42", "#0fa294"), mangaFundo: c("#242033", "#0b7f74") }} cabeca={{ noite: 0.2 * (1 - l), giro: vai(f, [0, 330, SALTO, 480], [4, 0, -8, -16]), fechado: noChao > 0.6 || f > 545 }} />
          </g>
          {[60, 210].map((em) => { const k = (f - em - 8) / 24; return k > 0 && k < 1 ? [0, 1, 2, 3].map((i) => <circle key={`${em}${i}`} cx={(em === 60 ? 560 : 1150) + (i - 1.5) * 90 * k} cy={CHAO - 20 - 50 * k} r={16 + 26 * k} fill="#9b93ad" opacity={0.5 * (1 - k)} />) : null; })}
        </g>
        <Fagulhas f={f} x={540} y={CHAO} o={vai(f, [POUSA, 480], [0, 1])} largo={960} />
      </svg>
    </Moldura>
  );
};
