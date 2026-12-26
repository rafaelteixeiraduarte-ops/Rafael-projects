import { useCurrentFrame } from "remotion";
import { calma } from "./BonecoPalavra";
import { Ceu, Ele, Moldura, vai } from "./MolduraPalavra";
import { mistura } from "./PersonagemPalavra";

// Música: Saudade de Quem Eu Sou (Henrique e Juliano). Salmo 51:12: ele está cinza, mas a
// poça ainda reflete quem ele é. A cor sai da poça e toma tudo de volta.

const CHAO = 1590;
const VIRA = 344;

const Mundo: React.FC<{ v: number; id: string; f: number }> = ({ v, id, f }) => {
  const c = (a: string, b: string) => mistura(v, a, b);
  return (
    <g>
      <Ceu id={`ceu${id}`} cores={[c("#1c1f24", "#0f3f6b"), c("#33383f", "#2f7fa8"), c("#50565e", "#ffc78a")]} />
      {[[40, 1230, 250, "#c4573f"], [300, 1150, 210, "#e0a03a"], [520, 1250, 260, "#3f8f86"], [790, 1180, 270, "#b5476a"]].map(([x, y, w, t], i) => (
        <g key={i}>
          <rect x={x as number} y={y as number} width={w as number} height={CHAO - (y as number)} fill={c(i % 2 ? "#3a3f46" : "#43484f", t as string)} />
          <rect x={(x as number) - 10} y={(y as number) - 16} width={(w as number) + 20} height={22} fill={c("#2b2f35", "#fff0d0")} />
          {[0, 1].map((k) => <g key={k}><rect x={(x as number) + 34 + k * 100} y={(y as number) + 60} width={56} height={78} rx={28} fill={c("#23272c", "#ffe3a3")} /><path d={`M ${(x as number) + 28 + k * 100} ${(y as number) + 142} h 68`} stroke={c("#565c64", "#fff0d0")} strokeWidth={9} /></g>)}
          <rect x={(x as number) + 82} y={CHAO - 140} width={66} height={140} fill={c("#23272c", "#6b3626")} />
        </g>
      ))}
      <path d="M 0 1130 Q 540 1240 1080 1110" stroke={c("#23272c", "#4a3040")} strokeWidth={5} fill="none" />
      {Array.from({ length: 13 }, (_, i) => { const x = 40 + i * 84; const y = 1130 + 4 * 52 * (x / 1080) * (1 - x / 1080); return <path key={i} transform={`translate(${x} ${y}) rotate(${Math.sin(f / 14 + i) * 7})`} d="M -22 0 H 22 L 0 50 Z" fill={c("#5b6169", ["#ffd35c", "#ff7a5c", "#6fd3c0"][i % 3])} />; })}
      <rect y={CHAO} width={1080} height={400} fill={c("#2a2e34", "#5d4a63")} />
      <path d={`M 0 ${CHAO} H 1080`} stroke={c("#4a5058", "#ffd9a8")} strokeWidth={10} />
    </g>
  );
};

