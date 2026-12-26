import { useCurrentFrame } from "remotion";
import { calma } from "./BonecoPalavra";
import { Brilho, Ceu, Ele, Fagulhas, Moldura, vai } from "./MolduraPalavra";
import { mistura } from "./PersonagemPalavra";

// Música: Eu Te Seguro (Panda). Isaías 41:13: pendurado num galho no penhasco, o
// galho quebra, e uma mão de luz segura a mão direita dele e o põe de pé.

const TOPO = 1370;
const QUEBRA = 342;
const PEGA = 356;

export const PalavraSeguro: React.FC = () => {
  const f = useCurrentFrame();
  const l = vai(f, [QUEBRA, 380, 470], [0, 0.5, 1]);
  const c = (a: string, b: string) => mistura(l, a, b);
  const solto = f < QUEBRA;
  const x = vai(f, [PEGA + 8, 412, 450], [600, 520, 300], calma) + (solto ? Math.sin(f / 16) * 7 : 0);
  const y = vai(f, [QUEBRA, PEGA, PEGA + 8, 412, 450], [1766, 1850, 1850, 1330, TOPO + 8], calma);
  const G = { x: x + 94, y: y - 305 };
  const chega = vai(f, [QUEBRA - 6, PEGA], [1, 0], calma);
  const Mx = G.x + chega * 700;
  const My = G.y - chega * 160;
  const balanca = solto ? Math.sin(f / 16) * 5 : vai(f, [PEGA, 412, 450], [10, 4, 0]);
  const pe = solto || f < 440 ? 1 : 0;
  const mexe = Math.sin(f / 7) * 12 * pe * (f < PEGA ? 1 : 0.4);
  const treme = f > 300 && solto ? Math.sin(f * 1.7) * 3 : 0;
  return (
    <Moldura som="palavra-seguro" fundo="#0d1626" gancho={["Sem forças", "pra segurar?"]} verso={["“Pois eu sou", "o Senhor, o seu", "Deus, que o segura", "pela mão direita...”"]} fonte="Isaías 41:13" aplica={["Quando você", "solta, Ele", "segura."]} final={["Ele não", "te larga."]}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <Ceu id="ceuSe" cores={[c("#0b1322", "#123f7a"), c("#17253d", "#3b86c4"), c("#2a3c58", "#ffd9a0")]} />
        {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={((i * 330 + f * (0.5 + i * 0.12)) % 1500) - 200} cy={1090 + (i % 2) * 120} rx={190} ry={34} fill={c("#22334f", "#d9ecf5")} opacity={0.5} />)}
        <path d="M 1100 1920 V 1500 Q 960 1450 900 1560 Q 820 1500 760 1640 Q 700 1650 640 1800 L 560 1920 Z" fill={c("#16233a", "#4d80a8")} />
        {Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={420 + i * 150 + Math.sin(f / 40 + i) * 20} cy={1890} rx={170} ry={60} fill={c("#24354f", "#cfe4ef")} opacity={0.7} />)}
        {/* penhasco */}
        <path d={`M -20 1920 V ${TOPO} H 430 L 452 ${TOPO + 60} L 420 ${TOPO + 170} L 446 ${TOPO + 290} L 404 ${TOPO + 400} L 430 1920 Z`} fill={c("#2b2a38", "#8a5a48")} />
        <path d={`M 250 ${TOPO + 90} l 60 80 l -30 90 M 90 ${TOPO + 190} l 80 60 M 330 ${TOPO + 330} l -60 70`} stroke={c("#1f1e2a", "#6d4336")} strokeWidth={9} fill="none" strokeLinecap="round" />
        <path d={`M -20 ${TOPO} H 430 L 440 ${TOPO + 28} Q 330 ${TOPO + 52} 210 ${TOPO + 30} T -20 ${TOPO + 40} Z`} fill={c("#23413d", "#5fae6a")} />
        {/* galho */}
        <path d={`M 420 ${TOPO + 128} Q 520 ${TOPO + 90 + treme} 590 ${TOPO + 104 + treme}`} stroke={c("#5a4436", "#7a5238")} strokeWidth={22} strokeLinecap="round" fill="none" />
        {solto ? <path d={`M 580 ${TOPO + 104 + treme} Q 660 ${TOPO + 100 + treme} 740 ${TOPO + 66 + treme}`} stroke="#5a4436" strokeWidth={17} strokeLinecap="round" fill="none" /> : (
          <path transform={`translate(${(f - QUEBRA) * 3} ${(f - QUEBRA) ** 2 * 0.7}) rotate(${(f - QUEBRA) * 5} 660 ${TOPO + 90})`} d={`M 590 ${TOPO + 104} Q 660 ${TOPO + 100} 740 ${TOPO + 66}`} stroke="#5a4436" strokeWidth={17} strokeLinecap="round" fill="none" />
        )}
        {solto ? [0, 1, 2, 3, 4].map((i) => { const t = ((f + i * 17) % 70) / 70; return <circle key={i} cx={440 + i * 8} cy={TOPO + 150 + t * t * 420} r={6 + (i % 3) * 3} fill="#3c3a4b" opacity={1 - t} />; }) : null}
        {/* mão de luz */}
        <Brilho id="luzSe" cor="#ffe7ae" x={Mx} y={My} r={430} o={1 - chega} />
        {f > QUEBRA - 6 ? (
          <g transform={`translate(${Mx + 16} ${My}) scale(0.92)`}>
            <path d="M 110 -22 L 1100 -190" stroke="#fff3d2" strokeWidth={150} strokeLinecap="round" />
            <path d="M 210 -40 L 1100 -190" stroke="#ffd98a" strokeWidth={190} strokeLinecap="round" />
            <ellipse cx={66} cy={-10} rx={82} ry={66} transform="rotate(-10 66 -10)" fill="#fff3d2" />
          </g>
        ) : null}
        <g transform={`rotate(${balanca} ${G.x} ${G.y})`}>
          <Ele f={f} x={x} y={y} esc={1.35} mao={{ x: 14, y: 12 - 60 * vai(f, [430, 452], [1, 0], calma) }} maoFundo={{ x: 70, y: -112 }} dobraFundo={0.3} pes={pe ? [{ x: 10 + mexe, y: 2 }, { x: -12 - mexe, y: -6 }] : [{ x: 12, y: 0 }, { x: -12, y: 0 }]} inclina={0} humor={vai(f, [0, 300, QUEBRA, PEGA + 6, 412], [0.08, 0.05, 0, 0.3, 1])} roupa={{ cor: c("#2f7f86", "#2aa198"), luz: c("#4fa3a8", "#5ccfc4"), manga: c("#276b71", "#1f857d"), mangaFundo: c("#1e5358", "#176860") }} cabeca={{ suor: f < QUEBRA, giro: vai(f, [0, 90, 120, QUEBRA, PEGA + 10], [8, 8, -10, -6, -16], calma), olharY: f > PEGA ? -1.5 : 0, fechado: f > 520 }} />
        </g>
        {f > QUEBRA - 6 ? (
          <g transform={`translate(${Mx + 16} ${My}) scale(0.92)`} strokeLinecap="round" fill="none">
            {[0, 1, 2, 3].map((i) => <g key={i}><path d={`M ${78 - i * 4} ${-52 + i * 28} Q ${2 - i * 3} ${-56 + i * 28} ${-20 + i * 4} ${-26 + i * 22}`} stroke="#eec47c" strokeWidth={34} /><path d={`M ${78 - i * 4} ${-52 + i * 28} Q ${2 - i * 3} ${-56 + i * 28} ${-20 + i * 4} ${-26 + i * 22}`} stroke="#fff3d2" strokeWidth={28} /></g>)}
          </g>
        ) : null}
        <Fagulhas f={f} x={400} y={TOPO} o={vai(f, [450, 490], [0, 1])} largo={760} />
      </svg>
    </Moldura>
  );
};
