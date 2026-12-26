import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Boneco, calma, mix, passos } from "./BonecoPalavra";
import { Texto, Versiculo, trava } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Story bíblico (Êxodo 14:14): o mar fecha a passagem. A água se levanta como
// parede, o fundo seca e ele atravessa ao lado dos peixes.

const ESC = 1.35;
const chao = (x: number) => interpolate(x, [520, 860], [1590, 1700], calma);
const CORES = ["#ffb52e", "#ff7f5c", "#ffe08a", "#ff9fb0"];
const PEIXES = [[640, 1290, 1.1], [820, 1180, 0.8], [980, 1360, 1.3], [1130, 1230, 0.9], [1270, 1420, 1], [1420, 1190, 1.2], [1560, 1340, 0.85], [760, 1430, 0.75], [1060, 1500, 0.8], [1680, 1230, 1]];

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [220, 350, 440, 500], [0, 0.45, 0.6, 1], trava);
  const c = (a: string, b: string) => mistura(l, a, b);
  const abre = interpolate(f, [222, 336], [0, 1], calma);
  const anda = interpolate(f, [344, 356, 588, 600], [0, 1, 1, 1], trava);
  const wx = 360 + interpolate(f, [344, 600], [0, 860], { ...trava, easing: (t) => t * t * 0.12 + t * 0.88 });
  const y = chao(wx);
  const lad = (chao(wx + 10) - chao(wx - 10)) / 20;
  const pes = passos(wx, ESC, 9 + 18 * anda).map((p) => ({ x: p.x, y: p.y + p.x * lad })) as [{ x: number; y: number }, { x: number; y: number }];
  const balanco = Math.sin((wx / (4 * 28 * ESC)) * 2 * Math.PI) * 26 * anda;
  const cam = interpolate(wx, [360, 520, 1220], [0, 60, 700], trava);
  const zoom = interpolate(f, [0, 94, 150, 480, 590], [1.12, 1.17, 1, 1, 1.05], calma);
  const vento = 1 - abre;
  const onda = (x: number, k: number, h: number) => Math.sin(x / 120 + f / (10 + k * 3) + k * 2) * h + Math.sin(x / 47 - f / 8 + k) * h * 0.3;
  const topo = (x: number) => 1500 - 500 * abre * interpolate(x, [500, 760], [0, 1], calma) + onda(x, 0, 16 + 14 * vento);
  const linha = (fn: (x: number) => number, de: number) => Array.from({ length: Math.ceil((2300 - de) / 24) }, (_, i) => `L ${de + i * 24} ${fn(de + i * 24)}`).join(" ");
  const frente = (x: number) => 1560 + 330 * abre + onda(x, 1, 14 + 34 * vento) - interpolate(x, [250, 680], [-560, 0], calma);
  const paz = interpolate(f, [462, 490], [0, 1], calma);
  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="ceuMa" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c("#141a2a", "#c2455c")} />
          <stop offset="0.45" stopColor={c("#26304a", "#f08a62")} />
          <stop offset="0.8" stopColor={c("#3d4866", "#ffd79a")} />
        </linearGradient>
        <linearGradient id="paredeMa" x1="0" y1="1000" x2="0" y2="1720" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={c("#2d4f6b", "#3fc6c4")} />
          <stop offset="1" stopColor={c("#142a44", "#0f5f86")} />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ceuMa)" />
      <g transform={`translate(400 1600) scale(${zoom}) translate(-400 -1600)`}>
        {[[150, 1040, 1.2], [560, 1000, 1.35], [950, 1050, 1.2]].map(([x, yy, e], i) => (
          <path key={i} transform={`translate(${x + (i - 1) * 500 * abre + Math.sin(f / 30 + i) * 14} ${yy}) scale(${e})`} opacity={1 - abre} d="M -170 40 C -210 0 -160 -60 -110 -44 C -90 -100 0 -104 24 -58 C 70 -90 140 -56 134 -8 C 184 0 180 50 140 50 H -140 Q -160 50 -170 40 Z" fill="#1b2236" />
        ))}
        <circle cx={250} cy={1380 - 200 * l} r={92} fill="#fff1c4" opacity={interpolate(l, [0.2, 0.6], [0, 1], trava)} />
        <g transform={`translate(${-cam} 0)`}>
          {/* parede de água ao fundo */}
          <path d={`M -200 2300 ${linha(topo, -200)} V 2300 Z`} fill="url(#paredeMa)" />
          <path d={`M -200 ${topo(-200)} ${linha(topo, -200)}`} fill="none" stroke={c("#7f9ab4", "#eafff8")} strokeWidth={12} strokeLinecap="round" />
          {Array.from({ length: 9 }, (_, i) => (
            <path key={i} d={`M ${700 + i * 170 + Math.sin(f / 26 + i) * 14} ${1090 + (i % 3) * 40} q 18 ${120} -6 ${250 + (i % 4) * 40}`} stroke="#d8fff6" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.2 * abre} />
          ))}
          {/* baleia ao longe */}
          <g transform={`translate(${900 + (f - 300) * 1.5} ${1250 + Math.sin(f / 30) * 12}) scale(1.2)`} opacity={0.32 * interpolate(abre, [0.75, 1], [0, 1], trava)} fill="#0b3f66">
            <path d="M 150 0 C 150 -56 60 -78 -10 -62 C -70 -50 -110 -10 -150 -8 C -170 -30 -196 -40 -210 -34 C -200 -14 -196 0 -210 24 C -190 26 -170 16 -152 6 C -110 44 -40 56 30 52 C 110 50 150 36 150 0 Z" />
          </g>
          {PEIXES.map(([x, yy, e], i) => {
            const px = x + ((f - 300) * (0.5 + (i % 3) * 0.35));
            return (
              <g key={i} transform={`translate(${px} ${yy + Math.sin(f / 14 + i * 2) * 10}) scale(${e})`} opacity={interpolate(abre, [0.7 + (i % 4) * 0.05, 1], [0, 1], trava)}>
                <path d={`M -28 0 L -56 ${-18 + Math.sin(f / 3 + i) * 6} L -50 0 L -56 ${18 + Math.sin(f / 3 + i) * 6} Z`} fill={mistura(0.25, CORES[i % 4], "#a03a30")} />
                <path d="M 38 0 C 24 -26 -14 -26 -34 0 C -14 26 24 26 38 0 Z" fill={CORES[i % 4]} />
                <path d="M -2 -18 Q 6 0 -2 18" stroke="#fff6e6" strokeWidth={6} fill="none" />
                <circle cx={21} cy={-5} r={4} fill="#1a2440" />
              </g>
            );
          })}
          {/* areia */}
          <path d={`M -400 2300 V 1590 ${linha(chao, -400)} V 2300 Z`} fill={c("#3c3a4a", "#e6b877")} />
          <path d={`M -400 1590 ${linha(chao, -400)}`} fill="none" stroke={c("#5d5a6c", "#ffe2ab")} strokeWidth={12} />
          {[[720, 1716, "#ff7f5c"], [960, 1770, "#ffe08a"], [1240, 1730, "#ff9fb0"], [1480, 1775, "#ff7f5c"]].map(([x, yy, cor], i) => i % 2 ? (
            <path key={i} transform={`translate(${x} ${yy}) rotate(${i * 20})`} d="M 0 -26 L 7 -8 L 26 -8 L 11 4 L 17 23 L 0 11 L -17 23 L -11 4 L -26 -8 L -7 -8 Z" fill={String(cor)} strokeLinejoin="round" stroke={String(cor)} strokeWidth={7} />
          ) : (
            <path key={i} transform={`translate(${x} ${yy})`} d="M -26 12 Q -30 -26 0 -28 Q 30 -26 26 12 Z M 0 -26 V 10 M -13 -22 L -9 10 M 13 -22 L 9 10" fill={String(cor)} stroke="#c25548" strokeWidth={3} />
          ))}

          <ellipse cx={wx} cy={y + 8} rx={70} ry={10} fill="#1a1420" opacity={0.3 * (1 - lad)} />
          <Boneco
            x={wx}
            y={y + 8}
            esc={ESC}
            pes={pes}
            inclina={interpolate(f, [0, 224, 300, 344, 360, 470], [9, 9, -6, -2, 6, 2], calma)}
            mao={mix(paz, { x: 12 + balanco, y: 13 - Math.abs(balanco) * 0.3 }, { x: -52, y: -100 })}
            maoFundo={mix(paz, { x: 20 - balanco, y: 12 - Math.abs(balanco) * 0.3 }, { x: 62, y: -104 })}
            dobra={1 - 1.5 * paz}
            dobraFundo={1 - 0.5 * paz}
            calca={["#4a3a34", "#6b5348"]}
            sapato={["#d9d2c4", "#ffffff"]}
            roupa={{ cor: c("#54506e", "#f4f0e2"), luz: c("#6f6b8a", "#ffffff"), manga: c("#474360", "#dcd3bd"), mangaFundo: c("#3a3750", "#c4b99f") }}
            cabeca={{ f, humor: interpolate(f, [0, 226, 320, 420], [0.02, 0.06, 0.6, 1], trava), noite: 0.3 * (1 - l), suor: f < 210, giro: interpolate(f, [0, 226, 280, 340, 370, 420, 480], [8, 8, -28, -20, -4, -18, -12], calma), olharY: f > 226 && f < 450 ? -1.5 : 0, fechado: f > 545 }}
          />
          {/* água da frente: baixa e abre a passagem */}
          <path d={`M 250 2300 ${linha(frente, 250)} V 2300 Z`} fill={c("#1c3a57", "#1f93a6")} opacity={0.95} />
          <path d={`M 250 ${frente(250)} ${linha(frente, 250)}`} fill="none" stroke={c("#8fa8c0", "#eafff8")} strokeWidth={11} strokeLinecap="round" />
          <path d={`M 250 2300 ${linha((x) => frente(x) + 90 + onda(x, 3, 12), 250)} V 2300 Z`} fill={c("#14304a", "#17798f")} />
          {/* respingos enquanto a água sobe */}
          {Array.from({ length: 26 }, (_, i) => {
            const t = ((f * 1.2 + i * 17) % 46) / 46;
            const x = 560 + ((i * 173) % 900);
            return <circle key={i} cx={x + (i % 2 ? 40 : -40) * t} cy={topo(x) - 110 * Math.sin(t * Math.PI)} r={5 + (i % 3) * 3} fill="#eafff8" opacity={(1 - t) * Math.sin(abre * Math.PI)} />;
          })}
        </g>
      </g>
    </svg>
  );
};

export const PalavraMar: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#141a2a" }}>
    <Audio src={staticFile("palavra-mar.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}>
      <Texto linhas={["Parece que", "não tem saída?"]} dura={94} tamanho={122} claro modo="peso" />
    </Sequence>
    <Sequence from={96} durationInFrames={240}>
      <Versiculo dura={240} tamanho={122} tamanhoResto={84} grande={["“O Senhor", "lutará por", "vocês;"]} resto={["tão somente", "acalmem-se.”"]} fonte="Êxodo 14:14" quandoFonte={112} />
    </Sequence>
    <Sequence from={344} durationInFrames={108}>
      <Texto linhas={["Onde era mar,", "Deus abre", "caminho."]} dura={108} tamanho={126} passo={6} claro />
    </Sequence>
    <Sequence from={462}>
      <Texto linhas={["Confie", "e atravesse."]} dura={138} tamanho={148} passo={8} claro fica />
    </Sequence>
  </AbsoluteFill>
);
