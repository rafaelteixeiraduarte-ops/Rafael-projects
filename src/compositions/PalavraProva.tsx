import { useCurrentFrame } from "remotion";
import { mix } from "./BonecoPalavra";
import { CHAO, Cena, Gente, Janela, Piso, VIRA, macio, reta, vai } from "./CenaDia";
import { MolduraDia } from "./MolduraDia";
import { FONTE } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Tiago 1:5: madrugada de estudo e só aparecem interrogações. Ela junta as mãos,
// ora, e cada interrogação acende como uma lâmpada.
export const PalavraProva: React.FC = () => {
  const f = useCurrentFrame();
  const l = reta(f, [VIRA + 10, 446, 494], [0, 0.4, 1]);
  const c = (a: string, b: string) => mistura(l, a, b);
  const ora = macio(f, [300, 330, 440, 466], [0, 1, 1, 0]);
  const M = CHAO - 170;
  return (
    <MolduraDia som="palavra-prova" fundo="#1b2442"
      gancho={{ linhas: ["Estudou e", "deu branco?"], tamanho: 150 }}
      verso={{ grande: ["“Se algum de vocês", "tem falta de", "sabedoria,"], resto: ["peça-a a Deus...”"], fonte: "Tiago 1:5", tamanho: 96, tamanhoResto: 92, passo: 9, quandoResto: 88, quandoFonte: 118 }}
      aplica={{ linhas: ["Ore antes", "de abrir o livro."], tamanho: 112 }}
      final={{ linhas: ["Deus te ajuda", "a aprender."], tamanho: 136, escuro: true }}>
      <Cena id="ceuPro" l={l} ceu={["#1b2442", "#3d4a72", "#a8d8ff", "#fff4d2"]}>
        <Janela x={90} y={1080} w={260} h={290} l={l} sol={l} />
        <Piso cor={c("#252e4c", "#d99a66")} borda={c("#3b4770", "#f7c899")} />
        {/* estante */}
        <rect x={800} y={1090} width={330} height={18} rx={4} fill={c("#3f3d5e", "#b06a45")} /><rect x={800} y={1230} width={330} height={18} rx={4} fill={c("#3f3d5e", "#b06a45")} />
        {["#e4574f", "#3fa7a0", "#ffb52e", "#6d7be8", "#f08aa8", "#4fae6a"].map((k, i) => <rect key={k} x={816 + i * 42} y={1230 - 90 - (i % 3) * 14} width={34} height={90 + (i % 3) * 14} rx={4} fill={mistura(0.55 * (1 - l), k, "#2a3050")} />)}
        {/* interrogações que acendem */}
        {[[390, 1200, 1], [540, 1120, 1.25], [690, 1200, 1], [580, 1290, 0.8]].map(([x, y, s], i) => { const ac = vai(f, 372 + i * 20, 392 + i * 20); const ap = reta(f, [6 + i * 34, 20 + i * 34], [0, 1]); return <g key={i} transform={`translate(${x + 8 * Math.sin(f / 15 + i * 2)} ${y + 10 * Math.sin(f / 19 + i)}) scale(${s * ap})`}>
          <g opacity={1 - ac} transform={`scale(${1 - 0.4 * ac})`}><circle r={46} fill="#10162c" /><text y={24} textAnchor="middle" fontFamily={FONTE} fontSize={70} fill="#9fb2e8">?</text></g>
          <g opacity={ac} transform={`scale(${0.5 + 0.5 * ac})`}><circle r={78} fill="#ffe27a" opacity={0.3 + 0.08 * Math.sin(f / 6 + i)} /><path d="M -34 -8 A 34 34 0 1 1 34 -8 Q 32 14 16 28 H -16 Q -32 14 -34 -8 Z" fill="#ffd23f" /><path d="M -12 4 L -6 -10 L 0 2 L 6 -10 L 12 4 V 26" stroke="#fff8d8" strokeWidth={5} fill="none" /><rect x={-15} y={30} width={30} height={18} rx={5} fill="#7b86a8" /></g></g>; })}
        {/* cadeira e aluna */}
        <path d={`M 330 ${CHAO + 10} V ${CHAO - 264} M 440 ${CHAO + 10} V ${CHAO - 90} M 330 ${CHAO - 90} H 446`} stroke={c("#3f3d5e", "#b06a45")} strokeWidth={17} strokeLinecap="round" fill="none" />
        <Gente x={384} y={CHAO + 12} l={l} cor="lilas" hy={-72} pes={[{ x: 56, y: 0 }, { x: 40, y: 0 }]} inclina={macio(f, [0, 200, 300, 330, 440, 470], [9, 20, 20, 12, 12, 4])}
          mao={mix(ora, mix(l, { x: 58, y: -88 }, { x: 76, y: -34 }), { x: 50, y: -66 })} maoFundo={mix(ora, { x: 74, y: -30 }, { x: 53, y: -66 })}
          cabeca={{ humor: reta(f, [0, 60, 250, 330, 400, 470], [0.3, 0.1, 0, 0.35, 0.6, 1]), penteado: "coque", corCabelo: "#8a3f22", suor: f < 300, giro: macio(f, [0, 200, 300, 330, 440, 470], [6, 16, 16, 15, 12, -3]), olharY: f < 300 ? 2 : 0, fechado: ora > 0.5 }} />
        {/* mesa, livros e abajur */}
        <rect x={450} y={M} width={490} height={20} rx={6} fill={c("#54507a", "#c97c50")} /><path d={`M 500 ${M + 20} V ${CHAO + 14} M 900 ${M + 20} V ${CHAO + 14}`} stroke={c("#454168", "#a86340")} strokeWidth={17} />
        <path d={`M 500 ${M - 4} Q 545 ${M - 30} 590 ${M - 6} Q 635 ${M - 30} 680 ${M - 4} V ${M} H 500 Z`} fill={c("#a9b3d6", "#fffaf0")} /><path d={`M 516 ${M - 12} Q 548 ${M - 24} 578 ${M - 12} M 604 ${M - 12} Q 634 ${M - 24} 664 ${M - 12}`} stroke="#8791b5" strokeWidth={3} fill="none" />
        {[["#e4574f", 160, 0], ["#3fa7a0", 140, 6], ["#ffb52e", 150, -4], ["#6d7be8", 128, 8]].map(([k, w, d], i) => <rect key={i} x={710 + (d as number)} y={M - 30 * (i + 1)} width={w as number} height={28} rx={5} fill={mistura(0.45 * (1 - l), k as string, "#2a3050")} />)}
        <path d={`M 906 ${M} H 936 M 920 ${M} V ${M - 150} L 880 ${M - 190}`} stroke={c("#2c2b45", "#4b5f86")} strokeWidth={10} strokeLinecap="round" fill="none" /><path d={`M 850 ${M - 150} L 878 ${M - 214} L 924 ${M - 178} Z`} fill={c("#6b6a92", "#ff7a62")} /><path d={`M 852 ${M - 150} L 920 ${M - 178} L 800 ${M} H 560 Z`} fill="#ffe9a8" opacity={0.2 + 0.1 * l} />
      </Cena>
    </MolduraDia>
  );
};
