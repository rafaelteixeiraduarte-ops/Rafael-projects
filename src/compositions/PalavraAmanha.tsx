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

// Story bíblico (Mateus 6:34): uma pessoa sobe o morro carregando o "amanhã"
// nas costas, larga o peso no topo e segue leve enquanto o dia nasce.

const FONTE = "Young Serif";
if (typeof document !== "undefined") {
  const espera = delayRender("fonte");
  new FontFace(FONTE, `url(${staticFile("fonts/young-serif.woff2")})`)
    .load()
    .then((f) => {
      (document.fonts as unknown as Set<FontFace>).add(f);
      continueRender(espera);
    });
}

const trava = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const LARGA = 238; // quadro em que o saco cai
const LUZ = [0, 100, 222, 264, 480];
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

const Perna: React.FC<{ x: number; y: number; tom: string }> = ({ x, y, tom }) => {
  const hy = -106;
  const seg = 55.7;
  const dist = Math.min(Math.hypot(x, y - hy), seg * 2 - 0.5);
  const h = Math.sqrt(seg * seg - (dist / 2) ** 2);
  const kx = x / 2 + (h * (y - hy)) / dist;
  const ky = (hy + y) / 2 - (h * x) / dist;
  return (
    <path
      d={`M 0 ${hy} L ${kx} ${ky} L ${x} ${y} l 15 2`}
      fill="none"
      stroke={tom}
      strokeWidth={21}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
};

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
  const ida = interpolate(f, [0, LARGA - 18], [250, 560], trava);
  const volta = interpolate(f, [305, 480], [0, 330], {
    ...trava,
    easing: Easing.bezier(0.3, 0, 0.8, 1),
  });
  const x = ida + volta;
  const amp = interpolate(f, [LARGA - 30, LARGA - 14, 298, 312], [PASSO, 13, 13, PASSO], trava);
  const fase = (x - 250) / (4 * PASSO);
  const a = pe(fase, amp);
  const b = pe(fase + 0.5, amp);
  const chao = morro(x);
  a.y += morro(x + a.x) - chao;
  b.y += morro(x + b.x) - chao;

  // Parada e sem peso, a pessoa estica as pernas.
  const ergue = interpolate(f, [LARGA - 2, LARGA + 24, 298, 312], [0, 5, 5, 0], trava);
  a.y += ergue;
  b.y += ergue;

  // Costas curvadas com o peso, retas depois de largar.
  const curva = interpolate(f, [LARGA - 4, LARGA + 34], [33, 2], {
    ...trava,
    easing: Easing.bezier(0.3, 1.3, 0.5, 1),
  });
  const balanco = Math.sin(fase * 4 * Math.PI) * 3 * (amp / PASSO);
  const tom = cor(f, ["#070b1a", "#0b1024", "#1c1a35", "#1d2b45", "#1d2b45"]);
  const solto = f >= LARGA;
  const t = f - LARGA;

  // Queda até o chão e depois rola ladeira abaixo, para a esquerda.
  const ini = { x: 560 - 122, y: morro(560) - 232 };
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
      <g transform={`translate(${x} ${chao - 6 + balanco - ergue})`}>
        <Perna {...b} tom={tom} />
        <Perna {...a} tom={tom} />
        {!solto ? (
          <g transform="translate(-122 -232)">
            <g transform={`rotate(${balanco * 0.8})`}>
              <Saco />
            </g>
          </g>
        ) : null}
        <g transform={`translate(0 -106) rotate(${curva})`}>
          <path d="M 0 0 L 0 -72" stroke={tom} strokeWidth={42} strokeLinecap="round" />
          <circle cx={5} cy={-126 - (33 - curva) * 0.1} r={27} fill={tom} />
          <path
            d={`M 0 -76 Q ${mx * 0.5 + 10 * mao} ${-76 + my * 0.5} ${mx} ${-76 + my}`}
            stroke={tom}
            strokeWidth={16}
            fill="none"
            strokeLinecap="round"
          />
        </g>
      </g>
    </>
  );
};

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const sol = interpolate(f, [90, 420], [1480, 1010], {
    ...trava,
    easing: Easing.bezier(0.3, 0, 0.3, 1),
  });
  const estrelas = interpolate(f, [60, 170], [1, 0], trava);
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
      <circle cx={800} cy={sol} r={430} fill="url(#brilho)" opacity={interpolate(f, [90, 230], [0, 0.85], trava)} />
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
      <Pessoa f={f} />
    </svg>
  );
};

// Linhas que entram palavra por palavra.
const Texto: React.FC<{
  linhas: string[];
  dura: number;
  tamanho: number;
  claro?: boolean;
  passo?: number;
  apoio?: { texto: string; em: number }[];
  fica?: boolean;
}> = ({ linhas, dura, tamanho, claro, passo = 4, apoio = [], fica }) => {
  const f = useCurrentFrame();
  const sai = fica ? 1 : interpolate(f, [dura - 9, dura - 1], [1, 0], trava);
  const entra = (em: number): React.CSSProperties => ({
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
        left: 84,
        right: 84,
        top: 290,
        fontFamily: FONTE,
        color: claro ? "#fff6e6" : "#14294a",
        opacity: sai,
      }}
    >
      <div style={{ fontSize: tamanho, lineHeight: 1.12 }}>
        {linhas.map((l) => (
          <div key={l} style={{ whiteSpace: "nowrap" }}>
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

export const PalavraAmanha: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#0c1430" }}>
    <Audio src={staticFile("palavra-amanha.wav")} />
    <Cenario />
    <Sequence durationInFrames={106}>
      <Texto linhas={["Cansado", "de um dia que", "nem chegou?"]} dura={106} tamanho={132} claro passo={3} />
    </Sequence>
    <Sequence from={108} durationInFrames={122}>
      <Texto
        linhas={["“Não se", "preocupem com", "o amanhã.”"]}
        dura={122}
        tamanho={112}
        claro
        apoio={[{ texto: "Jesus, em Mateus 6:34", em: 38 }]}
      />
    </Sequence>
    <Sequence from={258} durationInFrames={122}>
      <Texto
        linhas={["Hoje, cuide só", "do que é de hoje."]}
        dura={122}
        tamanho={108}
        passo={3}
        apoio={[
          { texto: "Uma conta.", em: 34 },
          { texto: "Uma conversa.", em: 50 },
          { texto: "Um passo.", em: 66 },
        ]}
      />
    </Sequence>
    <Sequence from={382}>
      <Texto linhas={["O amanhã,", "deixe com", "Deus."]} dura={98} tamanho={150} fica />
    </Sequence>
  </AbsoluteFill>
);
