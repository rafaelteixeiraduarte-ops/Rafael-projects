import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Boneco, calma, mix, salto } from "./BonecoPalavra";
import { FONTE, Texto, Versiculo, trava } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Story bíblico (Tiago 1:19): os balões dele cobrem a avó. Quando ele para e
// escuta, o balão dela cresce e mostra os dois, anos atrás, no balanço.

const CHAO = 1610;
const ESC = 1.42;
const MX = 560;
const MY = 1050;
const MR = 212;

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [190, 330, 460], [0, 0.4, 1], trava);
  const c = (a: string, b: string) => mistura(l, a, b);
  const zoom = interpolate(f, [0, 94, 150, 480, 590], [1.1, 1.14, 1, 1, 1.04], calma);
  const fala = f < 190 ? Math.max(0, Math.sin(f / 2.4)) : 0;
  const para = interpolate(f, [190, 222], [0, 1], calma);
  const conta = interpolate(f, [322, 350], [0, 1], salto);
  const maos = interpolate(f, [444, 470], [0, 1], calma);
  const vo = f > 316 && f < 470 ? Math.max(0, Math.sin(f / 4)) : 0;
  const bal = Math.sin(f / 13) * 24;

  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="paredeOu" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c("#2a2322", "#8a2f35")} />
          <stop offset="0.82" stopColor={c("#51453f", "#e8875a")} />
        </linearGradient>
        <radialGradient id="abajurOu">
          <stop offset="0" stopColor="#ffe9b0" stopOpacity={0.6} />
          <stop offset="1" stopColor="#ffe9b0" stopOpacity={0} />
        </radialGradient>
        <clipPath id="memoriaOu"><circle r={MR - 12} /></clipPath>
      </defs>
      <rect width={1080} height={1920} fill="url(#paredeOu)" />
      <g transform={`translate(540 ${CHAO}) scale(${zoom}) translate(-540 ${-CHAO})`}>
        <rect x={-300} y={CHAO - 20} width={1800} height={900} fill={c("#2a2220", "#6d2c34")} />
        <ellipse cx={540} cy={CHAO + 70} rx={500} ry={74} fill={c("#3b302c", "#f3b56b")} />
        <ellipse cx={540} cy={CHAO + 70} rx={420} ry={56} fill={c("#463a35", "#f8cf93")} />
        {/* abajur */}
        <circle cx={1000} cy={1230} r={300} fill="url(#abajurOu)" opacity={0.25 + 0.75 * l} />
        <path d={`M 1000 ${CHAO + 6} V 1280`} stroke={c("#1f1918", "#5a2430")} strokeWidth={12} />
        <path d="M 950 1180 H 1050 L 1084 1290 H 916 Z" fill={c("#7d6c55", "#ffe0a0")} />
        {/* sofá */}
        <g>
          <rect x={90} y={1330} width={860} height={230} rx={54} fill={c("#3d4a4a", "#1f8a86")} />
          <rect x={110} y={1488} width={820} height={90} rx={30} fill={c("#4a5959", "#2fa8a0")} />
          <path d={`M 520 1498 V 1570`} stroke={c("#3d4a4a", "#1f8a86")} strokeWidth={5} />
          <rect x={60} y={1420} width={84} height={174} rx={36} fill={c("#465454", "#279a94")} />
          <rect x={896} y={1420} width={84} height={174} rx={36} fill={c("#465454", "#279a94")} />
          <path d={`M 120 1590 v 34 M 920 1590 v 34`} stroke={c("#1f1918", "#5a2430")} strokeWidth={18} strokeLinecap="round" />
        </g>

        {/* avó */}
        <Boneco
          x={786}
          y={CHAO + 44}
          esc={ESC * 0.95}
          lado={-1}
          hy={-76}
          pes={[{ x: 58, y: 0 }, { x: 44, y: 0 }]}
          inclina={interpolate(f, [0, 90, 222, 330, 460], [2, 11, 8, -1, 2], calma) + vo * 1.5}
          mao={mix(maos, mix(conta, { x: 40, y: -6 }, { x: 46, y: -40 - vo * 16 }), { x: 78, y: -18 })}
          maoFundo={mix(maos, { x: 50, y: -4 }, { x: 82, y: -26 })}
          calca={["#5a4a66", "#75628a"]}
          sapato={["#5a2f3a", "#8a4456"]}
          roupa={{ cor: c("#7a6a78", "#d9a7e8"), luz: c("#94849a", "#f3d6fa"), manga: c("#675868", "#bd84d0"), mangaFundo: c("#564857", "#a06ab5") }}
          cabeca={{ f: f + 40, humor: interpolate(f, [0, 60, 220, 330, 420], [0.35, 0.05, 0.15, 0.8, 1], trava), noite: 0.25 * (1 - l), penteado: "coque", corCabelo: "#e9e6ee", giro: interpolate(f, [0, 90, 222, 330, 460], [-2, 16, 12, -8, 0], calma) - vo * 5, olharY: f > 70 && f < 300 ? 2 : 0, fechado: f > 536 }}
        />
        {/* ele */}
        <Boneco
          x={270}
          y={CHAO + 44}
          esc={ESC}
          hy={-72}
          pes={[{ x: 58, y: 0 }, { x: 44, y: 0 }]}
          inclina={interpolate(f, [0, 190, 222, 330, 460], [6, 6, -2, 8, 9], calma) + fala * 2}
          mao={mix(maos, mix(para, { x: 44, y: -40 - fala * 26 }, { x: 44, y: -4 }), { x: 76, y: -22 })}
          maoFundo={mix(maos, mix(para, { x: 74, y: -50 + fala * 26 }, { x: 54, y: -4 }), { x: 82, y: -26 })}
          calca={["#33405e", "#4a5c84"]}
          sapato={["#3a2420", "#64402f"]}
          roupa={{ cor: c("#5d6b52", "#ffcf4d"), luz: c("#7b8a6e", "#ffe79f"), manga: c("#4c5843", "#e5ab25"), mangaFundo: c("#3f4938", "#c28a12") }}
          cabeca={{ f, humor: interpolate(f, [0, 186, 210, 330, 420], [0.62, 0.62, 0.12, 0.6, 1], trava), noite: 0.25 * (1 - l), giro: interpolate(f, [0, 186, 212, 300, 340, 460], [-8, -8, 12, 2, -6, 0], calma) - fala * 7, olharY: f > 200 && f < 260 ? 1.5 : 0, fechado: f > 536 }}
        />

        {/* falatório dele */}
        {[
          { t: "eu acho...", x: 380, y: 1200, de: -30, w: 270 },
          { t: "mas eu...", x: 620, y: 1130, de: 12, w: 250 },
          { t: "eu já sei!", x: 400, y: 1050, de: 34, w: 270 },
          { t: "e eu também", x: 700, y: 1240, de: 58, w: 320 },
        ].map((b, i) => {
          const s = interpolate(f, [b.de, b.de + 12], [0, 1], salto) * interpolate(f, [192 + i * 9, 216 + i * 9], [1, 0], calma);
          return s > 0 ? (
            <g key={i} transform={`translate(${b.x} ${b.y + 30 * interpolate(f, [94, 140], [0, 1], calma) + Math.sin(f / 10 + i) * 5}) scale(${s}) rotate(${Math.sin(f / 5 + i) * 2})`}>
              <rect x={-b.w / 2} y={-46} width={b.w} height={92} rx={40} fill="#d9d2c6" />
              {i === 0 ? <path d="M -50 40 L -74 84 L -14 44 Z" fill="#d9d2c6" /> : null}
              <text y={16} textAnchor="middle" fontFamily={FONTE} fontSize={48} fill="#2a2322">{b.t}</text>
            </g>
          ) : null;
        })}

        {/* lembrança da avó */}
        {conta > 0 ? (
          <g>
            <circle cx={742} cy={1296} r={15 * conta} fill="#fff6e2" />
            <circle cx={712} cy={1256} r={24 * conta} fill="#fff6e2" />
            <g transform={`translate(${MX} ${MY + Math.sin(f / 22) * 6}) scale(${conta})`}>
              <circle r={MR} fill="#fff6e2" />
              <g clipPath="url(#memoriaOu)">
                <rect x={-MR} y={-MR} width={MR * 2} height={MR * 2} fill="#a9e0f2" />
                <circle cx={-110} cy={-112} r={36} fill="#fff1a8" />
                <path d="M -230 230 V 84 Q -100 40 20 82 T 230 74 V 230 Z" fill="#7cc77c" />
                <path d="M -92 124 L -40 -150 L 14 124 M -40 -150 H 130 M 84 124 L 130 -150 L 184 124" stroke="#b5683f" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" fill="none" />
                <g transform={`rotate(${bal} 36 -150)`}>
                  <path d="M 18 -150 V 62 M 58 -150 V 62" stroke="#6b5a4a" strokeWidth={5} />
                  <Boneco x={34} y={98} esc={0.66} hy={-56} pes={[{ x: 50, y: -18 - bal * 0.4 }, { x: 40, y: -10 - bal * 0.4 }]} inclina={-8} mao={{ x: 34, y: -62 }} maoFundo={{ x: 38, y: -66 }} calca={["#33405e", "#4a5c84"]} sapato={["#8a3a3a", "#c24f4f"]} roupa={{ cor: "#ffcf4d", luz: "#ffe79f", manga: "#e5ab25", mangaFundo: "#c28a12" }} cabeca={{ f, noite: 0, humor: 1, penteado: "curto", corCabelo: "#17151c", giro: -4 }} />
                  <rect x={10} y={56} width={56} height={11} rx={5} fill="#d6574a" />
                </g>
                <Boneco x={-118} y={150} esc={0.86} pes={[{ x: 18, y: 0 }, { x: -14, y: 0 }]} inclina={8 - bal * 0.2} mao={{ x: 62 - bal * 0.5, y: -40 }} maoFundo={{ x: 66 - bal * 0.5, y: -46 }} calca={["#5a4a66", "#75628a"]} sapato={["#5a2f3a", "#8a4456"]} roupa={{ cor: "#d9a7e8", luz: "#f3d6fa", manga: "#bd84d0", mangaFundo: "#a06ab5" }} cabeca={{ f: f + 12, noite: 0, humor: 1, penteado: "coque", corCabelo: "#8d7f86", giro: 0 }} />
              </g>
            </g>
          </g>
        ) : null}
        {/* corações */}
        {[0, 1, 2].map((i) => {
          const t = interpolate(f, [476 + i * 34, 556 + i * 34], [0, 1], trava);
          return t > 0 && t < 1 ? <path key={i} transform={`translate(${530 + Math.sin(t * 5 + i * 2) * 26} ${1440 - 150 * t}) scale(${0.45 + 0.3 * t})`} opacity={interpolate(t, [0, 0.15, 0.7, 1], [0, 1, 1, 0], trava)} d="M 0 36 C -46 6 -42 -32 -18 -34 C -8 -34 -2 -28 0 -20 C 2 -28 8 -34 18 -34 C 42 -32 46 6 0 36 Z" fill="#fff0d2" /> : null;
        })}
      </g>
    </svg>
  );
};

export const PalavraOuvir: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#2a2322" }}>
    <Audio src={staticFile("palavra-ouvir.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}>
      <Texto linhas={["Você escuta", "ou só fala?"]} dura={94} tamanho={136} claro modo="peso" />
    </Sequence>
    <Sequence from={96} durationInFrames={228}>
      <Versiculo dura={228} tamanho={104} grande={["“...Sejam todos", "prontos para", "ouvir, tardios", "para falar...”"]} resto={[]} fonte="Tiago 1:19" quandoFonte={96} />
    </Sequence>
    <Sequence from={334} durationInFrames={120}>
      <Texto linhas={["Ouvir é um", "jeito de amar."]} dura={120} tamanho={126} passo={7} claro />
    </Sequence>
    <Sequence from={464}>
      <Texto linhas={["Hoje, escute", "alguém."]} dura={136} tamanho={134} passo={7} claro fica />
    </Sequence>
  </AbsoluteFill>
);
