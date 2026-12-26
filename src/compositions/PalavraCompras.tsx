import { Easing, interpolate, useCurrentFrame } from "remotion";
import { Boneco, calma, mix } from "./BonecoPalavra";
import { MolduraDia, coracao } from "./MolduraDia";
import { trava } from "./PalavraAmanha";
import { Cachorro } from "./PalavraCachorro";
import { FONTE } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Hebreus 13:5: as encomendas não param de chegar e a sala fica cada vez mais
// apertada. Ele solta a caixa, abre a cortina e brinca com quem sempre esteve ali.

const CHAO = 1610;
const SOLTA = 344;
// x, base acima do chão, largura, altura, quadro em que cai, rótulo
const CAIXAS: [number, number, number, number, number, string][] = [
  [742, 0, 210, 130, -30, "10x"], [950, 0, 190, 150, -30, ""], [760, 130, 176, 112, -30, "oferta"], [940, 150, 170, 108, 34, "só hoje"],
  [772, 242, 150, 100, 96, ""], [944, 258, 158, 96, 150, "10x"], [120, 0, 176, 126, 190, "oferta"], [126, 126, 150, 104, 236, "só hoje"],
];

const Pacote: React.FC<{ w: number; h: number; rotulo: string; l: number }> = ({ w, h, rotulo, l }) => (
  <g>
    <rect x={-w / 2} y={-h} width={w} height={h} rx={5} fill={mistura(l, "#7d6a58", "#d79a5b")} /><rect x={-w / 2} y={-h} width={w} height={16} fill={mistura(l, "#6b5a4a", "#c08345")} />
    <rect x={-13} y={-h} width={26} height={h} fill={mistura(l, "#93806c", "#ecc48c")} />
    {rotulo ? <g><rect x={-62} y={-h * 0.72} width={124} height={50} rx={6} fill="#f4ecdf" /><text y={-h * 0.72 + 37} textAnchor="middle" fontFamily={FONTE} fontSize={34} fill="#a03a2c">{rotulo}</text></g> : null}
  </g>
);

