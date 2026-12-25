import { AbsoluteFill, Audio, Easing, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { FONTE, Texto, Versiculo, trava } from "./PalavraAmanha";
import { Cabeca, Perna, Tronco, mistura } from "./PersonagemPalavra";

// Story bíblico (Provérbios 15:1): de cabeça quente (literalmente), ele escreve
// uma mensagem dura. Respira, apaga, reescreve, e o fogo se apaga.

const CHAO = 1560;
const APAGA = 330;
const ESCREVE = 398;
const ENVIA = 470;
const calma = { ...trava, easing: Easing.inOut(Easing.cubic) };
const salto = { ...trava, easing: Easing.bezier(0.2, 1.35, 0.4, 1) };
const DURA = ["Você SEMPRE", "faz isso!!!"];
const MANSA = ["Oi. Tudo bem?", "Vamos conversar?"];

const corta = (ls: string[], n: number) => {
  let resta = Math.floor(n);
  return ls.map((l) => {
    const parte = l.slice(0, Math.max(0, resta));
    resta -= l.length;
    return parte;
  });
};

const Fogo: React.FC<{ f: number; v: number }> = ({ f, v }) => {
  const lingua = (x: number, h: number, w: number, k: number) => {
    const o = Math.sin(f / 3.1 + k) * 9;
    const a = h * (0.88 + 0.14 * Math.sin(f / 2.3 + k * 2));
    return `M ${x - w} 0 C ${x - w - 6} ${-a * 0.45} ${x - 6 + o * 0.3} ${-a * 0.55} ${x + o} ${-a} C ${x + 10 + o * 0.4} ${-a * 0.62} ${x + w + 8} ${-a * 0.4} ${x + w} 0 Z`;
  };
  return (
    <g transform={`scale(${0.5 + 0.5 * v} ${v})`} opacity={Math.min(1, v * 2)}>
      <path d={[lingua(-26, 74, 20, 0), lingua(0, 112, 26, 1.7), lingua(27, 80, 20, 3.1)].join(" ")} fill="#f0562f" />
      <path d={[lingua(-17, 50, 13, 0.6), lingua(4, 78, 17, 2.2), lingua(22, 52, 12, 3.9)].join(" ")} fill="#fb9a34" />
      <path d={[lingua(-6, 36, 9, 1.1), lingua(9, 46, 10, 2.9)].join(" ")} fill="#ffe07a" />
    </g>
  );
};

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const paz = interpolate(f, [APAGA - 10, ESCREVE + 10], [0, 1], calma);
  const c = (a: string, b: string) => mistura(paz, a, b);
  const fogo = interpolate(f, [0, 60, 130, 290, APAGA + 4, ESCREVE], [0.85, 1.1, 0.95, 0.6, 0.45, 0], trava);
  const raiva = interpolate(f, [0, 140, 300, ESCREVE], [1, 0.9, 0.55, 0], trava);
  const humor = interpolate(f, [0, 200, APAGA, ESCREVE, ENVIA, 524, 540], [0, 0.05, 0.2, 0.45, 0.6, 0.65, 1], trava);
  const suspiro = interpolate(f, [ESCREVE - 40, ESCREVE - 22, ESCREVE - 4], [0, 1, 0], calma);
  const treme = raiva > 0.8 ? Math.sin(f * 1.9) * 1.6 : 0;

  const digitado =
    f < APAGA ? interpolate(f, [0, 54], [6, 22], trava) : interpolate(f, [APAGA, APAGA + 48], [22, 0], trava);
  const novo = interpolate(f, [ESCREVE, ESCREVE + 56], [0, 29], trava);
  const mansa = f >= ESCREVE - 8;
  const linhas = mansa ? corta(MANSA, novo) : corta(DURA, digitado);
  const envio = interpolate(f, [ENVIA, ENVIA + 16], [0, 1], calma);
  const resposta = interpolate(f, [518, 536], [0, 1], salto);
  const cursor = f % 24 < 13 && envio === 0;
  const linhaCursor = linhas[1].length > 0 ? 1 : 0;
  const toque = f < 66 || (f >= APAGA && f < APAGA + 48) || (f >= ESCREVE && f < ESCREVE + 56) ? Math.abs(Math.sin(f / 1.7)) * 4 : 0;
  const zoom = interpolate(f, [0, 94, 140, 600], [1.02, 1.05, 1, 1], calma);

  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <radialGradient id="brasa">
          <stop offset="0" stopColor="#ff9a4a" stopOpacity={0.6} />
          <stop offset="1" stopColor="#ff7a3a" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="fundoC" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c("#5a1717", "#2b4a80")} />
          <stop offset="0.8" stopColor={c("#a8341f", "#5d86bd")} />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#fundoC)" />
      <g transform={`translate(300 ${CHAO}) scale(${zoom}) translate(-300 ${-CHAO})`}>
        <circle cx={270} cy={1130} r={460} fill="url(#brasa)" opacity={Math.min(1, fogo)} />
        <rect x={-200} y={CHAO} width={1500} height={700} fill={c("#3b1013", "#22385f")} />
        <ellipse cx={270} cy={CHAO + 8} rx={150} ry={20} fill={c("#2a0a0d", "#192b4b")} />
        {/* planta que também murcha com o calor */}
        <g transform={`translate(905 ${CHAO + 4})`}>
          {[-1, 1, -0.45, 0.5, 0].map((k, i) => (
            <path
              key={i}
              d={`M 0 -92 Q ${k * 34} ${-190 - (1 - Math.abs(k)) * 30} ${k * 108} ${-150 - (1 - Math.abs(k)) * 110 + (1 - paz) * (40 + 46 * (1 - Math.abs(k)))} Q ${k * 66 + 14} -150 0 -92 Z`}
              fill={i % 2 ? c("#7a4a2c", "#4fa077") : c("#6b3d27", "#6fbd8b")}
            />
          ))}
          <path d="M -56 -96 H 56 L 42 0 H -42 Z" fill={c("#7e2a1c", "#e8a24c")} />
          <path d="M -62 -108 H 62 V -84 H -62 Z" fill={c("#94341f", "#f3bb6b")} />
        </g>

        {/* balão da mensagem */}
        <g transform={`translate(0 ${-20 * envio})`}>
          <g transform={`translate(${Math.sin(f * 1.3) * raiva * (f < 100 ? 2.5 : 1)} 0)`}>
            <path
              d="M 500 1086 H 990 Q 1024 1086 1024 1120 V 1262 Q 1024 1296 990 1296 H 540 L 474 1336 L 500 1274 V 1120 Q 500 1086 534 1086 Z"
              fill={mistura(envio, c("#fff1e6", "#ffffff"), "#d9f5d2")}
            />
            {linhas.map((l, i) => (
              <text key={i} x={540} y={1172 + i * 76} fontFamily={FONTE} fontSize={50} fill={mansa ? "#1c3357" : "#a3201a"}>
                {l}
              </text>
            ))}
            {cursor ? (
              <text x={540} y={1172 + linhaCursor * 76} fontFamily={FONTE} fontSize={50} fill="transparent">
                {linhas[linhaCursor]}
                <tspan fill={mansa ? "#1c3357" : "#a3201a"}>|</tspan>
              </text>
            ) : null}
            <path
              d="M 942 1272 l 11 11 l 21 -24 M 962 1282 l 1 1 l 21 -24"
              stroke="#3f9a63"
              strokeWidth={6}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              opacity={envio}
            />
          </g>
        </g>
        {/* resposta com coração */}
        <g transform={`translate(668 1392) scale(${resposta})`}>
          <path d="M -86 -56 H 86 Q 112 -56 112 -30 V 34 Q 112 60 86 60 H 60 L 84 96 L 14 60 H -86 Q -112 60 -112 34 V -30 Q -112 -56 -86 -56 Z" fill="#ffffff" />
          <path
            transform={`scale(${1 + 0.06 * Math.sin(f / 5)})`}
            d="M 0 36 C -46 6 -42 -32 -18 -34 C -8 -34 -2 -28 0 -20 C 2 -28 8 -34 18 -34 C 42 -32 46 6 0 36 Z"
            fill="#e4555c"
          />
        </g>

        {/* ele, com o celular */}
        <g transform={`translate(${268 + treme} ${CHAO - 8}) scale(1.6)`}>
          <Perna x={-15} y={0} hy={-109} cor="#2c3354" sapato="#3a2320" />
          <Perna x={11} y={0} hy={-109} cor="#3d4773" sapato="#573228" />
          <g transform={`translate(0 -109) rotate(${5 * raiva + 1 + Math.sin(f / 21) * 0.6 - 3 * suspiro}) scale(1 ${1 + 0.035 * suspiro})`}>
            <path d="M 4 -60 Q 22 -22 56 -34" stroke={c("#8a8f9a", "#c9cfd8")} strokeWidth={16} strokeLinecap="round" fill="none" />
            <g transform="translate(-2 -116)">
              <g transform="translate(0 -26)">
                <Fogo f={f} v={fogo} />
              </g>
              <Cabeca f={f} humor={humor} noite={0} raiva={raiva} giro={interpolate(f, [0, APAGA, ESCREVE - 22, ESCREVE, 510, 530], [10, 8, -6, 8, 8, -2], trava)} olharY={f < 510 ? 1.5 : 0} fechado={(f > ESCREVE - 34 && f < ESCREVE - 6) || f > 556} />
              {/* fumacinha quando o fogo apaga */}
              {[0, 1, 2].map((i) => {
                const t = interpolate(f, [ESCREVE - 14 + i * 9, ESCREVE + 34 + i * 9], [0, 1], trava);
                return t > 0 && t < 1 ? (
                  <circle key={i} cx={-6 + i * 9 + Math.sin(t * 7 + i) * 9} cy={-46 - 78 * t} r={8 + 15 * t} fill="#f2f4f8" opacity={0.75 * (1 - t)} />
                ) : null;
              })}
            </g>
            <Tronco cor={c("#c9ccd4", "#e9edf2")} luz={c("#e4e6ea", "#ffffff")} />
            <g transform="translate(62 -46) rotate(14)">
              <rect x={-13} y={-26} width={26} height={50} rx={6} fill="#1d2233" />
              <rect x={-9.5} y={-21} width={19} height={38} rx={2} fill={c("#ffd2b8", "#cfe6ff")} />
            </g>
            <path d={`M -1 -60 Q 12 -14 ${50} ${-26 - toque * 0.4}`} stroke={c("#b6bac5", "#cdd4de")} strokeWidth={17} strokeLinecap="round" fill="none" />
            <circle cx={54} cy={-28 - toque} r={9.5} fill="#f2c6a5" />
          </g>
        </g>
      </g>
    </svg>
  );
};

export const PalavraCalma: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#5a1717" }}>
    <Audio src={staticFile("palavra-calma.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}>
      <Texto linhas={["Vai responder", "de cabeça", "quente?"]} dura={94} tamanho={128} claro modo="peso" />
    </Sequence>
    <Sequence from={96} durationInFrames={236}>
      <Versiculo
        dura={236}
        tamanho={114}
        tamanhoResto={76}
        grande={["“A resposta", "calma desvia", "a fúria,"]}
        resto={["mas a palavra ríspida", "desperta a ira.”"]}
        fonte="Provérbios 15:1"
      />
    </Sequence>
    <Sequence from={336} durationInFrames={124}>
      <Texto linhas={["Apague.", "Respire.", "Reescreva."]} dura={124} tamanho={136} passo={24} claro />
    </Sequence>
    <Sequence from={466}>
      <Texto linhas={["Resposta", "calma apaga", "o fogo."]} dura={134} tamanho={132} passo={6} claro fica />
    </Sequence>
  </AbsoluteFill>
);
