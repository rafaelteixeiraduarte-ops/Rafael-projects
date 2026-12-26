import { useCurrentFrame } from "remotion";
import { mix } from "./BonecoPalavra";
import { CHAO, Cena, Gente, Piso, macio, reta, vai } from "./CenaDia";
import { MolduraDia } from "./MolduraDia";
import { FONTE } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Salmo 27:14: na sala de espera, os ponteiros giram e nada acontece. Enquanto
// ele espera, a plantinha ao lado cresce sem ninguém notar, até abrir a flor.
export const PalavraEspera: React.FC = () => {
  const f = useCurrentFrame();
  const l = reta(f, [330, 446, 494], [0, 0.35, 1]);
  const c = (a: string, b: string) => mistura(l, a, b);
  const p = macio(f, [40, 470], [0.12, 1]);
  const flor = vai(f, 462, 500);
  const calmo = vai(f, 344, 376);
  const bate = Math.abs(Math.sin(f / 2.6)) * 9 * (1 - calmo);
  const g = f * 5;
  return (
    <MolduraDia som="palavra-espera" fundo="#2d3a48"
      gancho={{ linhas: ["E a resposta", "que não vem?"], tamanho: 138 }}
      verso={{ grande: ["“Espere no", "Senhor. Seja", "forte! Coragem!"], resto: ["Espere no Senhor.”"], fonte: "Salmo 27:14", tamanho: 110, tamanhoResto: 88, passo: 9, quandoResto: 88, quandoFonte: 122 }}
      aplica={{ linhas: ["Deus trabalha", "enquanto você", "espera."], tamanho: 122 }}
      final={{ linhas: ["Confie mais", "um pouco."], tamanho: 146, escuro: true }}>
      <Cena id="ceuEsp" l={l} ceu={["#2d3a48", "#5b7180", "#8fe0cf", "#fdf6dc"]} foco={480}>
        <rect x={-300} y={CHAO - 150} width={1700} height={150} fill={c("#465a68", "#5fc0ae")} />
        <Piso cor={c("#33424e", "#f0d3a4")} borda={c("#4d6170", "#fff0d2")} />
        {/* relógio */}
        <g transform="translate(300 1190)"><circle r={78} fill={c("#22303b", "#ff8064")} /><circle r={64} fill={c("#a9b7bd", "#fffdf5")} />{[0, 90, 180, 270].map((a) => <path key={a} transform={`rotate(${a})`} d="M 0 -56 V -46" stroke="#22303b" strokeWidth={6} />)}<path transform={`rotate(${g})`} d="M 0 8 V -48" stroke="#22303b" strokeWidth={7} strokeLinecap="round" /><path transform={`rotate(${40 + g / 12})`} d="M 0 6 V -32" stroke="#22303b" strokeWidth={9} strokeLinecap="round" /><circle r={7} fill="#22303b" /></g>
        {/* painel de senha */}
        <g transform="translate(590 1130)"><rect x={-118} width={236} height={116} rx={12} fill="#141b24" /><text y={40} textAnchor="middle" fontFamily={FONTE} fontSize={30} fill="#9fb4bf">senha</text><text y={98} textAnchor="middle" fontFamily={FONTE} fontSize={62} fill="#ffb14a">{41 + Math.floor(f / 90)}</text></g>
        {/* cadeiras */}
        <path d={`M 240 ${CHAO - 58} H 720`} stroke={c("#22303b", "#48636b")} strokeWidth={14} /><path d={`M 280 ${CHAO - 58} V ${CHAO + 12} M 680 ${CHAO - 58} V ${CHAO + 12}`} stroke={c("#22303b", "#48636b")} strokeWidth={14} strokeLinecap="round" />
        {[270, 430, 590].map((x) => <g key={x}><rect x={x - 66} y={CHAO - 236} width={26} height={160} rx={12} fill={c("#58707e", "#ff9d5c")} /><rect x={x - 66} y={CHAO - 92} width={134} height={26} rx={12} fill={c("#6a8290", "#ffb67d")} /></g>)}
        {/* planta */}
        <g transform={`translate(860 ${CHAO + 24})`}>
          <path d={`M 0 -92 Q ${-16 * p} ${-92 - 130 * p} 0 ${-92 - 270 * p}`} stroke={c("#4c7a5c", "#2f9e5b")} strokeWidth={13} strokeLinecap="round" fill="none" />
          {[0.22, 0.42, 0.62, 0.82].map((h, i) => { const s = Math.max(0, Math.min(1, (p - h) * 4)); return <path key={h} transform={`translate(-4 ${-92 - 270 * h}) rotate(${(i % 2 ? 24 : -24) + 3 * Math.sin(f / 16 + i)}) scale(${(i % 2 ? 1 : -1) * s} ${s})`} d="M 0 0 Q 40 -52 98 -22 Q 58 22 0 0 Z" fill={c("#5d9470", i % 2 ? "#46bd72" : "#38aa66")} />; })}
          <g transform={`translate(0 ${-96 - 270 * p}) scale(${0.25 + 0.95 * flor}) rotate(${20 * flor})`} opacity={vai(f, 400, 440)}>{Array.from({ length: 8 }, (_, i) => <ellipse key={i} transform={`rotate(${i * 45})`} cy={-34 * (0.4 + 0.6 * flor)} rx={16} ry={30} fill={i % 2 ? "#ff6b7e" : "#ff8c9a"} />)}<circle r={19} fill="#ffd34d" /></g>
          <path d="M -56 -96 H 56 L 42 0 H -42 Z" fill={c("#8a6455", "#e0704a")} /><rect x={-64} y={-108} width={128} height={26} rx={8} fill={c("#9d7565", "#f08b63")} />
        </g>
        <Gente x={426} y={CHAO + 10} l={l} cor="azul" esc={1.42} hy={-72} pes={[{ x: 56, y: -bate }, { x: 38, y: 0 }]} inclina={macio(f, [0, 240, 344, 384], [8, 19, 17, -3])}
          mao={mix(calmo, { x: 58, y: -34 }, { x: 46, y: -14 })} maoFundo={mix(calmo, { x: 62, y: -30 }, { x: 52, y: -10 })}
          cabeca={{ humor: reta(f, [0, 200, 350, 400, 486], [0.25, 0, 0.1, 0.65, 1]), suor: f < 330, giro: macio(f, [0, 200, 344, 384, 462, 490], [-10, 8, 8, -4, -4, 2]), olharY: f > 160 && f < 344 ? 1.6 : 0, fechado: f > 386 && f < 452 }} />
      </Cena>
    </MolduraDia>
  );
};
