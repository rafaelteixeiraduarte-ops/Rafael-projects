import { interpolate, useCurrentFrame } from "remotion";
import { Boneco, calma, mix, passos } from "./BonecoPalavra";
import { MolduraDia, PARADO, Sombra, coracao } from "./MolduraDia";
import { trava } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Lucas 16:10: ele acha uma carteira cheia numa rua vazia. Podia guardar, mas
// corre até o ponto de ônibus e devolve para a senhora que perdeu.

const CHAO = 1610;
const PEGA = 196;
const CORRE = 332;
const CHEGA = 420;

const Carteira: React.FC<{ aberta?: number }> = ({ aberta = 0 }) => (
  <g>
    {[0, 1].map((i) => <rect key={i} x={-26 + i * 5} y={-24 - 20 * aberta - i * 5} width={46} height={36} rx={4} fill={i ? "#a5dda0" : "#6fbf73"} />)}
    <rect x={-34} y={-20} width={68} height={42} rx={8} fill="#a8482f" /><rect x={8} y={-7} width={28} height={16} rx={6} fill="#7c321f" /><circle cx={18} cy={1} r={4} fill="#ffd77a" />
  </g>
);

export const PalavraCarteira: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [CORRE, CHEGA + 10, 490], [0, 0.55, 1], trava);
  const c = (a: string, b: string) => mistura(l, a, b);
  const zoom = interpolate(f, [0, 94, 150, 480, 600], [1.12, 1.16, 1, 1, 1.08], calma);
  const corre = interpolate(f, [CORRE, CHEGA], [0, 1], calma);
  const cam = 560 * interpolate(f, [CORRE + 6, CHEGA], [0, 1], calma);
  const xEle = interpolate(f, [0, 96], [150, 372], trava) + 712 * corre;
  const andado = xEle - 150;
  const amp = interpolate(f, [0, 90, 100, CORRE, CORRE + 8, CHEGA - 10, CHEGA + 2], [27, 27, 9, 9, 28, 28, 9], trava);
  const abaixa = interpolate(f, [PEGA - 30, PEGA - 6, PEGA + 6, PEGA + 30], [0, 1, 1, 0], calma);
  const tem = f >= PEGA;
  const entrega = interpolate(f, [CHEGA + 4, CHEGA + 24], [0, 1], calma);
  const passou = interpolate(f, [CHEGA + 28, CHEGA + 46], [0, 1], calma);
  const olha = f > 236 && f < 308 ? Math.sin((f - 236) / 11.5) : 0;
  const xEla = interpolate(f, [0, 130], [620, 1290], trava);
  const elaAnda = f < 130;
  const procura = f > 330 && f < CHEGA ? Math.sin(f / 5) * 5 : 0;
  const maoEle = mix(entrega * (1 - passou), mix(tem ? 1 : 0, { x: 13, y: 12 }, { x: 58, y: -46 }), { x: 80, y: -46 });
  const maoReal = passou >= 1 ? { x: 16, y: 10 } : mix(abaixa, maoEle, { x: 62, y: -6 });
  const cartEle = { x: xEle + (maoReal.x + 8) * 1.44, y: CHAO + 34 + (-7 - 107 + 62 * abaixa + maoReal.y - 12) * 1.44 };
  const cart = !tem ? { x: 474, y: CHAO + 22 } : mix(passou, cartEle, { x: xEla - 74, y: CHAO - 214 });
  const abraco = interpolate(f, [492, 516], [0, 1], calma);
  return (
    <MolduraDia som="palavra-carteira" fundo="#2f2a44"
      gancho={{ linhas: ["E se ninguém", "tá olhando?"], tamanho: 134 }}
      verso={{ grande: ["“Quem é fiel", "no pouco,", "também é fiel", "no muito...”"], resto: [], fonte: "Lucas 16:10", tamanho: 124, passo: 8, quandoFonte: 104 }}
      aplica={{ linhas: ["Faça o certo", "mesmo assim."], tamanho: 122 }}
      final={{ linhas: ["Deus vê o que", "ninguém vê."], tamanho: 134, escuro: true }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <defs><linearGradient id="ceuCa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c("#2f2a44", "#8fc9ff")} /><stop offset="0.8" stopColor={c("#75607a", "#ffeec2")} /></linearGradient></defs>
        <rect width={1080} height={1920} fill="url(#ceuCa)" />
        <g transform={`translate(520 ${CHAO}) scale(${zoom}) translate(-520 ${-CHAO})`}>
          <circle cx={860} cy={1300 - 120 * l} r={92} fill={c("#c98d86", "#fff6c9")} opacity={0.9} />
          <g transform={`translate(${-cam * 0.35} 0)`}><path d="M -300 1700 V 1390 H -120 V 1300 H 40 V 1420 H 150 V 1260 H 300 V 1370 H 420 V 1310 H 560 V 1420 H 700 V 1280 H 850 V 1380 H 980 V 1320 H 1140 V 1410 H 1290 V 1290 H 1450 V 1380 H 1700 V 1700 Z" fill={c("#574a63", "#a9d3e8")} /></g>
          <g transform={`translate(${-cam} 0)`}>
            {/* lojas fechadas */}
            {[[-180, "#6b4a5a", "#e98a6d"], [180, "#4e5570", "#6cc2b4"], [540, "#6a5a4c", "#f3b95f"], [1510, "#5a4a68", "#b99be8"]].map(([x, a, b]) => (
              <g key={x as number} transform={`translate(${x} 0)`}>
                <rect x={0} y={1290} width={340} height={322} fill={c(a as string, b as string)} />
                <rect x={36} y={1420} width={170} height={190} fill={c("#3b3448", "#fff8e6")} />{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M 36 ${1440 + i * 22} H 206`} stroke={c("#4c435c", "#d9d2c0")} strokeWidth={5} />)}
                <rect x={236} y={1440} width={74} height={172} rx={4} fill={c("#2f293b", "#8a5a48")} />
                <path d="M -8 1350 H 348 L 330 1406 H 10 Z" fill={c("#3f3750", "#ffffff")} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M ${32 + i * 88} 1350 H ${76 + i * 88} L ${74 + i * 84} 1406 H ${34 + i * 84} Z`} fill={c("#584b6c", "#e4574f")} />)}
              </g>
            ))}
            {/* árvore e ponto de ônibus */}
            <g transform="translate(980 0)"><path d={`M 0 ${CHAO} V 1380`} stroke={c("#40354a", "#8a5a43")} strokeWidth={22} /><circle cy={1330} r={92} fill={c("#46505a", "#57b37a")} /><circle cx={-26} cy={1300} r={42} fill={c("#525e68", "#7fd09a")} /></g>
            <path d={`M 1236 ${CHAO} V 1240 M 1488 ${CHAO} V 1240`} stroke={c("#3d4a66", "#3a6fd8")} strokeWidth={14} /><rect x={1200} y={1222} width={326} height={26} rx={8} fill={c("#4b5a7c", "#4f86f0")} />
            <rect x={1330} y={CHAO - 92} width={150} height={16} rx={5} fill={c("#54627f", "#6b98f2")} /><path d={`M 1350 ${CHAO - 78} V ${CHAO} M 1460 ${CHAO - 78} V ${CHAO}`} stroke={c("#54627f", "#6b98f2")} strokeWidth={10} />
            <rect x={-900} y={CHAO - 4} width={3400} height={120} fill={c("#5d5468", "#e9dcc6")} /><rect x={-900} y={CHAO + 100} width={3400} height={20} fill={c("#80748a", "#fff8ea")} /><rect x={-900} y={CHAO + 120} width={3400} height={900} fill={c("#332e42", "#6c7690")} />
            {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-700 + i * 260} y={CHAO + 212} width={130} height={14} rx={6} fill={c("#6a6078", "#ffffff")} />)}

            <Sombra x={xEla} y={CHAO + 36} r={64} /><Sombra x={xEle} y={CHAO + 36} />
            {/* senhora */}
            <Boneco x={xEla} y={CHAO + 34} esc={1.28} lado={elaAnda ? 1 : -1} pes={elaAnda ? passos(xEla, 1.28, 17) : PARADO}
              inclina={elaAnda ? 11 : interpolate(f, [CHEGA, CHEGA + 40], [13, 6], calma)}
              mao={elaAnda ? { x: 30, y: 6 } : mix(passou, { x: 40 + procura, y: -20 }, mix(abraco, { x: 46, y: -50 }, { x: 24, y: -24 }))} maoFundo={mix(elaAnda ? 0 : passou, { x: 34, y: -10 }, mix(abraco, { x: 44, y: -46 }, { x: 30, y: -22 }))}
              calca={["#4c3f58", "#64547a"]} sapato={["#2d2230", "#4a3a4e"]} roupa={{ cor: c("#6a5b8c", "#b06ae0"), luz: c("#8b7db0", "#dfb6ff"), manga: c("#584b76", "#9452c4"), mangaFundo: c("#493e63", "#7b42a6") }}
              cabeca={{ f: f + 12, humor: elaAnda ? 0.5 : interpolate(f, [130, CHEGA + 6, CHEGA + 40], [0.05, 0.05, 1], trava), noite: 0.2 * (1 - l), penteado: "coque", corCabelo: "#d9d6de", giro: elaAnda ? 6 : interpolate(f, [CHEGA - 20, CHEGA + 10], [20, -5], calma), fechado: f > 500 }} />
            {/* bolsa dela */}
            <g transform={`translate(${xEla - (elaAnda ? -20 : 46)} ${CHAO - 104})`}><path d="M -22 -26 Q 0 -78 22 -26" stroke="#5a2f3a" strokeWidth={6} fill="none" /><rect x={-32} y={-28} width={64} height={50} rx={10} fill={c("#8a4656", "#e8557a")} /></g>

            {/* ele */}
            <Boneco x={xEle} y={CHAO + 34} esc={1.44} hy={-107 + 62 * abaixa} pes={amp > 9.5 ? passos(andado, 1.44, amp) : mix2(abaixa)}
              inclina={interpolate(f, [CORRE, CORRE + 10, CHEGA - 8, CHEGA + 4], [3, 12, 12, 4], calma) + 20 * abaixa}
              mao={maoReal} maoFundo={amp > 20 ? { x: 20 + 24 * Math.sin(andado / 26), y: -8 } : { x: 18, y: 12 }}
              calca={["#2c3557", "#41518a"]} sapato={["#b5483b", "#e8644f"]} roupa={{ cor: c("#8a7440", "#ffb92e"), luz: c("#a99260", "#ffe08a"), manga: c("#736035", "#e29a16"), mangaFundo: c("#5f4f2b", "#c07f0c") }}
              cabeca={{ f: f + 25, humor: interpolate(f, [0, 200, 250, CORRE - 10, CORRE + 14, CHEGA + 34], [0.5, 0.55, 0.25, 0.3, 0.75, 1], trava), noite: 0.2 * (1 - l), giro: (f > 96 && f < PEGA ? 14 : 0) + olha * 13, olharY: (f > 100 && f < 236) || (f > 308 && f < CORRE) ? 2 : 0, fechado: f > 520 }} />
            {passou < 1 ? <g transform={`translate(${cart.x} ${cart.y}) rotate(${tem ? 0 : -10})`}><Carteira aberta={interpolate(f, [214, 232, 316, 328], [0, 1, 1, 0], trava)} /></g> : <g transform={`translate(${xEla - 58 + 16 * abraco} ${CHAO - 158}) scale(0.9)`}><Carteira /></g>}
            {/* brilho na carteira caída */}
            {!tem && f > 60 ? [0, 1, 2].map((i) => { const t = ((f + i * 14) % 42) / 42; return <path key={i} transform={`translate(${440 + i * 34} ${CHAO - 40 - 14 * (i % 2)}) scale(${Math.sin(t * Math.PI)})`} d="M 0 -16 L 4 -4 L 16 0 L 4 4 L 0 16 L -4 4 L -16 0 L -4 -4 Z" fill="#ffe08a" />; }) : null}
            {f > CHEGA + 44 ? [0, 1, 2].map((i) => { const t = ((f - CHEGA - 44 + i * 30) % 90) / 90; return <path key={i} transform={`translate(${1190 + (i - 1) * 56} ${1250 - 150 * t}) scale(1.3)`} d={coracao} fill={i % 2 ? "#fff" : "#ff6f7d"} opacity={Math.sin(t * Math.PI)} />; }) : null}
          </g>
        </g>
      </svg>
    </MolduraDia>
  );
};
const mix2 = (a: number): typeof PARADO => [mix(a, PARADO[0], { x: 34, y: 0 }), mix(a, PARADO[1], { x: -10, y: 0 })];
