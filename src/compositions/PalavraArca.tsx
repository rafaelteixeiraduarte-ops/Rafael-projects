import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Boneco, calma, mix } from "./BonecoPalavra";
import { Texto, Versiculo, trava } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Story bíblico (Gênesis 9:13): chove sem parar sobre a arca. A chuva cessa, a
// pomba volta com um ramo e o arco-íris abre sobre a terra seca.

const AX = 540;
const ARCO = ["#ff6b5c", "#ffa14a", "#ffe06a", "#7fd08a", "#5db8e8", "#9a86dc"];

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [226, 330, 420, 480], [0, 0.35, 0.6, 1], trava);
  const c = (a: string, b: string) => mistura(l, a, b);
  const forca = interpolate(f, [210, 340], [1, 0.25], calma);
  const chuva = interpolate(f, [216, 270], [1, 0], trava);
  const seca = interpolate(f, [330, 452], [0, 1], calma);
  const zoom = interpolate(f, [0, 94, 150, 480, 590], [1.12, 1.17, 1, 1, 1.04], calma);
  const h = 8 + 34 * forca;
  const onda = (x: number, k: number) => Math.sin(x / 150 + f / (12 + k * 2) + k * 1.9) * h + Math.sin(x / 67 - f / 9 + k) * h * 0.22;
  const camada = (y: number, k: number) => `M -300 2500 ${Array.from({ length: 58 }, (_, i) => `L ${-300 + i * 30} ${y + onda(-300 + i * 30, k)}`).join(" ")} V 2500 Z`;
  const flutua = 1 - interpolate(f, [370, 420], [0, 1], calma);
  const ay = 1500 + onda(AX, 1) * 0.8 * flutua;
  const rot = ((onda(AX + 200, 1) - onda(AX - 200, 1)) / 400) * 40 * flutua;
  const larga = interpolate(f, [262, 330], [0, 1], calma);
  const pomba = interpolate(f, [286, 396], [0, 1], calma);
  const estende = interpolate(f, [350, 384], [0, 1], calma);
  const dx = -230;
  const maoPouso = { x: 72, y: -76 };
  const px = 760 - 899 * pomba + 0;
  const py = -560 + 332 * pomba - Math.sin(pomba * Math.PI) * 60;
  const pousada = pomba >= 1;
  const asa = pousada ? 0.25 : Math.sin(f / 2.4);
  const nuvem = "M -170 40 C -210 0 -160 -60 -110 -44 C -90 -100 0 -104 24 -58 C 70 -90 140 -56 134 -8 C 184 0 180 50 140 50 H -140 Q -160 50 -170 40 Z";
  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="ceuAr" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c("#221f33", "#3b4fb0")} />
          <stop offset="0.45" stopColor={c("#37334d", "#7f9be6")} />
          <stop offset="0.8" stopColor={c("#524c68", "#ffe3cf")} />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ceuAr)" />
      <g transform={`translate(540 1600) scale(${zoom}) translate(-540 -1600)`}>
        {/* arco-íris */}
        <g opacity={0.92}>
          {ARCO.map((cor, i) => {
            const r = 590 - i * 27;
            const t = interpolate(f, [326 + i * 5, 424 + i * 5], [0, 1], calma);
            return t > 0 ? <path key={cor} d={`M ${AX - r} 1600 A ${r} ${r} 0 0 1 ${AX + r} 1600`} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - t} stroke={cor} strokeWidth={28} fill="none" /> : null;
          })}
        </g>
        {/* nuvens */}
        {[[130, 1010, 1.25, -1], [520, 975, 1.15, -1], [900, 1010, 1.3, 1]].map(([x, y, e, d], i) => (
          <path key={i} transform={`translate(${x + d * 560 * interpolate(f, [240, 380], [0, 1], calma) + Math.sin(f / 30 + i) * 12} ${y}) scale(${e})`} d={nuvem} fill={c("#312d45", "#fff4ec")} />
        ))}
        {[[90, 1580, 0.95], [1000, 1580, 1.05]].map(([x, y, e], i) => (
          <path key={i} transform={`translate(${x} ${y}) scale(${e * interpolate(f, [440 + i * 8, 476 + i * 8], [0.6, 1], calma)})`} opacity={interpolate(f, [440 + i * 8, 476 + i * 8], [0, 1], trava)} d={nuvem} fill="#fff8f2" />
        ))}
        {Array.from({ length: 50 }, (_, i) => {
          const t = ((f * (1.4 + (i % 4) * 0.12) * 26 + i * 97) % 700) / 700;
          return <path key={i} d={`M ${((i * 71) % 1160) - t * 90} ${1010 + t * 640} l -9 50`} stroke="#b9b6dc" strokeWidth={4} strokeLinecap="round" opacity={0.5 * chuva} />;
        })}
        <path d={camada(1540 + 520 * seca, 0)} fill={c("#3e3a57", "#6fc0d8")} />
        {/* terra seca */}
        <g transform={`translate(0 ${330 * (1 - interpolate(f, [310, 420], [0, 1], calma))})`}>
          <path d="M -300 2500 V 1690 Q 100 1600 540 1590 T 1400 1690 V 2500 Z" fill={c("#2f4a4a", "#63ae6a")} />
          <path d="M -300 2500 V 1790 Q 300 1720 700 1760 T 1400 1770 V 2500 Z" fill={c("#294242", "#4c9660")} />
          {Array.from({ length: 16 }, (_, i) => {
            const s = interpolate(f, [440 + i * 5, 462 + i * 5], [0, 1], calma);
            const x = 50 + ((i * 211) % 1000);
            const y = 1730 + ((i * 47) % 170);
            return (
              <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
                <path d="M 0 0 V -34" stroke="#2f7a4c" strokeWidth={6} strokeLinecap="round" />
                {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 9} cy={-40 + Math.sin((a * Math.PI) / 180) * 9} r={8} fill={i % 3 === 0 ? "#fff4e0" : i % 3 === 1 ? "#ffb3a0" : "#ffe06a"} />)}
                <circle cy={-40} r={6} fill="#e8903c" />
              </g>
            );
          })}
        </g>

        {/* arca */}
        <g transform={`translate(${AX} ${ay}) rotate(${rot})`}>
          {/* girafa */}
          <g transform={`translate(292 -50) rotate(${Math.sin(f / 24) * 2.5 + 4 * (1 - l)})`}>
            <path d="M -24 0 L -14 -250 H 16 L 30 0 Z" fill={c("#8d7a52", "#ffcf5c")} />
            {[[-4, -40, 10], [12, -84, 8], [-6, -120, 9], [8, -164, 7], [-3, -204, 7]].map(([x, y, r]) => <circle key={y} cx={x} cy={y} r={r} fill={c("#5d4636", "#c07a35")} />)}
            <path d="M -6 -280 L -12 -312 M 10 -282 L 12 -314" stroke={c("#5d4636", "#c07a35")} strokeWidth={7} strokeLinecap="round" />
            <circle cx={-12} cy={-314} r={7} fill={c("#5d4636", "#c07a35")} /><circle cx={12} cy={-316} r={7} fill={c("#5d4636", "#c07a35")} />
            <path d="M 18 -240 C 26 -286 -8 -296 -24 -276 L -66 -250 C -78 -240 -70 -222 -54 -224 L -14 -230 Z" fill={c("#8d7a52", "#ffcf5c")} />
            <path d="M 16 -276 Q 44 -290 46 -270 Q 30 -262 16 -264 Z" fill={c("#7a6846", "#e8b03f")} />
            {l > 0.5 ? <path d="M -28 -262 q 7 -9 14 0" stroke="#3a2418" strokeWidth={5} strokeLinecap="round" fill="none" /> : <circle cx={-20} cy={-262} r={5.5} fill="#2a1a14" />}
          </g>
          {/* casa */}
          <rect x={-90} y={-250} width={300} height={210} fill={c("#6b5148", "#d98a50")} />
          <path d="M -126 -244 L -70 -330 H 190 L 246 -244 Z" fill={c("#4a3840", "#b5533c")} />
          <path d="M -90 -196 H 210 M -90 -146 H 210 M -90 -96 H 210" stroke={c("#5a433d", "#bf7340")} strokeWidth={5} />
          {/* elefante na janela */}
          <circle cx={60} cy={-150} r={72} fill={c("#c79a55", "#ffe7ac")} />
          <g transform={`translate(60 ${-140 + Math.sin(f / 16) * 3})`} fill={c("#77788f", "#9aa8c8")}>
            <ellipse cx={-44} cy={-8} rx={25} ry={32} /><ellipse cx={44} cy={-8} rx={25} ry={32} />
            <circle r={39} />
            <path d={`M -13 10 Q -14 50 ${-4 + Math.sin(f / 12) * 6} 74 Q 14 78 14 62 Q 8 46 14 10 Z`} />
            <circle cx={-16} cy={-6} r={4.5} fill="#22203a" /><circle cx={16} cy={-6} r={4.5} fill="#22203a" />
          </g>
          <circle cx={60} cy={-150} r={74} fill="none" stroke={c("#4a3840", "#8d4a30")} strokeWidth={12} />

          {/* guarda-chuva */}
          <g transform={`translate(${dx + 40 - 900 * larga} ${-184 - 190 * larga}) rotate(${interpolate(f, [0, 262], [4, 4], trava) + Math.sin(f / 9) * 3 - 70 * larga})`} opacity={interpolate(larga, [0.7, 1], [1, 0], trava)}>
            <path d="M 0 14 V -190" stroke="#d8d2e4" strokeWidth={7} strokeLinecap="round" />
            <path d="M -124 -150 C -110 -250 110 -250 124 -150 Q 92 -172 62 -150 Q 30 -172 0 -150 Q -30 -172 -62 -150 Q -92 -172 -124 -150 Z" fill="#e2574c" />
            <path d="M -62 -150 Q -50 -220 0 -226 Q 50 -220 62 -150 Q 30 -172 0 -150 Q -30 -172 -62 -150 Z" fill="#ff8a78" />
          </g>
          <Boneco
            x={dx}
            y={-46}
            esc={1.12}
            pes={[{ x: 12, y: 0 }, { x: -14, y: 0 }]}
            inclina={interpolate(f, [0, 230, 300, 480], [9, 9, -2, -3], calma) - rot * 0.5}
            mao={{ x: 14, y: 13 }}
            maoFundo={mix(estende, mix(larga, { x: 42, y: -66 }, { x: 22, y: 12 }), maoPouso)}
            calca={["#3b3550", "#565074"]}
            sapato={["#e0b23a", "#ffd45c"]}
            roupa={{ cor: c("#a88a34", "#ffd045"), luz: c("#c2a75a", "#ffe896"), manga: c("#8f752c", "#e6ae22"), mangaFundo: c("#776124", "#c58f16") }}
            cabeca={{ f, humor: interpolate(f, [0, 226, 320, 420], [0.02, 0.08, 0.6, 1], trava), noite: 0.3 * (1 - l), giro: interpolate(f, [0, 60, 90, 226, 280, 350, 396, 440, 480], [10, 10, -14, 6, -26, -20, -4, -4, -18], calma), olharY: f > 240 && f < 380 ? -2 : 0, fechado: f > 545 }}
          />
          {/* pomba com o ramo */}
          <g transform={`translate(${px} ${py + (pousada ? 0 : Math.sin(f / 5) * 8)}) scale(${pousada ? 1 : 1})`} opacity={interpolate(f, [286, 296], [0, 1], trava)}>
            <path d="M 20 -6 L 62 -18 L 58 2 L 22 10 Z" fill="#e8e2f0" />
            <path d="M -30 -14 C -26 -34 0 -32 6 -16 C 20 -14 34 -4 30 6 C 14 22 -20 18 -28 -2 Z" fill="#ffffff" />
            <path d={`M -4 -8 Q 14 ${-20 - 54 * asa} 44 ${-16 - 62 * asa} Q 40 ${-4 - 10 * asa} 14 6 Z`} fill="#f1ecf8" stroke="#cfc6de" strokeWidth={2.5} />
            <path d="M -30 -18 L -44 -12 L -29 -9 Z" fill="#f0953c" />
            <circle cx={-19} cy={-19} r={3.4} fill="#22203a" />
            <path d="M -40 -12 Q -58 0 -66 16" stroke="#4f8a4a" strokeWidth={4} fill="none" strokeLinecap="round" />
            {[[-50, -4, 40], [-58, 6, -30], [-64, 14, 60]].map(([x, y, a]) => <ellipse key={a} transform={`translate(${x} ${y}) rotate(${a})`} rx={12} ry={5.5} fill="#6fbf62" />)}
          </g>
          {/* casco */}
          <path d="M -400 -120 Q -350 100 -240 104 H 250 Q 350 100 410 -140 Q 320 -50 10 -50 T -400 -120 Z" fill={c("#5d4335", "#c4693c")} />
          <path d="M -400 -120 Q -300 -50 10 -50 T 410 -140 L 402 -104 Q 310 -16 10 -16 T -390 -84 Z" fill={c("#7c6252", "#f0a968")} />
          <path d="M -356 -20 Q -200 24 10 24 T 374 -30 M -322 44 Q -180 66 10 66 T 336 40" stroke={c("#4a342a", "#9c4c2b")} strokeWidth={6} strokeLinecap="round" fill="none" />
        </g>
        <path d={camada(1590 + 640 * seca, 1)} fill={c("#312d49", "#4fa9c8")} />
        <path d={camada(1700 + 640 * seca, 2)} fill={c("#282440", "#3a90b4")} />
        <path d={camada(1820 + 640 * seca, 3)} fill={c("#201d35", "#2f7ea3")} />
      </g>
    </svg>
  );
};

export const PalavraArca: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#221f33" }}>
    <Audio src={staticFile("palavra-arca.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}>
      <Texto linhas={["Essa chuva", "não passa?"]} dura={94} tamanho={146} claro modo="peso" />
    </Sequence>
    <Sequence from={96} durationInFrames={240}>
      <Versiculo dura={240} tamanho={122} tamanhoResto={78} grande={["“...o meu arco", "que coloquei", "nas nuvens."]} resto={["Será o sinal da minha", "aliança com a terra.”"]} fonte="Gênesis 9:13" quandoFonte={134} />
    </Sequence>
    <Sequence from={344} durationInFrames={108}>
      <Texto linhas={["Toda chuva", "tem fim."]} dura={108} tamanho={144} passo={7} claro />
    </Sequence>
    <Sequence from={462}>
      <Texto linhas={["Deus cumpre", "o que promete."]} dura={138} tamanho={122} passo={7} claro fica />
    </Sequence>
  </AbsoluteFill>
);
