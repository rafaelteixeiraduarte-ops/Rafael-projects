import { useCurrentFrame } from "remotion";
import { mix, passos } from "./BonecoPalavra";
import { CHAO, Cena, Coracoes, Gente, Janela, Piso, macio, reta, vai } from "./CenaDia";
import { MolduraDia, PARADO } from "./MolduraDia";
import { mistura } from "./PersonagemPalavra";

// Provérbios 28:13: o menino quebrou o vaso com a bola e empurrou os cacos para
// baixo do tapete. Ele mostra o que fez, e a mãe se abaixa e abraça.
const CACOS = [[-46, -10, 20], [-8, -16, -30], [34, -8, 60], [66, -4, 10], [8, -34, 140]];
export const PalavraVerdade: React.FC = () => {
  const f = useCurrentFrame();
  const l = reta(f, [360, 446, 494], [0, 0.38, 1]);
  const c = (a: string, b: string) => mistura(l, a, b);
  const mae = reta(f, [196, 268], [0, 1]);
  const xM = 1200 - 440 * mae - 146 * vai(f, 414, 444);
  const mostra = vai(f, 344, 366);
  const abaixa = vai(f, 404, 436);
  const abraco = vai(f, 440, 462);
  const treme = reta(f, [200, 260, 340, 352], [0, 1, 1, 0]) * Math.sin(f / 1.5) * 1.6;
  const T = 300;
  const caco = "M -26 6 L -14 -24 L 14 -28 L 28 -2 L 6 12 Z";
  return (
    <MolduraDia som="palavra-verdade" fundo="#33263f"
      gancho={{ linhas: ["Errou e", "escondeu?"], tamanho: 164 }}
      verso={{ grande: ["“Quem esconde", "os seus pecados", "não prospera,"], resto: ["mas quem os confessa", "e os abandona encontra", "misericórdia.”"], fonte: "Provérbios 28:13", tamanho: 112, tamanhoResto: 78, passo: 8, quandoResto: 74, quandoFonte: 136 }}
      aplica={{ linhas: ["Conte a verdade.", "Sem desculpa."], tamanho: 106 }}
      final={{ linhas: ["Deus já está", "de braços", "abertos."], tamanho: 134, escuro: true }}>
      <Cena id="ceuVer" l={l} ceu={["#33263f", "#6d5266", "#ffc2b0", "#fff3da"]} foco={560}>
        <Janela x={600} y={1110} w={270} h={240} l={l} sol={0.3 + 0.5 * l} />
        <Piso cor={c("#3b2c42", "#cf8455")} borda={c("#5a4560", "#f2b58c")} />
        {/* aparador com a marca do vaso */}
        <rect x={56} y={CHAO - 210} width={200} height={20} rx={6} fill={c("#6b4c55", "#b5613f")} /><path d={`M 84 ${CHAO - 190} V ${CHAO + 4} M 228 ${CHAO - 190} V ${CHAO + 4}`} stroke={c("#5a3f48", "#99502f")} strokeWidth={16} /><path d={`M 76 ${CHAO - 124} H 236`} stroke={c("#5a3f48", "#99502f")} strokeWidth={12} />
        <g transform={`translate(196 ${CHAO - 210})`} opacity={0.95}><path d="M -10 0 l 6 -34 M 0 0 l 10 -30" stroke="#4f9a5a" strokeWidth={6} /><circle cx={-2} cy={-40} r={13} fill={c("#c96a78", "#ff7288")} /></g>
        {/* tapete com o volume */}
        <ellipse cx={T + 110} cy={CHAO + 74} rx={330} ry={46} fill={c("#6a3f56", "#e8607a")} /><ellipse cx={T + 110} cy={CHAO + 74} rx={272} ry={35} fill="none" stroke={c("#8d5a72", "#ffc0c4")} strokeWidth={8} />
        <path d={`M ${T - 170} ${CHAO + 82} Q ${T - 90} ${CHAO + 14 + 40 * mostra} ${T + 10} ${CHAO + 80} Z`} fill={c("#7d4c66", "#f07c90")} />
        <circle cx={560} cy={CHAO + 92} r={30} fill="#ffb52e" /><path d={`M 534 ${CHAO + 78} Q 560 ${CHAO + 96} 588 ${CHAO + 80} M 560 ${CHAO + 62} V ${CHAO + 122}`} stroke="#c97f12" strokeWidth={5} fill="none" />
        {/* cacos: aparecem embaixo do tapete e depois na mão */}
        {CACOS.map(([x, y, r], i) => <path key={i} transform={`translate(${T - 80 + x * 0.9} ${CHAO + 74 + y * 0.5}) rotate(${r}) scale(${0.5 + 0.2 * mostra})`} d={caco} fill={i % 2 ? "#5aa9e0" : "#7cc4f0"} opacity={i < 2 ? 1 : mostra} />)}
        {/* menino */}
        <ellipse cx={440} cy={CHAO + 42} rx={62} ry={9} fill="#10121f" opacity={0.22} />
        <Gente x={440 + treme} y={CHAO + 40} l={l} cor="amarelo" esc={1.12} calca={["#2f4a6b", "#4a6f9c"]} sapato={["#a8412f", "#e8644f"]} inclina={macio(f, [0, 220, 344, 366, 440, 462], [6, -4, -2, 13, 6, 9])}
          mao={mix(abraco, mix(mostra, { x: -18, y: 8 }, { x: 60, y: -34 }), { x: 62, y: -74 })} maoFundo={mix(abraco, mix(mostra, { x: -26, y: 4 }, { x: 52, y: -28 }), { x: 60, y: -52 })}
          cabeca={{ humor: reta(f, [0, 190, 344, 400, 440, 476], [0.05, 0, 0, 0, 0.6, 1]), suor: f < 344, giro: macio(f, [0, 90, 190, 230, 344, 366, 440, 466], [14, 14, -10, -8, -6, 12, -4, 4]), olharY: f > 344 && f < 420 ? 2 : 0, lagrima: reta(f, [352, 372, 460, 500], [0, 1, 1, 0]), fechado: f > 466 }} />
        {abraco < 0.4 ? <g transform={`translate(${440 + 74 * mostra} ${CHAO - 112})`} opacity={mostra * (1 - abraco * 2.5)}><path transform="scale(1.1)" d={caco} fill="#7cc4f0" /><path transform="translate(14 -12) rotate(80) scale(0.8)" d={caco} fill="#5aa9e0" /></g> : null}
        {/* mãe */}
        <ellipse cx={xM} cy={CHAO + 42} rx={76} ry={10} fill="#10121f" opacity={mae > 0 ? 0.22 : 0} />
        <Gente x={xM} y={CHAO + 40} l={Math.max(0.35, l)} cor="azul" lado={-1} hy={-107 + 58 * abaixa} calca={["#4a3a5c", "#6a5484"]} sapato={["#7d3540", "#b14e58"]}
          pes={abaixa > 0 ? [mix(abaixa, PARADO[0], { x: 40, y: 0 }), mix(abaixa, PARADO[1], { x: -4, y: 0 })] : mae < 1 && mae > 0 ? passos(1200 - xM, 1.42, 24) : PARADO} inclina={macio(f, [0, 268, 300, 404, 440, 462], [3, 3, 7, 9, 5, 12])}
          mao={mix(abraco, mix(abaixa, { x: 14, y: 12 }, { x: 52, y: -44 }), { x: 74, y: -50 })} maoFundo={mix(abraco, mix(abaixa, { x: 20, y: 10 }, { x: 48, y: -60 }), { x: 72, y: -72 })}
          cabeca={{ humor: reta(f, [196, 268, 300, 380, 430, 462], [0.5, 0.4, 0.15, 0.25, 0.75, 1]), penteado: "coque", corCabelo: "#17151c", giro: macio(f, [268, 296, 404, 440], [0, 12, 14, 4]), fechado: f > 462 }} />
        <Coracoes x={520} y={1300} de={468} />
      </Cena>
    </MolduraDia>
  );
};
