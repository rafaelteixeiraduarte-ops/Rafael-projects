import { useCurrentFrame } from "remotion";
import { mix } from "./BonecoPalavra";
import { CHAO, Cena, Gente, Janela, Piso, VIRA, macio, reta, vai } from "./CenaDia";
import { MolduraDia, PARADO } from "./MolduraDia";
import { FONTE } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Lamentações 3:22,23: sentado na cama, ele carrega o dia de ontem. A folha do
// calendário se solta, o sol nasce na janela e ele se levanta se espreguiçando.
export const PalavraManha: React.FC = () => {
  const f = useCurrentFrame();
  const l = reta(f, [200, VIRA, 446, 494], [0, 0.18, 0.4, 1]);
  const c = (a: string, b: string) => mistura(l, a, b);
  const cai = vai(f, 306, 372);
  const pe = vai(f, 384, 416);
  const est = macio(f, [452, 480, 560, 590], [0, 1, 1, 0.75]);
  return (
    <MolduraDia som="palavra-manha" fundo="#1d2340"
      gancho={{ linhas: ["Ontem deu", "tudo errado?"], tamanho: 146 }}
      verso={{ grande: ["“...as suas", "misericórdias são", "inesgotáveis."], resto: ["Renovam-se", "cada manhã...”"], fonte: "Lamentações 3:22,23", tamanho: 106, tamanhoResto: 92, passo: 9, quandoResto: 76, quandoFonte: 112 }}
      aplica={{ linhas: ["Ontem acabou.", "O amor de Deus,", "não."], tamanho: 106 }}
      final={{ linhas: ["Bom dia.", "Recomece."], tamanho: 158, escuro: true }}>
      <Cena id="ceuMan" l={l} ceu={["#1d2340", "#46466a", "#ffb48a", "#fff0cf"]}>
        <Janela x={560} y={1090} w={330} h={300} l={l} sol={macio(f, [150, 500], [0, 1])} />
        <path d={`M 580 1390 H 880 L 720 ${CHAO + 200} H 180 Z`} fill="#fff4b8" opacity={0.34 * l} />
        <Piso cor={c("#2c2d48", "#d98f63")} borda={c("#42436a", "#f5bd92")} />
        {/* calendário */}
        <g transform="translate(290 1130)"><rect x={-84} y={-14} width={168} height={196} rx={10} fill={c("#3f4263", "#e4574f")} /><rect x={-74} y={26} width={148} height={146} rx={4} fill={c("#8d90ab", "#fffaf0")} /><text y={118} textAnchor="middle" fontFamily={FONTE} fontSize={56} fill={c("#3a3d5c", "#e4574f")}>hoje</text>
          <g transform={`translate(${70 * Math.sin(cai * 7) * cai + 30 * cai} ${440 * cai * cai}) rotate(${64 * cai + 14 * Math.sin(cai * 9)})`}><rect x={-74} y={26} width={148} height={146} rx={4} fill={c("#787b98", "#c9c6cf")} /><text y={112} textAnchor="middle" fontFamily={FONTE} fontSize={42} fill="#34374f">ontem</text><path d="M -46 134 q 14 -16 28 0 t 28 0 t 28 0" stroke="#34374f" strokeWidth={5} fill="none" /></g></g>
        {/* cama */}
        <rect x={520} y={CHAO - 116} width={640} height={92} rx={18} fill={c("#5b5e84", "#fff6e6")} /><path d={`M 640 ${CHAO - 126} Q 760 ${CHAO - 156} 900 ${CHAO - 130} T 1170 ${CHAO - 136} V ${CHAO - 20} H 660 Q 620 ${CHAO - 70} 640 ${CHAO - 126} Z`} fill={c("#4a5388", "#4fa9c9")} /><path d={`M 700 ${CHAO - 100} Q 780 ${CHAO - 80} 860 ${CHAO - 106}`} stroke={c("#5c66a0", "#8fd3ea")} strokeWidth={8} strokeLinecap="round" fill="none" /><rect x={500} y={CHAO - 34} width={680} height={28} rx={6} fill={c("#33324c", "#9c5c3d")} /><path d={`M 536 ${CHAO - 10} V ${CHAO + 26}`} stroke={c("#33324c", "#9c5c3d")} strokeWidth={26} />
        <ellipse cx={480} cy={CHAO + 44} rx={96} ry={10} fill="#10121f" opacity={0.2} />
        <Gente x={570 - 80 * pe} y={CHAO + 42} l={l} cor="branco" esc={1.46} lado={-1} hy={-86 - 21 * pe} pes={[mix(pe, { x: 58, y: 0 }, PARADO[0]), mix(pe, { x: 40, y: 0 }, PARADO[1])]} calca={["#3a5a8c", "#5b86c4"]} sapato={["#7a4a5e", "#c9708c"]}
          inclina={macio(f, [0, 220, 340, 384, 416, 480], [22, 25, 14, 18, 3, -5])}
          mao={mix(est, mix(pe, { x: 50, y: -34 }, { x: 13, y: 13 }), { x: 58, y: -116 })} maoFundo={mix(est, mix(pe, { x: 54, y: -30 }, { x: 19, y: 11 }), { x: -54, y: -118 })}
          cabeca={{ humor: reta(f, [0, 250, 344, 416, 470], [0, 0, 0.35, 0.7, 1]), giro: macio(f, [0, 280, 330, 416, 480], [16, 18, 0, -2, -12]), olharY: f < 290 ? 2 : 0, fechado: est > 0.5 && f < 556 }} />
      </Cena>
    </MolduraDia>
  );
};
