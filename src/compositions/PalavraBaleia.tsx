import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Boneco, calma, mix } from "./BonecoPalavra";
import { Texto, Versiculo, trava } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Story bíblico (Jonas 2:2): no fundo do mar, dentro da baleia, ele ora. A baleia
// sobe até a luz e o esguicho devolve ele para cima.

const SOLTA = 446;
const POUSA = 486;

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [230, 330, 440], [0, 0.4, 1], trava);
  const c = (a: string, b: string) => mistura(l, a, b);
  const nivel = interpolate(f, [250, 344, 436], [-700, -120, 1500], calma);
  const zoom = interpolate(f, [0, 94, 150, 480, 590], [1.12, 1.18, 1, 1, 1.05], calma);
  const by = interpolate(f, [230, 330, 436], [1440, 1390, 1500], calma) + Math.sin(f / 22) * 12;
  const incl = interpolate(f, [230, 290, 390, 440], [0, -9, -9, 0], calma) + Math.sin(f / 26) * 1.4;
  const cauda = Math.sin(f / 11) * 10;
  const janela = interpolate(f, [426, 442], [1, 0], calma);
  const reza = interpolate(f, [104, 132], [0, 1], calma);
  const luz = interpolate(f, [150, 240], [0, 1], calma);
  const voa = interpolate(f, [SOLTA, POUSA], [0, 1], trava);
  const jato = interpolate(f, [SOLTA - 8, SOLTA + 6, SOLTA + 40, SOLTA + 60], [0, 1, 1, 0.42], calma);
  const comemora = interpolate(f, [SOLTA + 4, SOLTA + 16], [0, 1], calma);
  const hx = 165 - 235 * voa;
  const hy = -206 - 10 * voa - Math.sin(voa * Math.PI) * 330;
  const cabeca = { f, noite: 0.2 * (1 - l) };
  const roupa = { cor: c("#a8743a", "#ffb52e"), luz: c("#c99b5c", "#ffd877"), manga: c("#8c602f", "#dd911a"), mangaFundo: c("#765024", "#bb7610") };
  const ondas = (y: number, k: number) => `M -300 2400 ${Array.from({ length: 58 }, (_, i) => `L ${-300 + i * 30} ${y + Math.sin(i / 4 + f / (14 + k * 3) + k * 2) * 13}`).join(" ")} V 2400 Z`;
  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="ceuBa" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1f5fae" />
          <stop offset="0.5" stopColor="#5fa9d8" />
          <stop offset="0.8" stopColor="#ffe2b0" />
        </linearGradient>
        <linearGradient id="fundoBa" x1="0" y1="0" x2="0" y2="1920" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={c("#061525", "#1b6f9e")} />
          <stop offset="1" stopColor={c("#030a14", "#0c4a78")} />
        </linearGradient>
        <radialGradient id="barrigaBa">
          <stop offset="0" stopColor={mistura(luz, "#4a2433", "#ffb765")} />
          <stop offset="0.6" stopColor={mistura(luz, "#331827", "#a8453f")} />
          <stop offset="1" stopColor={mistura(luz, "#230f1c", "#5c2234")} />
        </radialGradient>
        <radialGradient id="haloBa">
          <stop offset="0" stopColor="#ffd98c" stopOpacity={0.55} />
          <stop offset="1" stopColor="#ffd98c" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="raioBa" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.3" stopColor="#bfeaff" />
          <stop offset="1" stopColor="#bfeaff" stopOpacity={0} />
        </linearGradient>
        <clipPath id="ventreBa"><ellipse cx={-40} cy={-46} rx={196} ry={132} /></clipPath>
      </defs>
      <rect width={1080} height={1920} fill="url(#ceuBa)" />
      <g transform={`translate(540 1500) scale(${zoom}) translate(-540 -1500)`}>
        <circle cx={850} cy={nivel - 330} r={98} fill="#fff6d4" />
        <path d={ondas(nivel - 24, 0)} fill="url(#fundoBa)" />
        {/* luz que entra na água */}
        {[180, 470, 790].map((x, i) => (
          <path key={x} d={`M ${x} -100 h 90 l ${150 + 20 * Math.sin(f / 30 + i)} 1800 h -330 Z`} fill="url(#raioBa)" opacity={interpolate(f, [240, 330, 380, 430], [0, 0.13, 0.13, 0], trava)} />
        ))}
        {/* algas e pedras do fundo */}
        <g transform={`translate(0 ${interpolate(f, [230, 380], [0, 700], calma)})`}>
          <path d="M -200 2300 V 1790 Q 60 1740 260 1780 T 700 1770 T 1300 1790 V 2300 Z" fill="#0a1a2a" />
          {[70, 160, 880, 960, 1030].map((x, i) => <path key={x} d={`M ${x} 1790 q ${20 + Math.sin(f / 20 + i) * 16} -60 0 -120 q ${-20 + Math.sin(f / 20 + i) * 16} -50 6 ${-90 - i * 8}`} stroke="#123248" strokeWidth={15} strokeLinecap="round" fill="none" />)}
        </g>
        {/* bolhas */}
        {Array.from({ length: 26 }, (_, i) => {
          const t = ((f * (1 + 1.6 * interpolate(f, [230, 300, 420], [0, 1, 1], trava)) + i * 29) % 150) / 150;
          const yy = 1900 - 1000 * t;
          return yy > nivel + 30 ? <circle key={i} cx={(i * 211) % 1080 + Math.sin(t * 9 + i) * 16} cy={yy} r={5 + (i % 4) * 4} fill="none" stroke="#a9dcf0" strokeWidth={3} opacity={0.5 * Math.sin(t * Math.PI)} /> : null;
        })}
        <circle cx={510} cy={by - 40} r={520} fill="url(#haloBa)" opacity={0.7 * luz * janela} />

        {/* baleia */}
        <g transform={`translate(545 ${by}) rotate(${incl})`}>
          {/* esguicho */}
          {jato > 0 ? (
            <g>
              <path d={`M 153 -196 Q 150 ${-196 - 210 * jato} ${120 - 40 * jato} ${-196 - 300 * jato} M 177 -196 Q 180 ${-196 - 210 * jato} ${210 + 40 * jato} ${-196 - 300 * jato} M 165 -196 V ${-196 - 330 * jato}`} stroke="#e4f8ff" strokeWidth={26} strokeLinecap="round" fill="none" />
              {Array.from({ length: 16 }, (_, i) => {
                const t = ((f + i * 7) % 34) / 34;
                const d = ((i % 8) - 3.5) * 34;
                return <circle key={i} cx={165 + d * (0.4 + t)} cy={-196 - 330 * jato + 260 * t * t - 40 * t} r={7 + (i % 3) * 4} fill="#e4f8ff" opacity={1 - t} />;
              })}
            </g>
          ) : null}
          <path d={`M -330 -40 C -400 -50 -440 ${-90 + cauda} -455 ${-120 + cauda} C -500 ${-190 + cauda} -580 ${-180 + cauda} -590 ${-150 + cauda} C -560 ${-130 + cauda} -520 ${-110 + cauda} -500 ${-84 + cauda} C -530 ${-60 + cauda} -560 ${-30 + cauda} -556 ${cauda} C -510 ${6 + cauda} -470 ${-20 + cauda} -452 ${-50 + cauda} C -420 10 -380 50 -320 70 Z`} fill={c("#23425e", "#3f7fb4")} />
          <path d="M 420 -10 C 424 -150 260 -214 60 -214 C -140 -212 -300 -150 -372 -50 C -350 70 -200 140 20 140 C 250 142 412 110 420 -10 Z" fill={c("#2b4d6c", "#4a8fc6")} />
          <path d="M 418 14 C 330 60 230 66 180 40 C 60 120 -160 110 -300 50 C -220 118 -110 140 20 140 C 230 142 400 116 418 14 Z" fill={c("#7f97a8", "#e9f5f7")} />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${336 - i * 48} ${66 + i * 6} Q ${290 - i * 50} ${112 + i * 3} ${230 - i * 54} ${118 + i * 3}`} stroke={c("#5f788c", "#b7d5de")} strokeWidth={6} strokeLinecap="round" fill="none" />)}
          <path d="M 418 6 C 350 44 280 50 232 30" stroke={c("#152c42", "#255a86")} strokeWidth={7} strokeLinecap="round" fill="none" />
          {f > 470 || (f + 20) % 110 < 6 ? <path d="M 262 -30 q 14 12 28 0" stroke="#10243a" strokeWidth={7} strokeLinecap="round" fill="none" /> : <><circle cx={276} cy={-30} r={14} fill="#0f2136" /><circle cx={281} cy={-35} r={5} fill="#fff" /></>}
          {/* barriga por dentro */}
          <g opacity={janela}>
            <g clipPath="url(#ventreBa)">
              <rect x={-260} y={-200} width={440} height={320} fill="url(#barrigaBa)" />
              {[-190, -120, -50, 20, 90].map((x) => <path key={x} d={`M ${x} -190 Q ${x - 34} -60 ${x} 100`} stroke={mistura(luz, "#5a2c3c", "#e88a62")} strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.55} />)}
              <path d={`M -260 ${52 + Math.sin(f / 13) * 4} Q -150 ${40 + Math.sin(f / 15) * 6} -40 52 T 180 ${50 + Math.sin(f / 12) * 4} V 120 H -260 Z`} fill={mistura(luz, "#1c3a50", "#3f9aa6")} />
              <Boneco
                x={-58}
                y={62}
                esc={0.86}
                hy={-32}
                pes={[{ x: 60, y: 0 }, { x: 46, y: 0 }]}
                inclina={interpolate(f, [0, 104, 132, 250], [22, 22, 10, 2], calma)}
                mao={mix(reza, { x: 52, y: -10 }, { x: 34, y: -52 })}
                maoFundo={mix(reza, { x: 56, y: -14 }, { x: 38, y: -54 })}
                calca={["#33405e", "#4a5c84"]}
                sapato={["#3a2420", "#64402f"]}
                roupa={roupa}
                cabeca={{ ...cabeca, humor: interpolate(f, [0, 150, 260, 400], [0, 0.08, 0.6, 1], trava), giro: interpolate(f, [0, 104, 132, 230, 260], [14, 14, 10, 10, -22], calma), fechado: f > 124 && f < 236, olharY: f > 236 ? -2 : 0 }}
              />
            </g>
            <ellipse cx={-40} cy={-46} rx={196} ry={132} fill="none" stroke={mistura(luz, "#1a3148", "#ffc98a")} strokeWidth={8} />
          </g>
          {/* fora da baleia */}
          {f >= SOLTA ? (
            <Boneco
              x={hx}
              y={hy + 8}
              esc={interpolate(voa, [0, 0.3], [0.5, 1.15], trava)}
              gira={-360 * interpolate(voa, [0.05, 0.92], [0, 1], calma)}
              pes={[{ x: 10, y: 0 }, { x: -14, y: 0 }]}
              inclina={-3}
              mao={mix(comemora, { x: 12, y: 13 }, { x: -60, y: -94 })}
              maoFundo={mix(comemora, { x: 20, y: 12 }, { x: 68, y: -98 + Math.sin(f / 6) * 8 })}
              dobra={-0.5}
              dobraFundo={0.5}
              calca={["#33405e", "#4a5c84"]}
              sapato={["#3a2420", "#64402f"]}
              roupa={roupa}
              cabeca={{ ...cabeca, humor: 1, giro: -14, fechado: f > 545 }}
            />
          ) : null}
          <path d={`M 60 60 C 40 130 -20 190 -90 ${206 + cauda} C -100 160 -70 90 -30 56 Z`} fill={c("#1f3b55", "#3570a4")} />
        </g>
        {/* água na frente */}
        <path d={ondas(nivel + 74, 1)} fill={c("#0d3a5c", "#1f86ac")} opacity={0.9 * interpolate(f, [370, 440], [0, 1], trava)} />
        <path d={ondas(nivel + 190, 2)} fill="#176b94" opacity={interpolate(f, [370, 440], [0, 1], trava)} />
      </g>
    </svg>
  );
};

export const PalavraBaleia: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#061525" }}>
    <Audio src={staticFile("palavra-baleia.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}>
      <Texto linhas={["Chegou", "no fundo?"]} dura={94} tamanho={150} claro modo="peso" />
    </Sequence>
    <Sequence from={96} durationInFrames={240}>
      <Versiculo dura={240} tamanho={108} grande={["“Em meu", "desespero clamei", "ao Senhor, e ele", "me respondeu.”"]} resto={[]} fonte="Jonas 2:2" quandoFonte={104} />
    </Sequence>
    <Sequence from={344} durationInFrames={98}>
      <Texto linhas={["Deus ouve", "até lá embaixo."]} dura={98} tamanho={120} passo={5} claro />
    </Sequence>
    <Sequence from={462}>
      <Texto linhas={["E te traz", "de volta."]} dura={138} tamanho={150} passo={8} claro fica />
    </Sequence>
  </AbsoluteFill>
);
