import {
  AbsoluteFill,
  Audio,
  Easing,
  Sequence,
  continueRender,
  delayRender,
  interpolate,
  interpolateColors,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { Cabeca, Perna, Tronco, mistura } from "./PersonagemPalavra";

// Story bíblico (Mateus 6:34): uma pessoa sobe o morro carregando o "amanhã"
// nas costas, larga o peso no topo e segue leve enquanto o dia nasce.

export const FONTE = "Young Serif";
if (typeof document !== "undefined") {
  const espera = delayRender("fonte");
  new FontFace(FONTE, `url(${staticFile("fonts/young-serif.woff2")})`)
    .load()
    .then((f) => {
      (document.fonts as unknown as Set<FontFace>).add(f);
      continueRender(espera);
    });
}

export const trava = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const LARGA = 358; // quadro em que o saco cai
const LUZ = [0, 90, 342, 384, 600];
const cor = (f: number, c: string[]) => interpolateColors(f, LUZ, c);

const morro = (x: number) => 1390 + ((x - 560) / 560) ** 2 * 150;

const curvaMorro = (() => {
  let d = "M -20 1940";
  for (let x = -20; x <= 1100; x += 20) d += ` L ${x} ${morro(x)}`;
  return `${d} L 1100 1940 Z`;
})();

const PASSO = 34;
const pe = (fase: number, amp: number) => {
  const p = ((fase % 1) + 1) % 1;
  return p < 0.5
    ? { x: amp * (1 - 4 * p), y: 0 }
    : { x: amp * (4 * p - 3), y: -20 * (amp / PASSO) * Math.sin((p - 0.5) * 2 * Math.PI) };
};

const TAM = 1.25; // tamanho da pessoa

const Saco: React.FC = () => (
  <g>
    <path d="M -22 -92 Q -46 -132 -14 -124 Q 2 -140 18 -124 Q 48 -132 22 -92 Z" fill="#a8472f" />
    <path
      d="M -22 -94 C -92 -78 -124 -20 -112 40 C -102 92 -52 104 0 104 C 54 104 104 90 112 38 C 122 -22 90 -78 22 -94 Z"
      fill="#cf6240"
    />
    <path d="M -28 -92 Q 0 -82 28 -92" stroke="#f3d3a0" strokeWidth={9} fill="none" strokeLinecap="round" />
    <text x={0} y={28} textAnchor="middle" fontFamily={FONTE} fontSize={50} fill="#fff4e2">
      amanhã
    </text>
  </g>
);

const Pessoa: React.FC<{ f: number }> = ({ f }) => {
  const ida = interpolate(f, [0, 215], [290, 560], trava);
  const volta = interpolate(f, [LARGA + 67, 600], [0, 330], {
    ...trava,
    easing: Easing.bezier(0.3, 0, 0.8, 1),
  });
  const x = ida + volta;
  const amp = interpolate(f, [204, 220, LARGA + 60, LARGA + 74], [PASSO, 13, 13, PASSO], trava);
  const fase = (x - 290) / (4 * PASSO * TAM);
  const a = pe(fase, amp);
  const b = pe(fase + 0.5, amp);
  const chao = morro(x);
  a.y += (morro(x + a.x * TAM) - chao) / TAM;
  b.y += (morro(x + b.x * TAM) - chao) / TAM;

  // Parada e sem peso, a pessoa estica as pernas.
  const ergue = interpolate(f, [LARGA - 2, LARGA + 24, LARGA + 60, LARGA + 74], [0, 5, 5, 0], trava);
  a.y += ergue;
  b.y += ergue;

  // Costas curvadas com o peso, retas depois de largar.
  const curva = interpolate(f, [LARGA - 4, LARGA + 34], [33, 2], {
    ...trava,
    easing: Easing.bezier(0.3, 1.3, 0.5, 1),
  });
  const balanco = Math.sin(fase * 4 * Math.PI) * 3 * (amp / PASSO);
  const noite = interpolate(f, LUZ, [1, 0.85, 0.5, 0.05, 0], trava);
  const c = (v: string) => mistura(noite * 0.42, v, "#1a2144");
  // Cansaço -> escuta, com o rosto voltado para o céu -> alívio.
  const humor = interpolate(f, [0, 110, 200, 330, LARGA, LARGA + 26], [0, 0, 0.3, 0.45, 0.45, 1], trava);
  const cabeca = interpolate(
    f,
    [0, 96, 150, LARGA - 6, LARGA + 26, LARGA + 70],
    [-20, -20, -44, -44, -18, -4],
    { ...trava, easing: Easing.inOut(Easing.cubic) },
  );
  const solto = f >= LARGA;
  const t = f - LARGA;

  // Queda até o chão e depois rola ladeira abaixo, para a esquerda.
  const ini = { x: 560 - 150, y: morro(560) - 258 };
  const queda = Math.min(t / 11, 1);
  const rola = Math.max(0, t - 9);
  const sx = ini.x - t * 1.2 - rola * rola * 0.22;
  const solo = morro(sx) - 100;
  const sy = queda < 1 ? ini.y + (solo - ini.y) * queda * queda : solo;
  const giro = -((ini.x - sx) / 105) * (180 / Math.PI);

  const braco = Math.sin(fase * 2 * Math.PI) * 26 * (amp / PASSO);
  // Mãos para trás segurando o saco -> braços soltos.
  const mao = interpolate(f, [LARGA - 4, LARGA + 14], [0, 1], trava);
  const mx = -52 * (1 - mao) + braco * mao;
  const my = 4 * (1 - mao) + 82 * mao;

  return (
    <>
      {solto && sx > -200 ? (
        <g transform={`translate(${sx} ${sy}) rotate(${giro})`}>
          <Saco />
        </g>
      ) : null}
      <g transform={`translate(${x} ${chao - 6 + balanco - ergue * TAM})`}>
        {!solto ? (
          <g transform={`translate(-150 -258) rotate(${balanco * 0.8})`}>
            <Saco />
          </g>
        ) : null}
        <g transform={`scale(${TAM})`}>
          <Perna {...b} hy={-106} cor={c("#2c4668")} sapato={c("#5a3527")} />
          <Perna {...a} hy={-106} cor={c("#3b5c85")} sapato={c("#7a4a35")} />
          <g transform={`translate(0 -106) rotate(${curva})`}>
            <path
              d={`M 4 -62 Q ${mx * 0.5 + 6} ${-62 + my * 0.5} ${mx * 0.9 - braco * 1.6 * mao + 6} ${-64 + my}`}
              stroke={c("#b57c20")}
              strokeWidth={16}
              fill="none"
              strokeLinecap="round"
            />
            <g transform="translate(-2 -116)">
              <Cabeca f={f} humor={humor} noite={noite} giro={cabeca} olharY={f > 120 && f < LARGA ? -1.5 : 0} suor={f < 200} />
            </g>
            <Tronco cor={c("#dc9a2c")} luz={c("#f3bd55")} />
            <path
              d={`M 0 -62 Q ${mx * 0.5 - 8 * mao} ${-62 + my * 0.5} ${mx} ${-62 + my}`}
              stroke={c("#c78825")}
              strokeWidth={17}
              fill="none"
              strokeLinecap="round"
            />
            <circle cx={mx} cy={-60 + my} r={9} fill={c("#f2c6a5")} />
          </g>
        </g>
      </g>
    </>
  );
};

// Lírios do campo (Mateus 6:28): fechados e caídos à noite, abrem com a luz.
const LIRIOS = [
  [96, 1640, 1], [214, 1770, 1.25], [330, 1590, 0.85], [452, 1722, 1.1], [590, 1610, 0.8],
  [668, 1800, 1.3], [790, 1660, 1], [902, 1770, 1.2], [1000, 1640, 0.95],
] as const;

const Lirio: React.FC<{ x: number; y: number; tam: number; i: number; f: number }> = ({ x, y, tam, i, f }) => {
  const em = LARGA + 16 + Math.abs(x - 440) * 0.05;
  const o = interpolate(f, [em, em + 42], [0, 1], { ...trava, easing: Easing.out(Easing.cubic) });
  const vento = Math.sin(f / 22 + i * 1.3) * 3;
  const alt = 74 + 56 * o;
  const topo = (1 - o) * 30 + vento * 1.6;
  const haste = cor(f, ["#1c2650", "#292a56", "#5a4364", "#8cc48c", "#93cc92"]);
  const petala = cor(f, ["#2b3565", "#3c3a6b", "#8d6478", "#fff8ea", "#fffaf0"]);
  const sombra = cor(f, ["#232c57", "#33325f", "#7b566c", "#f1dfc4", "#f3e3ca"]);
  return (
    <g transform={`translate(${x} ${y}) scale(${tam})`}>
      <path d={`M 0 0 Q -4 ${-alt * 0.6} ${topo} ${-alt}`} stroke={haste} strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M 0 0 Q -34 -22 -40 -66 Q -8 -44 0 0 Z" fill={haste} />
      <path d="M 0 0 Q 30 -16 40 -50 Q 8 -38 0 0 Z" fill={haste} />
      <g transform={`translate(${topo} ${-alt}) rotate(${(1 - o) * 62 + vento})`}>
        {[-64, 64, -34, 34, 0].map((g, k) => (
          <path
            key={g}
            transform={`rotate(${g * (0.1 + 0.9 * o)})`}
            d="M 0 4 C -17 -14 -15 -40 0 -58 C 15 -40 17 -14 0 4 Z"
            fill={k < 2 ? sombra : k < 4 ? petala : sombra}
          />
        ))}
        <circle cy={-8} r={7 * o} fill="#f0b03f" />
      </g>
    </g>
  );
};

// Aves do céu (Mateus 6:26).
const Aves: React.FC<{ f: number }> = ({ f }) => (
  <g stroke="#2b4a6d" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round">
    {[[0, 0, 1], [-96, 46, 0.8], [-150, -34, 0.7]].map(([dx, dy, t], i) => {
      const x = (f - LARGA - 30) * 7.4 + dx - 40;
      const y = 1010 + dy - (f - LARGA - 30) * 0.75 + Math.sin(f / 13 + i) * 8;
      const asa = Math.sin(f / 3.4 + i * 1.7) * 17;
      return (
        <path
          key={i}
          transform={`translate(${x} ${y}) scale(${t})`}
          d={`M -38 ${-asa} Q -16 ${-asa * 0.9 - 12} 0 0 Q 16 ${-asa * 0.9 - 12} 38 ${-asa}`}
        />
      );
    })}
  </g>
);

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const sol = interpolate(f, [250, 540], [1480, 1010], {
    ...trava,
    easing: Easing.bezier(0.3, 0, 0.3, 1),
  });
  // Câmera perto no cansaço, sobe para o céu no versículo e volta quando o peso cai.
  const suave = { ...trava, easing: Easing.inOut(Easing.cubic) };
  const zoom = interpolate(f, [0, 84, 132, LARGA - 10, LARGA + 50], [1.2, 1.22, 1, 1, 1.04], suave);
  const ceu = interpolate(f, [84, 132, LARGA - 22, LARGA + 12], [0, 280, 280, 0], suave);
  const foco = interpolate(f, [0, 215], [40, 560], trava);
  const estrelas = interpolate(f, [60, 300], [1, 0], trava);
  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={cor(f, ["#0c1430", "#141d42", "#2d3a73", "#8cc4e0", "#79bbdf"])} />
          <stop offset="0.42" stopColor={cor(f, ["#1b2450", "#2c2f63", "#7d4a7c", "#c3e0e4", "#bfe2ea"])} />
          <stop offset="0.72" stopColor={cor(f, ["#2c3364", "#6b4674", "#ee8a62", "#ffdf9f", "#ffeab8"])} />
        </linearGradient>
        <radialGradient id="brilho">
          <stop offset="0" stopColor="#ffe9a8" stopOpacity={0.9} />
          <stop offset="1" stopColor="#ffd48a" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ceu)" />
      <g transform={`translate(${foco} ${1920 + ceu}) scale(${zoom}) translate(${-foco} -1920)`}>
      {Array.from({ length: 46 }, (_, i) => (
        <circle
          key={i}
          cx={(i * 397 + 61) % 1080}
          cy={(i * 263 + 40) % 1080}
          r={1.6 + (i % 4) * 0.8}
          fill="#fff"
          opacity={estrelas * (0.45 + 0.3 * Math.sin(f / 14 + i * 2))}
        />
      ))}
      <circle cx={800} cy={sol} r={430} fill="url(#brilho)" opacity={interpolate(f, [250, 350], [0, 0.85], trava)} />
      <circle cx={800} cy={sol} r={104} fill="#fff1bd" />
      <path
        d="M -20 1290 C 130 1190 260 1170 400 1260 C 540 1340 640 1210 800 1220 C 930 1230 1010 1290 1100 1250 L 1100 1940 L -20 1940 Z"
        fill={cor(f, ["#1f2750", "#40365f", "#a55a68", "#a9c79a", "#9cc79b"])}
      />
      <path
        d="M -20 1400 C 180 1300 330 1370 520 1360 C 720 1350 860 1270 1100 1360 L 1100 1940 L -20 1940 Z"
        fill={cor(f, ["#171e40", "#2b2950", "#6d4260", "#6da780", "#5fa27c"])}
      />
      <path d={curvaMorro} fill={cor(f, ["#0f1530", "#191b3b", "#3f2d4d", "#35765f", "#2f7560"])} />
      {LIRIOS.map(([x, y, tam], i) => (
        <Lirio key={x} x={x} y={y} tam={tam} i={i} f={f} />
      ))}
      <Aves f={f} />
      <Pessoa f={f} />
      </g>
    </svg>
  );
};