export const PalavraCompras: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [SOLTA + 30, 446, 490], [0, 0.32, 1], trava);
  const c = (a: string, b: string) => mistura(l, a, b);
  const zoom = interpolate(f, [0, 94, 150, 340, 600], [1.08, 1.12, 1, 1, 1.05], calma);
  const cortina = interpolate(f, [SOLTA + 24, SOLTA + 74], [0, 1], calma);
  const solta = interpolate(f, [SOLTA, SOLTA + 16], [0, 1], { ...trava, easing: Easing.in(Easing.quad) });
  const baixa = interpolate(f, [SOLTA + 20, SOLTA + 50], [0, 1], calma);
  const recua = interpolate(f, [SOLTA + 20, 480], [0, 1], calma);
  const alegre = interpolate(f, [SOLTA + 30, SOLTA + 60], [0, 1], calma);
  const pulo = alegre * Math.abs(Math.sin(f / 7)) * 20;
  const pesa = Math.sin(f / 9) * 2;
  return (
    <MolduraDia som="palavra-compras" fundo="#2e2b3d"
      gancho={{ linhas: ["Comprou tudo.", "E o vazio?"], tamanho: 122 }}
      verso={{ grande: ["“Conservem-se", "livres do amor", "ao dinheiro"], resto: ["e contentem-se com", "o que vocês têm...”"], fonte: "Hebreus 13:5", tamanho: 108, tamanhoResto: 78, passo: 9, quandoResto: 82, quandoFonte: 132 }}
      aplica={{ linhas: ["O que te completa", "não vem em caixa."], tamanho: 98 }}
      final={{ linhas: ["Agradeça pelo", "que já tem."], tamanho: 122, escuro: true }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <defs><linearGradient id="parCp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c("#2e2b3d", "#ffd98a")} /><stop offset="0.82" stopColor={c("#544d63", "#fff1d0")} /></linearGradient></defs>
        <rect width={1080} height={1920} fill="url(#parCp)" />
        <g transform={`translate(460 ${CHAO}) scale(${zoom}) translate(-460 ${-CHAO})`}>
          {/* janela */}
          <rect x={336} y={1050} width={330} height={330} rx={10} fill={c("#3b364b", "#ffffff")} /><rect x={352} y={1066} width={298} height={298} fill={c("#3f4b6b", "#8fd6f5")} />
          <circle cx={560} cy={1170} r={58} fill="#fff3a6" opacity={l} /><path d="M 352 1364 V 1310 Q 420 1260 500 1306 T 650 1290 V 1364 Z" fill={c("#36405c", "#74c48a")} /><path d="M 501 1066 V 1364" stroke={c("#3b364b", "#ffffff")} strokeWidth={12} />
          {[-1, 1].map((s) => { const w = 168 - 104 * cortina; return <g key={s} transform={`translate(${s < 0 ? 326 : 676} 0) scale(${-s} 1)`}><path d={`M 0 1036 H ${w} Q ${w - 18} 1200 ${w + 4} 1396 H 0 Z`} fill={c("#574463", "#ff8f6b")} />{[0.3, 0.65].map((k) => <path key={k} d={`M ${w * k} 1040 Q ${w * k - 10} 1200 ${w * k + 4} 1392`} stroke={c("#48384f", "#e8734f")} strokeWidth={6} fill="none" />)}</g>; })}
          <path d="M 306 1036 H 696" stroke={c("#231f2f", "#a8643f")} strokeWidth={14} strokeLinecap="round" />
          <path d={`M 360 1364 L 650 1364 L 760 ${CHAO + 190} H 150 Z`} fill="#fff6c0" opacity={0.3 * l} />
          <rect x={-200} y={CHAO - 4} width={1500} height={900} fill={c("#3b3546", "#c98556")} /><rect x={-200} y={CHAO - 4} width={1500} height={12} fill={c("#504960", "#e6aa78")} />
          <ellipse cx={450} cy={CHAO + 74} rx={330} ry={48} fill={c("#4a4660", "#5bb8a6")} /><ellipse cx={450} cy={CHAO + 74} rx={270} ry={36} fill="none" stroke={c("#5a5573", "#a3e0d3")} strokeWidth={8} />

          {/* pilhas de encomendas */}
          {CAIXAS.map(([x, b, w, h, em, r], i) => {
            if (f < em) return null;
            const t = interpolate(f, [em, em + 12], [0, 1], { ...trava, easing: Easing.in(Easing.quad) });
            const q = f > em + 12 && em > 0 ? Math.abs(Math.sin((f - em - 12) / 3)) * 14 * Math.exp(-(f - em - 12) / 5) : 0;
            const lado = x > 500 ? 1 : -1;
            return <g key={i} transform={`translate(${x + lado * 46 * recua} ${CHAO + 14 - b - 330 * (1 - t) - q}) rotate(${Math.sin(f / 15 + i) * (b / 260) * (1 - recua)})`} opacity={interpolate(t, [0, 0.25], [0, 1], trava)}><Pacote w={w} h={h} rotulo={r} l={l} /></g>;
          })}

          {/* cachorro: espera quieto e depois faz festa */}
          <g transform={`translate(${620 - 44 * alegre} ${CHAO + 66 - pulo}) scale(1.05)`}><Cachorro f={alegre > 0 ? f : f / 9} corre={0} senta={1} bola={false} feliz={alegre} /></g>
          <ellipse cx={392} cy={CHAO + 62} rx={76} ry={10} fill="#10121f" opacity={0.22} />
          <Boneco x={392} y={CHAO + 60} esc={1.44} hy={-107 + 56 * baixa} pes={[mix(baixa, { x: 13, y: 0 }, { x: 40, y: 0 }), mix(baixa, { x: -14, y: 0 }, { x: 0, y: 0 })]}
            inclina={interpolate(f, [0, 240, SOLTA, SOLTA + 18, SOLTA + 50], [-5, -9, -8, 2, 11], calma) + pesa * (1 - solta)}
            mao={mix(solta, { x: 60, y: -30 }, mix(baixa, { x: 26, y: 8 }, { x: 66 + 6 * Math.sin(f / 6), y: -34 }))} maoFundo={mix(solta, { x: 64, y: -40 }, mix(baixa, { x: 30, y: 4 }, { x: 74, y: -48 + 5 * Math.sin(f / 6) }))}
            calca={["#2f3550", "#454e78"]} sapato={["#2d2024", "#523a38"]} roupa={{ cor: c("#6d7a5a", "#ef5b5b"), luz: c("#8f9c7b", "#ffa59a"), manga: c("#5b664b", "#cc4348"), mangaFundo: c("#4b553d", "#a93439") }}
            cabeca={{ f, humor: interpolate(f, [0, 60, 200, SOLTA, SOLTA + 30, SOLTA + 70], [0.45, 0.3, 0, 0.05, 0.5, 1], trava), noite: 0.25 * (1 - l), suor: f > 100 && f < SOLTA, giro: interpolate(f, [0, 300, SOLTA - 14, SOLTA + 10, SOLTA + 50], [0, 6, 12, 14, 4], calma), olharY: f > SOLTA - 30 && f < SOLTA + 60 ? 2 : 0, fechado: f > 500 }} />
          {/* caixa que ele carrega */}
          <g transform={`translate(${486 - 300 * solta} ${interpolate(solta, [0, 1], [CHAO - 74, CHAO + 176])}) rotate(${pesa - 4 - 5 * solta})`}><Pacote w={164} h={116} rotulo="10x" l={l} /></g>
          {f > SOLTA + 56 ? [0, 1, 2, 3].map((i) => { const t = ((f - SOLTA - 56 + i * 25) % 100) / 100; return <path key={i} transform={`translate(${500 + (i - 1.5) * 60 + 12 * Math.sin(t * 6 + i)} ${1330 - 170 * t}) scale(1.35)`} d={coracao} fill={i % 2 ? "#ffffff" : "#ff5f6d"} opacity={Math.sin(t * Math.PI)} />; }) : null}
        </g>
      </svg>
    </MolduraDia>
  );
};
