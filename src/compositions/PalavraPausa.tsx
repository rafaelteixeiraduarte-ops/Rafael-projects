import { useCurrentFrame } from "remotion";
import { mix, passos } from "./BonecoPalavra";
import { CHAO, Cena, Gente, VIRA, macio, reta, vai } from "./CenaDia";
import { MolduraDia, PARADO } from "./MolduraDia";
import { FONTE } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Marcos 6:31: ele corre dentro de uma roda, cheia de tarefas, sem sair do lugar.
// A roda para, vira a roda-gigante de um pôr do sol, e ele se senta na beira da água.
const CX = 540, CY = 1395, R = 236;
const TAREFAS = ["reunião", "prazo", "mercado", "boleto", "mensagem", "academia"];
export const PalavraPausa: React.FC = () => {
  const f = useCurrentFrame();
  const l = reta(f, [VIRA, 446, 494], [0, 0.38, 1]);
  const c = (a: string, b: string) => mistura(l, a, b);
  // giro acumulado: acelera no começo e freia na virada
  const vel = 4.6;
  const giro = f < 316 ? f * vel : 316 * vel + (1 - (1 - Math.min(1, (f - 316) / 40)) ** 2) * 20 * vel;
  const corre = reta(f, [316, 352], [1, 0]);
  const sai = vai(f, 368, 420);
  const senta = vai(f, 424, 450);
  const pos = { x: CX + 20 * (1 - sai) - 290 * sai, y: CY + R - 6 + (CHAO + 30 - CY - R + 6) * sai };
  const andando = reta(f, [368, 376, 412, 422], [0, 1, 1, 0]);
  const longe = vai(f, 384, 470);
  return (
    <MolduraDia som="palavra-pausa" fundo="#33304c"
      gancho={{ linhas: ["Corre, corre", "e não chega?"], tamanho: 140 }}
      verso={{ grande: ["“Venham comigo", "para um lugar", "deserto e", "descansem", "um pouco.”"], resto: [], fonte: "Jesus, em Marcos 6:31", tamanho: 106, passo: 9, quandoFonte: 110 }}
      aplica={{ linhas: ["Pare um pouco.", "O mundo espera."], tamanho: 106 }}
      final={{ linhas: ["Descansar", "também é fé."], tamanho: 134, escuro: true }}>
      <Cena id="ceuPau" l={l} ceu={["#33304c", "#6d5f78", "#ffb5a0", "#fff0c4"]}>
        <circle cx={740} cy={1420} r={104} fill="#fffbe0" opacity={l} />
        <path d="M -300 1560 L -80 1440 L 120 1530 L 330 1420 L 560 1540 L 800 1450 L 1010 1540 L 1400 1430 V 1700 H -300 Z" fill={c("#5a4f6b", "#e58fa0")} />
        <rect x={-300} y={1540} width={1700} height={300} fill={c("#4a4562", "#6cc7d6")} />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${40 + ((i * 197) % 1040) + 12 * Math.sin(f / 18 + i)} ${1562 + (i % 4) * 14} h ${50 + (i % 3) * 30}`} stroke="#ffffff" strokeWidth={5} strokeLinecap="round" opacity={0.12 + 0.5 * l} />)}
        <path d={`M -300 ${CHAO + 4} Q 200 ${CHAO - 20} 640 ${CHAO + 2} T 1400 ${CHAO} V 2500 H -300 Z`} fill={c("#3b364f", "#f3cf8e")} />
        {[[90, 90], [420, 170], [760, 110], [930, 210], [250, 240]].map(([x, y], i) => <ellipse key={i} cx={x} cy={CHAO + y} rx={26} ry={9} fill={c("#4a4460", "#fff0cc")} />)}
        {/* roda */}
        <g transform={`translate(${150 * longe} ${-20 * longe}) translate(${CX} ${CHAO}) scale(${1 - 0.14 * longe}) translate(${-CX} ${-CHAO})`}>
          <path d={`M ${CX} ${CY} L ${CX - 170} ${CHAO + 50} M ${CX} ${CY} L ${CX + 170} ${CHAO + 50} M ${CX - 214} ${CHAO + 50} H ${CX + 214}`} stroke={c("#2a2640", "#b5655a")} strokeWidth={18} strokeLinecap="round" />
          <circle cx={CX} cy={CY} r={R + 12} fill="none" stroke={c("#8d83a3", "#ff8a6b")} strokeWidth={24} />
          <g transform={`rotate(${-giro} ${CX} ${CY})`}>{Array.from({ length: 24 }, (_, i) => <path key={i} transform={`rotate(${i * 15} ${CX} ${CY})`} d={`M ${CX} ${CY + R - 2} V ${CY + R + 22}`} stroke={c("#4d4664", "#fff0d0")} strokeWidth={8} />)}{[0, 60, 120].map((a) => <path key={a} transform={`rotate(${a} ${CX} ${CY})`} d={`M ${CX - R} ${CY} H ${CX + R}`} stroke={c("#8d83a3", "#ffb59b")} strokeWidth={5} opacity={0.4} />)}</g>
          <circle cx={CX} cy={CY} r={18} fill={c("#2a2640", "#b5655a")} />
        </g>
        {/* tarefas em volta */}
        {TAREFAS.map((t, i) => { const a = (-giro * 0.32 + i * 60) * Math.PI / 180; const some = vai(f, 336 + i * 5, 372 + i * 5); const w = 58 + t.length * 24; return <g key={t} transform={`translate(${CX + Math.cos(a) * (330 + 40 * some)} ${CY - 40 + Math.sin(a) * (262) + 240 * some}) rotate(${Math.sin(f / 9 + i) * 5 + 30 * some})`} opacity={(1 - some) * (Math.sin(a) < 0.72 ? 1 : 0.35)}><rect x={-w / 2} y={-32} width={w} height={64} rx={10} fill={["#f2e8da", "#ffd98a", "#f4b7a5"][i % 3]} /><text y={14} textAnchor="middle" fontFamily={FONTE} fontSize={42} fill="#3a2f45">{t}</text></g>; })}
        <Gente x={pos.x} y={pos.y} l={l} cor="coral" esc={1.4} lado={f >= 366 && f < 424 ? -1 : 1} hy={-107 + 75 * senta}
          pes={senta > 0 ? [mix(senta, PARADO[0], { x: 62, y: 0 }), mix(senta, PARADO[1], { x: 44, y: 0 })] : corre > 0 ? passos(giro * 4.1, 1.4, 9 + 19 * corre) : andando > 0 ? passos(290 * sai, 1.4, 9 + 17 * andando) : PARADO}
          inclina={macio(f, [0, 200, 316, 352, 424, 452], [13, 18, 17, 9, 3, -8])}
          mao={mix(senta, { x: 16 + 32 * Math.sin(giro / 9) * corre, y: 6 - 14 * corre }, { x: -34, y: 24 })} maoFundo={mix(senta, { x: 18 - 32 * Math.sin(giro / 9) * corre, y: 8 - 14 * corre }, { x: 44, y: -10 })}
          cabeca={{ humor: reta(f, [0, 200, 330, 360, 440, 480], [0.2, 0, 0, 0.3, 0.7, 1]), suor: f < 366, giro: macio(f, [0, 200, 330, 352, 470], [0, 8, 10, 14, -8]), fechado: f > 520 }} />
      </Cena>
    </MolduraDia>
  );
};