// Linhas que entram palavra por palavra.
export const Texto: React.FC<{
  linhas: string[];
  dura: number;
  tamanho: number;
  claro?: boolean;
  passo?: number;
  apoio?: { texto: string; em: number }[];
  fica?: boolean;
  modo?: "peso" | "sobe";
  destaque?: number;
}> = ({ linhas, dura, tamanho, claro, passo = 4, apoio = [], fica, modo = "sobe", destaque }) => {
  const f = useCurrentFrame();
  const sai = fica ? 1 : interpolate(f, [dura - 9, dura - 1], [1, 0], trava);
  // "peso": já está na tela e afunda devagar.
  const afunda = modo === "peso" ? interpolate(f, [0, dura], [0, 26], trava) : 0;
  const entra = (em: number): React.CSSProperties =>
    modo === "peso" ? { display: "inline-block" } : ({
    display: "inline-block",
    opacity: interpolate(f, [em, em + 9], [0, 1], trava),
    transform: `translateY(${interpolate(f, [em, em + 14], [34, 0], {
      ...trava,
      easing: Easing.out(Easing.cubic),
    })}px)`,
  });
  let n = 0;
  return (
    <div
      style={{
        position: "absolute",
        left: 96,
        right: 84,
        top: 290 + afunda,
        fontFamily: FONTE,
        color: claro ? "#fff6e6" : "#14294a",
        opacity: sai,
      }}
    >
      <div style={{ fontSize: tamanho, lineHeight: 1.12 }}>
        {linhas.map((l, k) => (
          <div
            key={l}
            style={{
              whiteSpace: "nowrap",
              fontSize: destaque && k === linhas.length - 1 ? destaque : undefined,
              lineHeight: destaque && k === linhas.length - 1 ? 1 : undefined,
            }}
          >
            {l.split(" ").map((p, i) => (
              <span key={i} style={{ ...entra(n++ * passo), marginRight: "0.24em" }}>
                {p}
              </span>
            ))}
          </div>
        ))}
      </div>
      <div style={{ marginTop: 40, fontSize: 60, lineHeight: 1.35 }}>
        {apoio.map((a) => (
          <div key={a.texto}>
            <span style={entra(a.em)}>{a.texto}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// O versículo inteiro, palavra por palavra, sozinho no céu.
export const Versiculo: React.FC<{
  dura: number;
  grande: string[];
  resto: string[];
  fonte: string;
  tamanho?: number;
  tamanhoResto?: number;
  quandoFonte?: number;
  passo?: number;
  quandoResto?: number;
}> = ({ dura, grande, resto, fonte, tamanho = 116, tamanhoResto = 80, quandoFonte = 142, passo = 8, quandoResto = 80 }) => {
  const f = useCurrentFrame();
  const foco = (em: number): React.CSSProperties => ({
    display: "inline-block",
    opacity: interpolate(f, [em, em + 13], [0, 1], trava),
    filter: `blur(${interpolate(f, [em, em + 13], [14, 0], trava)}px)`,
  });
  const linhas = (ls: string[], inicio: number, passo: number) => {
    let n = 0;
    return ls.map((l) => (
      <div key={l} style={{ whiteSpace: "nowrap" }}>
        {l.split(" ").map((p, i) => (
          <span key={i} style={{ ...foco(inicio + n++ * passo), marginRight: "0.24em" }}>
            {p}
          </span>
        ))}
      </div>
    ));
  };
  return (
    <div
      style={{
        position: "absolute",
        left: 96,
        top: 262,
        fontFamily: FONTE,
        color: "#fff6e6",
        opacity: interpolate(f, [dura - 10, dura - 1], [1, 0], trava),
      }}
    >
      <div style={{ fontSize: tamanho, lineHeight: 1.12 }}>
        {linhas(grande, 14, passo)}
      </div>
      <div style={{ marginTop: 34, fontSize: tamanhoResto, lineHeight: 1.22 }}>
        {linhas(resto, quandoResto, 6)}
      </div>
      <div style={{ marginTop: 44, fontSize: 56, fontVariantNumeric: "lining-nums", color: "#ffd59a" }}>
        <span style={foco(quandoFonte)}>{fonte}</span>
      </div>
    </div>
  );
};

export const PalavraAmanha: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#0c1430" }}>
    <Audio src={staticFile("palavra-amanha.wav")} />
    <Cenario />
    <AbsoluteFill
      style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }}
    />
    <Sequence durationInFrames={96}>
      <Texto linhas={["Cansado", "de um dia que", "nem chegou?"]} dura={96} tamanho={128} claro modo="peso" />
    </Sequence>
    <Sequence from={96} durationInFrames={258}>
      <Versiculo
        dura={258}
        grande={["“Não se", "preocupem com", "o amanhã,"]}
        resto={["pois o amanhã trará", "as suas próprias", "preocupações.”"]}
        fonte="Jesus, em Mateus 6:34"
      />
    </Sequence>
    <Sequence from={374} durationInFrames={118}>
      <Texto
        linhas={["Hoje, cuide só", "do que é de hoje."]}
        dura={118}
        tamanho={108}
        passo={3}
        apoio={[
          { texto: "Uma conta.", em: 32 },
          { texto: "Uma conversa.", em: 46 },
          { texto: "Um passo.", em: 60 },
        ]}
      />
    </Sequence>
    <Sequence from={492}>
      <Texto linhas={["O amanhã,", "deixe com", "Deus."]} dura={108} tamanho={146} passo={6} destaque={224} fica />
    </Sequence>
  </AbsoluteFill>
);
