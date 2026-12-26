import { useCurrentFrame } from "remotion";
import { calma } from "./BonecoPalavra";
import { Brilho, Ceu, Ele, Fagulhas, Moldura, vai } from "./MolduraPalavra";
import { mistura } from "./PersonagemPalavra";

// Colossenses 3:23: ele varre a rua antes do sol nascer e ninguém repara. Onde ele
// passou a vassoura, o chão começa a brilhar.

const CHAO = 1620;
const GENTE = [
  { x0: 1240, v: -3.4, cab: "curto" as const }, { x0: -240, v: 3, cab: "coque" as const },
  { x0: 1900, v: -3.1, cab: "topete" as const },
];

export const PalavraTrabalho: React.FC = () => {
  const f = useCurrentFrame();
  const l = vai(f, [336, 430], [0, 1], calma);
  const c = (a: string, b: string) => mistura(l, a, b);
  const x = vai(f, [0, 420], [210, 610]);
  const anda = vai(f, [414, 428], [0.45, 0]);
  const varre = Math.sin(f / 7) * vai(f, [418, 434], [1, 0]);
  const vence = vai(f, [450, 478], [0, 1], calma);
  const mao = { x: 40 + varre * 12, y: -14 };
  const m = { x: x + mao.x * 1.6 + 14, y: CHAO + 36 + (-114 + mao.y) * 1.6 };
  const ponta = { x: x + 150 + varre * 58, y: CHAO + 40 };
  return (
    <Moldura som="palavra-trabalho" fundo="#101a2b" gancho={["Ninguém vê", "seu esforço?"]} verso={["“Tudo o que", "fizerem, façam de", "todo o coração,", "como para", "o Senhor...”"]} fonte="Colossenses 3:23" aplica={["Deus vê", "cada detalhe."]} final={["Capricha.", "É pra Ele."]}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <Ceu id="ceuTb" cores={[c("#0e1726", "#7a2440"), c("#1a2a42", "#d2553f"), c("#2c4260", "#ffc56e")]} />
        <Brilho id="solTb" cor="#ffe3a0" x={760} y={1290} r={560} o={l} />
        <circle cx={760} cy={vai(l, [0, 1], [1640, 1270])} r={120} fill="#fff0bd" opacity={l} />
        {[[-20, 1210, 230], [220, 1130, 200], [430, 1250, 210], [650, 1360, 190], [850, 1180, 260]].map(([bx, by, w], i) => (
          <g key={i}>
            <rect x={bx} y={by} width={w} height={CHAO - by} fill={c(i % 2 ? "#16233a" : "#1b2b45", i % 2 ? "#8f3444" : "#a8434a")} />
            <path d={`M ${bx - 8} ${by} h ${w + 16}`} stroke={c("#26395a", "#ffb27a")} strokeWidth={14} />
            {[0, 1, 2, 3].map((k) => <rect key={k} x={bx + 34 + (k % 2) * 84} y={by + 50 + Math.floor(k / 2) * 104} width={46} height={62} rx={5} fill={(i * 3 + k) % 5 === 0 || l > 0.6 ? "#ffd98a" : c("#101b2d", "#ffd98a")} />)}
          </g>
        ))}
        <rect y={CHAO - 50} width={1080} height={420} fill={c("#22304a", "#6b2c42")} />
        <path d={`M 0 ${CHAO - 50} H 1080`} stroke={c("#3a4d70", "#ffb27a")} strokeWidth={9} />
        {GENTE.map((g, i) => {
          const px = g.x0 + g.v * f;
          return <Ele key={i} f={f + i * 29} x={px} y={CHAO - 26} esc={1.5} lado={Math.sign(g.v)} andado={Math.abs(px)} anda={1} humor={0.35} roupa={{ cor: "#2d3d5a", luz: "#3b4e70", manga: "#26344d", mangaFundo: "#1e2a40" }} calca={["#182236", "#1f2b42"]} sapato={["#0f1726", "#141d2f"]} cabeca={{ penteado: g.cab, noite: 0.9, giro: 4 }} />;
        })}
        {/* faixa já varrida: brilha */}
        <path d={`M -20 ${CHAO + 40} H ${x + 30}`} stroke={c("#4a6492", "#ffe39a")} strokeWidth={90} opacity={0.35 + 0.65 * l} />
        {l > 0 ? <rect y={CHAO - 5} width={1080 * l} height={90} fill="#ffe39a" opacity={l} /> : null}
        {Array.from({ length: 9 }, (_, i) => { const b = Math.max(0, Math.sin(f / 11 + i * 1.9)); const bx = 40 + i * 122; return bx < x || l > 0.9 ? <path key={i} transform={`translate(${bx} ${CHAO + 20 + (i % 3) * 22}) scale(${b})`} d="M 0 -26 Q 3 -3 26 0 Q 3 3 0 26 Q -3 3 -26 0 Q -3 -3 0 -26 Z" fill="#fffaf0" /> : null; })}
        {/* folhas que ele vai juntando */}
        {Array.from({ length: 26 }, (_, i) => {
          const base = 330 + i * 27; const px = Math.max(base, ponta.x + 24 + (i % 6) * 13);
          return <path key={i} transform={`translate(${px} ${CHAO + 16 + ((i * 37) % 50) - (px > base ? (i % 5) * 9 : 0)}) rotate(${i * 47 + px * 0.7})`} d="M 0 -17 Q 15 0 0 17 Q -15 0 0 -17 Z" fill={["#c9853a", "#a85a34", "#d9a64a"][i % 3]} opacity={1 - vai(f, [430, 456], [0, 1])} />;
        })}
        <ellipse cx={x} cy={CHAO + 38} rx={84} ry={12} fill="#0a111e" opacity={0.35} />
        <g>
          <path d={`M ${m.x - (ponta.x - m.x) * 0.55} ${m.y - (ponta.y - m.y) * 0.55} L ${ponta.x} ${ponta.y - 34}`} stroke="#c99a5c" strokeWidth={13} strokeLinecap="round" />
          <path transform={`translate(${ponta.x} ${ponta.y - 40}) rotate(${-16 + varre * 10})`} d="M -26 0 H 26 L 46 46 H -46 Z" fill="#e8c15a" stroke="#b98a34" strokeWidth={5} />
        </g>
        <Ele f={f} x={x} y={CHAO + 36} esc={1.6} andado={x * 1.4} anda={anda} mao={{ x: mao.x, y: mao.y }} maoFundo={vence > 0 ? { x: 46 + 26 * vence, y: -30 - 66 * vence } : { x: 46 + varre * 10, y: -30 }} humor={vai(f, [0, 200, 336, 390], [0.2, 0.3, 0.45, 1])} inclina={vai(f, [0, 420, 450], [13, 11, 0])} roupa={{ cor: c("#c4641f", "#ff8a2b"), luz: c("#e0863c", "#ffb566"), manga: c("#a85318", "#e07420"), mangaFundo: c("#8a4313", "#b95c16") }} cabeca={{ noite: 0.3 * (1 - l), suor: f < 330, giro: vai(f, [0, 330, 380, 450, 480], [10, 8, -4, -4, -18], calma), fechado: f > 540 }} />
        <Fagulhas f={f} x={540} y={CHAO} o={vence} largo={960} />
      </svg>
    </Moldura>
  );
};
