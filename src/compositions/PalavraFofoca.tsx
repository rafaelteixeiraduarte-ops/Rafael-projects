import { interpolate, useCurrentFrame } from "remotion";
import { Boneco, calma, mix, passos } from "./BonecoPalavra";
import { MolduraDia, PARADO, Sombra, coracao } from "./MolduraDia";
import { trava } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Efésios 4:29: no trabalho, o cochicho vira uma nuvem em cima da colega. Ele não
// repassa: vai até ela com um café e uma palavra boa, e a nuvem se abre.

const CHAO = 1610;
const VAI = 346;
const CHEGA = 412;

const Balao: React.FC<{ cor: string; children?: React.ReactNode }> = ({ cor, children }) => (<g><path d="M -58 -40 Q -58 -66 -32 -66 H 40 Q 66 -66 66 -40 V -10 Q 66 16 40 16 H -14 L -40 40 L -36 16 Q -58 14 -58 -10 Z" fill={cor} />{children}</g>);
const Rabisco: React.FC = () => <path d="M -36 -26 q 10 -22 20 0 t 20 0 t 20 0 t 18 0 M -34 -4 q 12 -16 22 0 t 22 0 t 20 -2" stroke="#8c93ad" strokeWidth={7} strokeLinecap="round" fill="none" />;