export const PalavraSaudade: React.FC = () => {
  const f = useCurrentFrame();
  const r = vai(f, [VIRA, VIRA + 80], [0, 2100], calma);
  const v = vai(f, [VIRA + 6, VIRA + 40], [0, 1], calma);
  const c = (a: string, b: string) => mistura(v, a, b);
  const vence = vai(f, [430, 458], [0, 1], calma);
  const chuva = vai(f, [VIRA - 14, VIRA + 14], [1, 0]);
  const wx = vai(f, [0, 104], [0, 330]);
  const x = 210 + wx;
  const anda = vai(f, [92, 106], [1, 0]);
  const chama = vai(f, [120, 150], [0, 1]); // o reflexo acorda antes dele
  const pulo = f > 470 ? Math.abs(Math.sin((f - 470) / 9)) * 24 * vai(f, [470, 480, 560, 580], [0, 1, 1, 0]) : 0;
  const cores = { cor: "#f0b429", luz: "#ffd970", manga: "#d0961a", mangaFundo: "#a87610" };
  const pes = CHAO + 62;
  return (
    <Moldura som="palavra-saudade" fundo="#1c1f24" gancho={["Saudade", "de quem", "você era?"]} verso={["“Devolve-me", "a alegria da tua", "salvação...”"]} fonte="Salmo 51:12" aplica={["Você não se", "perdeu de Deus."]} final={["Ele devolve", "sua alegria."]}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <defs>
          <clipPath id="abreSa"><circle cx={540} cy={1740} r={r} /></clipPath>
          <clipPath id="pocaSa"><path d="M 250 1764 Q 270 1684 430 1690 Q 560 1668 690 1690 Q 850 1690 838 1776 Q 850 1868 690 1872 Q 540 1896 400 1870 Q 230 1868 250 1764 Z" /></clipPath>
        </defs>
        <Mundo v={0} id="SaA" f={f} />
        <g clipPath="url(#abreSa)"><Mundo v={1} id="SaB" f={f} /></g>
        {r > 0 && r < 2100 ? <circle cx={540} cy={1740} r={r} fill="none" stroke="#fff3cf" strokeWidth={16} opacity={0.8} /> : null}
        {/* poça com o reflexo de quem ele é */}
        <path d="M 250 1764 Q 270 1684 430 1690 Q 560 1668 690 1690 Q 850 1690 838 1776 Q 850 1868 690 1872 Q 540 1896 400 1870 Q 230 1868 250 1764 Z" fill={c("#4a5a68", "#7fc4e0")} stroke={c("#67798a", "#d8f3ff")} strokeWidth={6} />
        <g clipPath="url(#pocaSa)">
          <rect x={230} y={1660} width={640} height={250} fill={c("#ffb877", "#8fd0ea")} opacity={0.75 * Math.max(chama, 0.25)} />
          <g transform={`translate(0 ${2 * pes + 12}) scale(1 -1)`} opacity={0.35 + 0.65 * chama}>
            <Ele f={f} x={x + Math.sin(f / 9) * 3} y={pes + pulo} esc={0.7} andado={wx} anda={anda} vence={Math.max(vence, vai(f, [170, 200, 300, 330], [0, 1, 1, 0], calma))} humor={vai(f, [110, 150], [0.4, 1])} roupa={cores} cabeca={{ giro: -6 }} />
          </g>
          {[0, 1, 2].map((i) => { const t = ((f + i * 20) % 60) / 60; return <ellipse key={i} cx={360 + i * 180} cy={1740 + (i % 2) * 70} rx={90 * t} ry={22 * t} fill="none" stroke="#eaf7ff" strokeWidth={4} opacity={(1 - t) * 0.7 * chuva} />; })}
        </g>
        <Ele f={f} x={x} y={pes - pulo} esc={1.5} andado={wx} anda={anda} vence={vence} humor={vai(f, [0, 130, 300, VIRA, VIRA + 34], [0.05, 0.1, 0.35, 0.4, 1])} inclina={vai(f, [0, 104, 130, VIRA, VIRA + 30], [12, 12, 15, 13, -2], calma)} roupa={{ cor: c("#6a7078", cores.cor), luz: c("#858b93", cores.luz), manga: c("#5a6068", cores.manga), mangaFundo: c("#4a5057", cores.mangaFundo) }} calca={[c("#363b42", "#2f4f8a"), c("#454b53", "#4470b8")]} sapato={[c("#2a2e34", "#d9d2c4"), c("#363b42", "#ffffff")]} cabeca={{ noite: 0.9 * (1 - v), giro: vai(f, [0, 104, 128, VIRA, VIRA + 34, 460], [8, 8, 24, 24, -6, -16], calma), olharY: f > 120 && f < VIRA ? 2 : 0, fechado: f > 540, lagrima: f > 180 && f < VIRA ? 0.8 : 0 }} />
        {chuva > 0 ? Array.from({ length: 60 }, (_, i) => { const y = ((f * 34 + i * 157) % 2050) - 80; const px = (i * 97) % 1100; return <path key={i} d={`M ${px} ${y} l -8 54`} stroke="#aab6c2" strokeWidth={3} opacity={0.4 * chuva} strokeLinecap="round" />; }) : null}
      </svg>
    </Moldura>
  );
};
