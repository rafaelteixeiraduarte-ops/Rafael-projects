import { interpolate, useCurrentFrame } from "remotion";
import { Boneco, calma, mix } from "./BonecoPalavra";
import { MolduraDia, coracao } from "./MolduraDia";
import { trava } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// 1 Coríntios 6:12: no jantar, o pai rola a tela sem fim e o filho espera com um
// desenho na mão. Ele vira o celular na mesa, e a luz da casa acende.

const CHAO = 1610;
const MESA = CHAO - 176;
const VIRA = 340;

export const PalavraCelular: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [VIRA + 14, VIRA + 70, 480], [0, 0.7, 1], trava);
  const c = (a: string, b: string) => mistura(l, a, b);
  const zoom = interpolate(f, [0, 94, 150, 330, 470, 600], [1.12, 1.16, 1, 1, 1, 1.06], calma);
  const larga = interpolate(f, [VIRA, VIRA + 26], [0, 1], calma);
  const mostra = interpolate(f, [VIRA + 40, VIRA + 66], [0, 1], calma);
  const toca = interpolate(f, [468, 494], [0, 1], calma);
  const rola = Math.sin(f / 4) * 2.4 * (1 - larga);
  const cel = { x: 412 + 66 * larga, y: MESA - 74 + 66 * larga };
  const azul = 1 - larga;
  return (
    <MolduraDia som="palavra-celular" fundo="#131a30"
      gancho={{ linhas: ["Só mais", "um vídeo?"], tamanho: 156 }}
      verso={{ grande: ["“‘Tudo me é", "permitido’, mas", "eu não deixarei", "que nada me", "domine.”"], resto: [], fonte: "1 Coríntios 6:12", tamanho: 108, passo: 7, quandoFonte: 116 }}
      aplica={{ linhas: ["Tem gente", "te esperando."], tamanho: 134 }}
      final={{ linhas: ["Largue a tela.", "Viva a mesa."], tamanho: 134 }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <defs>
          <linearGradient id="parCe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c("#10162a", "#8c3b3f")} /><stop offset="0.82" stopColor={c("#222b48", "#f2a65e")} /></linearGradient>
          <linearGradient id="fioCe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c("#0c1122", "#5c2c30")} stopOpacity={0} /><stop offset="0.6" stopColor={c("#0c1122", "#5c2c30")} /></linearGradient>
          <radialGradient id="telaCe"><stop offset="0" stopColor="#8fd0ff" stopOpacity={0.5} /><stop offset="1" stopColor="#5a9bff" stopOpacity={0} /></radialGradient>
          <radialGradient id="lampCe"><stop offset="0" stopColor="#fff2c0" stopOpacity={0.9} /><stop offset="1" stopColor="#ffd27a" stopOpacity={0} /></radialGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#parCe)" />
        <g transform={`translate(540 ${CHAO}) scale(${zoom}) translate(-540 ${-CHAO})`}>
          <rect x={-200} y={CHAO + 4} width={1500} height={900} fill={c("#1a2036", "#7a3d34")} />
          <rect x={-200} y={CHAO + 4} width={1500} height={12} fill={c("#2b3452", "#a85a45")} />
          {/* luminária */}
          <circle cx={560} cy={1120} r={430} fill="url(#lampCe)" opacity={0.75 * l} />
          <rect x={556} y={880} width={8} height={170} fill="url(#fioCe)" />
          <path d="M 480 1112 Q 490 1046 560 1046 Q 630 1046 640 1112 Z" fill={c("#33406a", "#ffd166")} />
          <ellipse cx={560} cy={1114} rx={34} ry={10} fill={c("#46548a", "#fffbe6")} />
          {/* cadeiras */}
          {[[250, 1], [842, -1]].map(([x, s]) => <g key={x} transform={`translate(${x} ${CHAO + 8}) scale(${s} 1)`} stroke={c("#3a3550", "#8a4b35")} strokeWidth={17} strokeLinecap="round" fill="none"><path d="M -46 0 V -270 M 60 0 V -92 M -46 -92 H 66" /><path d="M -46 -250 H -46 M -46 -170 H -46" /></g>)}

          {/* pai */}
          <Boneco x={262} y={CHAO + 10} esc={1.45} hy={-72} pes={[{ x: 56, y: 0 }, { x: 40, y: 0 }]}
            inclina={interpolate(f, [0, VIRA, VIRA + 30, 470, 494], [15, 17, 4, 4, 9], calma)}
            mao={mix(larga, { x: 78, y: -34 + rola }, mix(toca, { x: 74, y: -26 }, { x: 80, y: -34 }))} maoFundo={mix(larga, { x: 74, y: -30 }, { x: 66, y: -24 })}
            calca={["#2c3557", "#3d4a78"]} sapato={["#231c26", "#3d2e36"]}
            roupa={{ cor: c("#4a5f80", "#2a9d8f"), luz: c("#7fa4d0", "#7fd8c9"), manga: c("#3b4d6b", "#1f8074"), mangaFundo: c("#2f3e58", "#18665d") }}
            cabeca={{ f: f + 9, humor: interpolate(f, [0, 150, VIRA, VIRA + 30, VIRA + 74], [0.35, 0.2, 0.15, 0.6, 1], trava), noite: 0.4 * (1 - l), giro: interpolate(f, [0, VIRA - 6, VIRA + 24], [20, 22, -3], calma), olharY: f < VIRA + 6 ? 2 : 0, fechado: f > 520 }} />
          {/* filho, na cadeira alta */}
          <Boneco x={834} y={CHAO - 26} esc={1.12} lado={-1} hy={-72} pes={[{ x: 48, y: 4 + Math.sin(f / 8) * 5 }, { x: 34, y: 4 - Math.sin(f / 8) * 5 }]}
            inclina={interpolate(f, [0, 200, VIRA + 26, VIRA + 60], [5, 15, 13, 3], calma)}
            mao={mix(mostra, { x: 58, y: -20 }, { x: 62, y: -62 })} maoFundo={mix(mostra, { x: 52, y: -18 }, { x: 56, y: -58 })}
            calca={["#5a4a30", "#7d6740"]} sapato={["#b8473a", "#e06a4e"]}
            roupa={{ cor: c("#8a7b45", "#ffc93f"), luz: c("#b3a26a", "#ffe48f"), manga: c("#74663a", "#e2a622"), mangaFundo: c("#5f5430", "#c48b18") }}
            cabeca={{ f: f + 40, humor: interpolate(f, [0, 60, 200, VIRA + 26, VIRA + 60], [0.55, 0.4, 0, 0, 1], trava), noite: 0.35 * (1 - l), giro: interpolate(f, [0, 200, VIRA + 20, VIRA + 50], [-4, 16, 14, -8], calma), olharY: f > 180 && f < VIRA + 20 ? 1.5 : 0, fechado: f > 530, corCabelo: "#17151c" }} />
          {/* desenho do filho */}
          <g transform={`translate(${746 - 22 * mostra} ${MESA - 8 - 92 * mostra}) rotate(${-4 + 2 * Math.sin(f / 10) * mostra}) scale(1 ${0.16 + 0.84 * mostra})`}>
            <rect x={-66} y={-54} width={132} height={104} rx={5} fill={c("#c9cede", "#fffaf0")} />
            <g opacity={mostra} stroke="#3a6fd8" strokeWidth={6} strokeLinecap="round" fill="none">
              <circle cx={-30} cy={-8} r={12} /><path d="M -30 4 V 28 M -46 12 L -30 10 L -8 14 M -30 28 L -40 42 M -30 28 L -20 42" />
              <g stroke="#e4574f"><circle cx={20} cy={4} r={9} /><path d="M 20 13 V 30 M -8 14 L 20 18 L 32 16 M 20 30 L 12 42 M 20 30 L 28 42" /></g>
            </g>
            <path transform="translate(-4 -34) scale(0.8)" d={coracao} fill="#ff6f6f" opacity={mostra} />
          </g>
          {/* mesa posta */}
          <rect x={352} y={MESA} width={420} height={22} rx={8} fill={c("#4a4666", "#c9774a")} />
          <path d={`M 396 ${MESA + 22} V ${CHAO + 8} M 728 ${MESA + 22} V ${CHAO + 8}`} stroke={c("#38344f", "#9c5636")} strokeWidth={18} />
          <g transform={`translate(588 ${MESA})`}>
            <path d="M -58 -30 H 58 Q 54 0 26 0 H -26 Q -54 0 -58 -30 Z" fill={c("#5f6a94", "#e9f1ee")} />
            <ellipse cy={-30} rx={58} ry={9} fill={c("#7480ad", "#ffb84d")} />
            {[0, 1, 2].map((i) => { const t = ((f + i * 22) % 66) / 66; return <path key={i} d={`M ${-24 + i * 24} ${-46 - 60 * t} q 10 -12 0 -24 q -10 -12 0 -24`} stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" opacity={(0.12 + 0.4 * l) * Math.sin(t * Math.PI)} />; })}
          </g>
          {/* celular */}
          <circle cx={cel.x - 30} cy={cel.y - 60} r={210} fill="url(#telaCe)" opacity={azul * (0.8 + 0.14 * Math.sin(f / 5) + 0.06 * Math.sin(f / 1.7))} />
          <g transform={`translate(${cel.x} ${cel.y}) rotate(${22 + 68 * larga})`}><rect x={-9} y={-42} width={18} height={84} rx={6} fill="#0b0e1a" /><rect x={-12} y={-36} width={5} height={72} rx={2} fill="#a9dcff" opacity={azul} /></g>
          {/* vídeos que não acabam */}
          {[0, 1, 2, 3, 4].map((i) => {
            const t = ((f + i * 23) % 115) / 115;
            return <g key={i} transform={`translate(${430 + (i % 2) * 96 + 26 * Math.sin(t * 5 + i)} ${1376 - 330 * t}) scale(${0.65 + 0.45 * t})`} opacity={azul * Math.sin(t * Math.PI) * 0.95}><rect x={-32} y={-46} width={64} height={92} rx={13} fill={["#3f77e8", "#8a5cf0", "#e0528c", "#2f9fc4", "#5a62e0"][i]} />{i % 2 ? <path transform="scale(1.1)" d={coracao} fill="#fff" /> : <path d="M -11 -17 L 18 0 L -11 17 Z" fill="#fff" />}</g>;
          })}
          {f > 474 ? [0, 1, 2, 3].map((i) => { const t = ((f - 474 + i * 26) % 104) / 104; return f - 474 > (3 - i) * 20 ? <path key={i} transform={`translate(${520 + (i - 1.5) * 64 + 14 * Math.sin(t * 6 + i)} ${1330 - 190 * t}) scale(${1.3})`} d={coracao} fill={i % 2 ? "#fff1cf" : "#ff6f6f"} opacity={Math.sin(t * Math.PI)} /> : null; }) : null}
        </g>
      </svg>
    </MolduraDia>
  );
};