export const PalavraFofoca: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [CHEGA, CHEGA + 60, 500], [0, 0.75, 1], trava);
  const c = (a: string, b: string) => mistura(l, a, b);
  const zoom = interpolate(f, [0, 94, 150, 340, 480, 600], [1.1, 1.14, 1, 1, 1, 1.07], calma);
  const anda = interpolate(f, [VAI, CHEGA], [0, 1], trava);
  const xEle = 462 + 192 * anda;
  const andando = interpolate(f, [VAI, VAI + 8, CHEGA - 6, CHEGA + 4], [0, 1, 1, 0], trava);
  const da = interpolate(f, [CHEGA + 6, CHEGA + 26], [0, 1], calma);
  const recebe = interpolate(f, [CHEGA + 22, CHEGA + 40], [0, 1], calma);
  const nuvem = interpolate(f, [40, 300], [0.25, 1], trava) * interpolate(f, [CHEGA + 24, CHEGA + 60], [1, 0], calma);
  const cochicha = interpolate(f, [330, 344], [1, 0], trava);
  const nao = f > 306 && f < VAI ? Math.sin((f - 306) / 3) * 9 * interpolate(f, [306, 312, 338, VAI], [0, 1, 1, 0], trava) : 0;
  const copo = mix(recebe, { x: xEle + 112, y: CHAO - 236 - 14 * da }, { x: 800, y: CHAO - 250 });
  return (
    <MolduraDia som="palavra-fofoca" fundo="#2b3145"
      gancho={{ linhas: ["Viu o que", "falaram dela?"], tamanho: 134 }}
      verso={{ grande: ["“Nenhuma palavra", "torpe saia da boca", "de vocês,"], resto: ["mas apenas a que", "for útil para", "edificar os outros...”"], fonte: "Efésios 4:29", tamanho: 98, passo: 6, quandoResto: 74, quandoFonte: 136 }}
      aplica={{ linhas: ["Deixe a fofoca", "morrer em você."], tamanho: 114 }}
      final={{ linhas: ["Fale com ela,", "não dela."], tamanho: 142, escuro: true }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <defs><linearGradient id="parFo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c("#2b3145", "#7fd3e6")} /><stop offset="0.82" stopColor={c("#565d78", "#fdf3d3")} /></linearGradient></defs>
        <rect width={1080} height={1920} fill="url(#parFo)" />
        <g transform={`translate(600 ${CHAO}) scale(${zoom}) translate(-600 ${-CHAO})`}>
          {/* janela do escritório */}
          <rect x={360} y={1130} width={400} height={230} rx={10} fill={c("#3d455f", "#fffdf2")} />
          <rect x={374} y={1144} width={372} height={202} fill={c("#6a7390", "#a5e3f2")} />
          <circle cx={660} cy={1210} r={42} fill="#ffd34d" opacity={l} />
          <path d="M 374 1346 V 1300 H 430 V 1262 H 486 V 1310 H 540 V 1240 H 588 V 1322 H 650 V 1290 H 700 V 1330 H 746 V 1346 Z" fill={c("#4b5370", "#6fb6cf")} />
          <path d="M 560 1144 V 1346" stroke={c("#3d455f", "#fffdf2")} strokeWidth={12} />
          <rect x={-200} y={CHAO - 6} width={1500} height={900} fill={c("#3a3f55", "#e2a86f")} />
          <rect x={-200} y={CHAO - 6} width={1500} height={12} fill={c("#4d536d", "#f3c795")} />
          {/* balcão do café */}
          <rect x={-60} y={CHAO - 176} width={196} height={176} fill={c("#4a4456", "#c56a4a")} /><rect x={-70} y={CHAO - 190} width={216} height={18} rx={5} fill={c("#6a6377", "#fff3dc")} />
          <rect x={14} y={CHAO - 294} width={92} height={104} rx={10} fill={c("#23263a", "#334a66")} /><rect x={30} y={CHAO - 244} width={60} height={54} rx={4} fill={c("#11131f", "#1d2c40")} /><circle cx={34} cy={CHAO - 272} r={7} fill="#ff6a55" />
          {/* mesa dela */}
          <rect x={944} y={CHAO - 176} width={240} height={18} rx={5} fill={c("#6a6377", "#fff3dc")} /><path d={`M 968 ${CHAO - 160} V ${CHAO}`} stroke={c("#4a4456", "#c56a4a")} strokeWidth={16} />
          <path d={`M 990 ${CHAO - 178} H 1080 L 1096 ${CHAO - 262} H 1010 Z`} fill={c("#23263a", "#334a66")} />

          <Sombra x={236} y={CHAO + 36} /><Sombra x={xEle} y={CHAO + 36} /><Sombra x={872} y={CHAO + 36} />
          {/* colega que cochicha */}
          <Boneco x={236} y={CHAO + 34} esc={1.4} pes={PARADO} inclina={interpolate(f, [0, 320, 352, 480], [13, 13, 2, 3], calma)}
            mao={mix(cochicha, { x: 14, y: 12 }, { x: 52, y: -92 })} maoFundo={{ x: 20, y: 10 }}
            calca={["#33374c", "#474c66"]} sapato={["#1f1a22", "#3a2e36"]} roupa={{ cor: c("#7c6a52", "#8f7bd8"), luz: c("#9c896f", "#c3b5f5"), manga: c("#685843", "#7461bd"), mangaFundo: c("#574a38", "#5f4ea2") }}
            cabeca={{ f, humor: interpolate(f, [0, 320, 352, 470, 510], [0.75, 0.75, 0.25, 0.3, 0.8], trava), noite: 0.2 * (1 - l), penteado: "curto", giro: interpolate(f, [0, 320, 352], [4, 4, -2], calma) }} />
          {/* ela */}
          <Boneco x={872} y={CHAO + 34} esc={1.36} lado={-1} pes={PARADO} inclina={interpolate(f, [0, 260, CHEGA + 6, CHEGA + 40], [6, 15, 12, 1], calma)}
            mao={mix(recebe, { x: 14, y: 12 }, { x: 52, y: -52 })} maoFundo={mix(recebe, { x: 20, y: 10 }, { x: 48, y: -46 })}
            calca={["#3b3550", "#544c70"]} sapato={["#7d3540", "#b14e58"]} roupa={{ cor: c("#8a5a66", "#ff6f7d"), luz: c("#a97a85", "#ffb3b3"), manga: c("#734a55", "#dd5263"), mangaFundo: c("#603d47", "#bb4152") }}
            cabeca={{ f: f + 30, humor: interpolate(f, [0, 220, CHEGA + 14, CHEGA + 46], [0.4, 0, 0.1, 1], trava), noite: 0.2 * (1 - l), penteado: "coque", tomPele: "moreno", giro: interpolate(f, [0, 240, CHEGA, CHEGA + 34], [6, 19, 10, -5], calma), olharY: f > 160 && f < CHEGA + 10 ? 1.5 : 0, fechado: f > 540 }} />
          {/* ele */}
          <Boneco x={xEle} y={CHAO + 34} esc={1.42} lado={f < VAI ? -1 : 1} pes={andando > 0 ? passos(xEle - 462, 1.42, 9 + 19 * andando) : PARADO} inclina={f < VAI ? 1 : 4}
            mao={f < VAI ? { x: 50, y: -40 } : { x: 58 + 14 * da * (1 - recebe), y: -48 }} maoFundo={{ x: 16, y: 12 }}
            calca={["#2c3557", "#3f4e82"]} sapato={["#2d2024", "#523a38"]} roupa={{ cor: c("#4d7a78", "#1fa39a"), luz: c("#7fa5a1", "#83ddd2"), manga: c("#3e6462", "#188079"), mangaFundo: c("#335251", "#126660") }}
            cabeca={{ f: f + 60, humor: interpolate(f, [0, 200, 306, VAI, CHEGA, CHEGA + 34], [0.4, 0.3, 0.2, 0.45, 0.7, 1], trava), noite: 0.2 * (1 - l), giro: nao + (f < VAI ? -2 : 0) }} />
          {/* café */}
          {f < VAI ? null : <g transform={`translate(${copo.x} ${copo.y})`}><path d="M -17 -34 H 17 L 12 14 H -12 Z" fill="#fff8ea" /><rect x={-20} y={-42} width={40} height={10} rx={4} fill="#c5603f" /><path transform="translate(0 -10) scale(0.5)" d={coracao} fill="#e8554f" /></g>}
          {f < VAI ? <g transform={`translate(${462 - 76} ${CHAO - 210})`}><path d="M -17 -34 H 17 L 12 14 H -12 Z" fill="#e8e2d6" /><rect x={-20} y={-42} width={40} height={10} rx={4} fill="#8a5a4c" /></g> : null}

          {/* cochichos que voam até ela */}
          {[0, 1, 2].map((i) => {
            const ini = 6 + i * 104;
            const t = interpolate(f, [ini, ini + 24, ini + 40, ini + 98], [0, 0.25, 0.25, 1], calma);
            const o = interpolate(f, [ini, ini + 12, ini + 80, ini + 98], [0, 1, 1, 0], trava);
            return o > 0 ? <g key={i} transform={`translate(${330 + 540 * t} ${1240 - 100 * Math.sin(t * Math.PI)}) scale(${0.7 + 0.4 * Math.min(1, t * 4)})`} opacity={o}><Balao cor="#171a28"><Rabisco /></Balao></g> : null;
          })}
          {/* nuvem sobre ela */}
          <g transform={`translate(${868 + Math.sin(f / 22) * 8} ${1206 - 30 * (1 - nuvem)}) scale(${0.35 + 0.6 * nuvem})`} opacity={Math.min(1, nuvem * 1.6)} fill="#171a28"><circle r={70} cy={-10} /><circle cx={78} cy={14} r={50} /><circle cx={-80} cy={14} r={54} /><rect x={-132} y={14} width={260} height={52} rx={26} /></g>
          {/* palavra boa */}
          {f > CHEGA + 14 ? <g transform={`translate(${742} ${1216 + Math.sin(f / 14) * 5}) scale(${1.3 * interpolate(f, [CHEGA + 14, CHEGA + 30], [0.2, 1], calma)})`} opacity={interpolate(f, [CHEGA + 14, CHEGA + 24], [0, 1], trava)}><Balao cor="#ffffff"><path transform="translate(4 -24) scale(1.35)" d={coracao} fill="#ff5f6d" /></Balao></g> : null}
          {f > 484 ? [0, 1, 2, 3, 4, 5].map((i) => { const t = ((f - 484 + i * 17) % 102) / 102; return <circle key={i} cx={560 + i * 82} cy={1420 - 260 * t} r={8 + (i % 3) * 3} fill={["#ffd34d", "#ff8f7a", "#ffffff"][i % 3]} opacity={0.9 * Math.sin(t * Math.PI)} />; }) : null}
        </g>
      </svg>
    </MolduraDia>
  );
};
