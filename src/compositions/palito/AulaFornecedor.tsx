import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  Boneco,
  PARADO,
  Pose,
  TINTA,
  acenar,
  andar,
  apontar,
  binoculo,
  caminho,
  comemorar,
  joinha,
  misturar,
  pensar,
} from "./Boneco";

// Aula com boneco de palito: Programação de Fornecedor no IFS Cloud.
// 1920x1080, 30 fps, 106 s. A narração vem do vídeo original do Rafael.

const FPS = 30;
const S = (seg: number) => Math.round(seg * FPS);
export const DURACAO_AULA = S(106);

const VERMELHO = "#A11F24";
const FUNDO = "#F4EFE6";
const CINZA = "#8a8580";
const FONTE = "Inter, 'Helvetica Neue', Arial, sans-serif";
const CHAO = 880;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// ---------- Legendas (tempos lidos do vídeo original) ----------
const LEGENDAS: [number, number, string][] = [
  [0.5, 3.6, "Programação de fornecedor no IFS Cloud."],
  [3.6, 6.5, "Passo a passo pelo BDR da documentação."],
  [6.5, 10.6, "Hoje o MRP gera uma requisição para cada necessidade."],
  [10.6, 14.5, "Na programação, o fornecedor recebe um documento contínuo."],
  [14.5, 17.8, "Entregas firmes perto e previsão mais longe."],
  [18.1, 21.7, "O MRP gera a programação quando o material é Schedule."],
  [21.7, 24.9, "O aprovador revisa e aprova a programação."],
  [25.4, 28.9, "As linhas firmes viram linhas do pedido de compra."],
  [29.6, 32.6, "O fornecedor recebe por EDI ou relatório."],
  [32.6, 35.9, "O template define os horizontes da programação."],
  [36.4, 40.6, "Perto: entregas firmes, dia a dia, que viram pedido."],
  [40.6, 44.9, "Longe: fabricação, matéria-prima e plano, só como previsão."],
  [46.4, 49.9, "Parte 1 do BDR: os cadastros que valem para todos."],
  [50.4, 54.6, "O material passa a ter Tipo Fornec. Padrão = Schedule."],
  [54.6, 57.9, "Depois: pedido de compra, aprovador e tipos de linha."],
  [58.5, 60.9, "Por fim, o template com os horizontes."],
  [64.4, 67.9, "Parte 2: o acordo de programação com o fornecedor."],
  [68.5, 72.6, "Termos: frequência, dias de buffer e template."],
  [72.6, 75.9, "Tolerância: quanto a programação pode variar."],
  [76.5, 80.6, "Validar e ativar: só com o acordo ativo o MRP gera."],
  [82.5, 85.9, "Em cada material: o pedido de compra e a quantidade máxima."],
  [86.5, 90.9, "No MS do banco: time fences em zero e criar em todo o horizonte."],
  [94.5, 97.6, "Antes da primeira programação, confira o checklist."],
  [98.5, 105.8, "Fonte: documentação IFS Cloud 26R2, BDR 8.4.1.1."],
];

const Legenda: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const atual = LEGENDAS.find(([a, b]) => frame >= S(a) && frame < S(b));
  if (!atual) return null;
  const [a, b, texto] = atual;
  const ini = S(a);
  const fim = S(b);
  const entrada = spring({ frame: frame - ini, fps, config: { damping: 16 } });
  const saida = interpolate(frame, [fim - 6, fim], [1, 0], clamp);
  const palavras = texto.split(" ");
  const janela = (fim - ini) * 0.75;
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 40 }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 12,
          maxWidth: 1700,
          padding: "14px 30px",
          borderRadius: 16,
          background: "rgba(28,24,24,0.88)",
          fontFamily: FONTE,
          fontSize: 44,
          fontWeight: 800,
          opacity: entrada * saida,
          transform: `translateY(${(1 - entrada) * 24}px)`,
        }}
      >
        {palavras.map((p, i) => {
          const aceso = frame >= ini + (janela * i) / palavras.length;
          return (
            <span key={i} style={{ color: aceso ? "#fff" : "rgba(255,255,255,0.35)" }}>
              {p}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ---------- Peças visuais ----------

const Titulo: React.FC<{ rotulo: string; texto: string }> = ({ rotulo, texto }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const e = spring({ frame, fps, config: { damping: 18 } });
  return (
    <div
      style={{
        position: "absolute",
        top: 50,
        left: 80,
        fontFamily: FONTE,
        opacity: e,
        transform: `translateX(${(1 - e) * -40}px)`,
      }}
    >
      <div style={{ color: VERMELHO, fontWeight: 800, fontSize: 26, letterSpacing: 3 }}>
        <span style={{ marginRight: 10 }}>/</span>
        {rotulo}
      </div>
      <div style={{ color: TINTA, fontWeight: 900, fontSize: 62, marginTop: 4 }}>{texto}</div>
    </div>
  );
};

const surgir = (frame: number, inicio: number, fps: number) =>
  spring({ frame: frame - inicio, fps, config: { damping: 13 } });

const Papel: React.FC<{ x: number; y: number; rot?: number; escala?: number; rotulo?: string }> = ({
  x,
  y,
  rot = 0,
  escala = 1,
  rotulo = "REQ",
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${escala})`}>
    <rect x={-50} y={-65} width={100} height={130} rx={8} fill="#fff" stroke={TINTA} strokeWidth={6} />
    <text x={-34} y={-30} fontFamily={FONTE} fontWeight={900} fontSize={24} fill={VERMELHO}>
      {rotulo}
    </text>
    {[0, 1, 2, 3].map((i) => (
      <line key={i} x1={-34} x2={34 - (i % 2) * 18} y1={-5 + i * 18} y2={-5 + i * 18} stroke="#bbb" strokeWidth={6} strokeLinecap="round" />
    ))}
  </g>
);

const DocMao: React.FC = () => <Papel x={10} y={-40} rot={-10} escala={0.55} rotulo="PROG" />;

const Caixa: React.FC<{
  x: number;
  y: number;
  w?: number;
  titulo: string;
  sub?: string;
  ativo?: number; // 0..1
  aparece: number; // 0..1
}> = ({ x, y, w = 260, titulo, sub, ativo = 0, aparece }) => {
  const fundo = ativo > 0.5 ? VERMELHO : "#2b2626";
  return (
    <g transform={`translate(${x} ${y}) scale(${aparece})`} opacity={aparece}>
      <rect x={-w / 2} y={-62} width={w} height={124} rx={18} fill={fundo} stroke={TINTA} strokeWidth={ativo > 0.5 ? 8 : 0} />
      <text x={0} y={sub ? -4 : 12} textAnchor="middle" fontFamily={FONTE} fontWeight={900} fontSize={34} fill="#fff">
        {titulo}
      </text>
      {sub ? (
        <text x={0} y={34} textAnchor="middle" fontFamily={FONTE} fontWeight={600} fontSize={22} fill="rgba(255,255,255,0.75)">
          {sub}
        </text>
      ) : null}
    </g>
  );
};

const Seta: React.FC<{ x1: number; x2: number; y: number; p: number }> = ({ x1, x2, y, p }) => {
  const xe = x1 + (x2 - x1) * p;
  return (
    <g opacity={p > 0 ? 1 : 0}>
      <line x1={x1} y1={y} x2={xe} y2={y} stroke={TINTA} strokeWidth={8} strokeLinecap="round" />
      {p > 0.9 ? <polygon points={`${xe},${y} ${xe - 20},${y - 13} ${xe - 20},${y + 13}`} fill={TINTA} /> : null}
    </g>
  );
};

const Check: React.FC<{ x: number; y: number; p: number; tam?: number }> = ({ x, y, p, tam = 46 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-tam / 2} y={-tam / 2} width={tam} height={tam} rx={10} fill={p > 0 ? "#2f9e44" : "#fff"} stroke={TINTA} strokeWidth={5} />
    {p > 0 ? (
      <polyline
        points={`${-tam * 0.28},0 ${-tam * 0.06},${tam * 0.22} ${tam * 0.3},${-tam * 0.24}`}
        fill="none"
        stroke="#fff"
        strokeWidth={7}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={80}
        strokeDashoffset={80 * (1 - Math.min(1, p))}
      />
    ) : null}
  </g>
);

const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      {children}
    </svg>
  </AbsoluteFill>
);

const Chao: React.FC = () => (
  <g>
    <rect x={0} y={CHAO} width={1920} height={1080 - CHAO} fill="#e6ddc9" />
    <line x1={0} y1={CHAO} x2={1920} y2={CHAO} stroke={TINTA} strokeWidth={8} />
  </g>
);

// Cada cena entra e sai com um leve fade.
const Cena: React.FC<{ de: number; ate: number; children: React.ReactNode }> = ({ de, ate, children }) => (
  <Sequence from={de} durationInFrames={ate - de}>
    <Fade dur={ate - de}>{children}</Fade>
  </Sequence>
);

const Fade: React.FC<{ dur: number; children: React.ReactNode }> = ({ dur, children }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 8, dur - 8, dur], [0, 1, 1, 0], clamp);
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};

// ---------- Cenas ----------
// Dentro de cada cena, "f" é o quadro absoluto do vídeo (para casar com a narração).

const C1_INI = 0;
const C1_FIM = S(6.5);
const Cena1Abertura: React.FC = () => {
  const f = useCurrentFrame() + C1_INI;
  const { fps } = useVideoConfig();
  const anda = caminho(f, [
    [0, -150],
    [50, 420],
  ]);
  const pose: Pose = anda.andando ? andar(f) : acenar(f);
  const t1 = surgir(f, 15, fps);
  const t2 = surgir(f, S(3.6), fps);
  return (
    <>
      <Svg>
        <Chao />
        <Boneco x={anda.x} chao={CHAO} pose={pose} rosto="sorrisao" />
      </Svg>
      <div style={{ position: "absolute", left: 720, top: 220, fontFamily: FONTE }}>
        <Img src={staticFile("tachis-logo.png")} style={{ width: 300, opacity: t1 }} />
        <div style={{ fontSize: 96, fontWeight: 900, color: TINTA, lineHeight: 1.05, marginTop: 30, opacity: t1, transform: `scale(${0.85 + 0.15 * t1})`, transformOrigin: "left" }}>
          Programação de
          <br />
          <span style={{ color: VERMELHO }}>Fornecedor</span>
        </div>
        <div style={{ fontSize: 40, fontWeight: 700, color: CINZA, marginTop: 24, opacity: t2 }}>
          IFS Cloud · passo a passo pelo BDR
        </div>
      </div>
    </>
  );
};

const C2_INI = C1_FIM;
const C2_FIM = S(18);
const Cena2Requisicao: React.FC = () => {
  const f = useCurrentFrame() + C2_INI;
  const { fps } = useVideoConfig();
  const fase2 = S(10.6);
  const fase3 = S(14.5);
  const sumirPapeis = interpolate(f, [fase2 - 10, fase2 + 5], [1, 0], clamp);
  const fita = interpolate(f, [fase2 + 5, fase2 + 50], [0, 1], clamp);
  const cores = interpolate(f, [fase3, fase3 + 40], [0, 1], clamp);

  let pose: Pose = PARADO;
  let rosto: "feliz" | "surpreso" | "sorrisao" = "feliz";
  if (f < fase2) {
    pose = misturar(PARADO, comemorar(f * 2), interpolate(f, [S(8), S(8.5)], [0, 1], clamp));
    rosto = f > S(8) ? "surpreso" : "feliz";
  } else {
    pose = apontar(110);
    rosto = "sorrisao";
  }

  const papeis = Array.from({ length: 14 }, (_, i) => {
    const ini = S(6.8) + i * 7;
    const queda = spring({ frame: f - ini, fps, config: { damping: 14, mass: 0.6 } });
    const col = i % 7;
    const lin = Math.floor(i / 7);
    const x = 760 + col * 135;
    const yFinal = 430 + lin * 170;
    return { x, y: interpolate(queda, [0, 1], [-200, yFinal]), rot: ((i * 37) % 20) - 10, vis: f >= ini };
  });

  const x0 = 640;
  const largura = 1200;
  const nCel = 12;
  const cel = largura / nCel;

  return (
    <>
      <Sequence from={0} durationInFrames={fase2 - C2_INI}>
        <Titulo rotulo="HOJE: REQUISIÇÃO" texto="Uma requisição por necessidade" />
      </Sequence>
      <Sequence from={fase2 - C2_INI}>
        <Titulo rotulo="COM PROGRAMAÇÃO" texto="Um documento contínuo" />
      </Sequence>
      <Svg>
        <Chao />
        <g opacity={sumirPapeis}>
          {papeis.map((p, i) => (p.vis ? <Papel key={i} x={p.x} y={p.y} rot={p.rot} /> : null))}
        </g>
        {fita > 0 ? (
          <g>
            <rect x={x0} y={470} width={largura * fita} height={110} rx={14} fill="#fff" stroke={TINTA} strokeWidth={6} />
            {Array.from({ length: nCel }, (_, i) => {
              const firme = i < 5;
              const vis = (i + 1) / nCel <= fita + 0.001;
              if (!vis) return null;
              return (
                <rect
                  key={i}
                  x={x0 + i * cel + 10}
                  y={485}
                  width={cel - 20}
                  height={80}
                  rx={8}
                  fill={firme ? (cores > 0 ? VERMELHO : "#ddd") : "#f2f2f2"}
                  opacity={firme ? 1 : 0.4 + 0.6 * (1 - cores * 0.3)}
                  stroke={firme ? "none" : CINZA}
                  strokeWidth={4}
                  strokeDasharray={!firme && cores > 0 ? "10 8" : undefined}
                />
              );
            })}
            <g opacity={cores}>
              <text x={x0 + cel * 2.5} y={640} textAnchor="middle" fontFamily={FONTE} fontWeight={900} fontSize={40} fill={VERMELHO}>
                FIRME · perto
              </text>
              <text x={x0 + cel * 8.5} y={640} textAnchor="middle" fontFamily={FONTE} fontWeight={900} fontSize={40} fill={CINZA}>
                PREVISÃO · longe
              </text>
            </g>
          </g>
        ) : null}
        <Boneco x={360} chao={CHAO} pose={pose} rosto={rosto} />
      </Svg>
    </>
  );
};

const C3_INI = C2_FIM;
const C3_FIM = S(32.6);
const ESTACOES = [
  { x: 260, titulo: "MRP", sub: "material = Schedule" },
  { x: 610, titulo: "Programação", sub: "status Entered" },
  { x: 960, titulo: "Aprovador", sub: "revisa e aprova" },
  { x: 1310, titulo: "Pedido", sub: "linhas firmes" },
  { x: 1660, titulo: "Fornecedor", sub: "EDI ou relatório" },
];
const Cena3Fluxo: React.FC = () => {
  const f = useCurrentFrame() + C3_INI;
  const { fps } = useVideoConfig();
  const Y = 330;
  const momentos = [S(18.3), S(19.5), S(21.9), S(26), S(30)];

  const anda = caminho(f, [
    [S(18.3), 260],
    [S(19.5), 260],
    [S(21), 610],
    [S(21.6), 610],
    [S(22.8), 960],
    [S(26), 960],
    [S(27.4), 1310],
  ]);
  const carimbo = S(23.3);
  let pose: Pose = PARADO;
  if (anda.andando) pose = andar(f);
  else if (f < S(19.5)) pose = apontar(150);
  else if (f >= S(22.8) && f < S(25.5)) {
    const bate = Math.abs(Math.sin((f - S(22.8)) * 0.25));
    pose = { ...PARADO, uaR: 70 + bate * 50, faR: 40 };
  } else if (f >= S(28.5)) pose = apontar(140);
  const temDoc = f >= S(19.5);
  const carimboE = spring({ frame: f - carimbo, fps, config: { damping: 9 } });
  const aviao = interpolate(f, [S(29.8), S(31.2)], [0, 1], clamp);
  const fornAcena = f > S(31);

  return (
    <>
      <Titulo rotulo="COMO FUNCIONA" texto="Do MRP até o fornecedor" />
      <Svg>
        <Chao />
        {ESTACOES.map((e, i) => (
          <Caixa
            key={e.titulo}
            x={e.x}
            y={Y}
            titulo={e.titulo}
            sub={e.sub}
            aparece={surgir(f, momentos[i] - 6, fps)}
            ativo={f >= momentos[i] && (i === 4 || f < momentos[i + 1]) ? 1 : 0}
          />
        ))}
        {ESTACOES.slice(0, 4).map((e, i) => (
          <Seta
            key={i}
            x1={e.x + 135}
            x2={ESTACOES[i + 1].x - 135}
            y={Y}
            p={interpolate(f, [momentos[i + 1] - 12, momentos[i + 1]], [0, 1], clamp)}
          />
        ))}
        {f >= carimbo ? (
          <g transform={`translate(1120 ${Y - 95}) rotate(-8) scale(${interpolate(carimboE, [0, 1], [2.2, 1])})`} opacity={Math.min(1, carimboE * 2)}>
            <rect x={-130} y={-34} width={260} height={68} rx={10} fill="none" stroke="#2f9e44" strokeWidth={8} />
            <text x={0} y={16} textAnchor="middle" fontFamily={FONTE} fontWeight={900} fontSize={42} fill="#2f9e44">
              APROVADO
            </text>
          </g>
        ) : null}
        {aviao > 0 && aviao < 1 ? (
          <g transform={`translate(${1310 + 350 * aviao} ${Y + 150 - Math.sin(aviao * Math.PI) * 120}) rotate(${-15 + aviao * 30})`}>
            <polygon points="-40,-18 45,0 -40,18 -25,0" fill="#fff" stroke={TINTA} strokeWidth={5} strokeLinejoin="round" />
          </g>
        ) : null}
        <Boneco
          x={1660}
          chao={CHAO}
          pose={fornAcena ? acenar(f) : PARADO}
          rosto={fornAcena ? "sorrisao" : "feliz"}
          virado
          bone="#2f6fb5"
          escala={0.75}
        />
        <Boneco x={anda.x} chao={CHAO} pose={pose} naMao={temDoc ? <DocMao /> : undefined} />
      </Svg>
    </>
  );
};

const C4_INI = C3_FIM;
const C4_FIM = S(46);
const Cena4Horizontes: React.FC = () => {
  const f = useCurrentFrame() + C4_INI;
  const { fps } = useVideoConfig();
  const Y = 520;
  const x0 = 640;
  const linha = interpolate(f, [C4_INI + 5, C4_INI + 40], [0, 1], clamp);
  const perto = S(36.4);
  const longe = S(40.6);
  const trechos = [
    { de: 1090, ate: 1340, nome: "Fabricação", t: longe + 10 },
    { de: 1360, ate: 1600, nome: "Matéria-prima", t: longe + 30 },
    { de: 1620, ate: 1850, nome: "Plano", t: longe + 55 },
  ];
  let pose: Pose = PARADO;
  let comBinoculo = false;
  if (f >= perto && f < longe) pose = apontar(115);
  if (f >= longe + 10) {
    pose = binoculo;
    comBinoculo = true;
  }
  return (
    <>
      <Titulo rotulo="O TEMPLATE" texto="Firme perto, previsão longe" />
      <Svg>
        <Chao />
        <line x1={x0} y1={Y + 60} x2={x0 + 1220 * linha} y2={Y + 60} stroke={TINTA} strokeWidth={8} strokeLinecap="round" />
        <g opacity={linha}>
          <line x1={x0} y1={Y - 90} x2={x0} y2={Y + 80} stroke={VERMELHO} strokeWidth={6} />
          <text x={x0} y={Y - 105} textAnchor="middle" fontFamily={FONTE} fontWeight={900} fontSize={32} fill={VERMELHO}>
            HOJE
          </text>
        </g>
        {Array.from({ length: 5 }, (_, i) => {
          const e = surgir(f, perto + i * 8, fps);
          return (
            <g key={i} transform={`translate(${x0 + 30 + i * 84} ${Y}) scale(${e})`}>
              <rect x={0} y={-50} width={70} height={100} rx={10} fill={VERMELHO} />
              <text x={35} y={10} textAnchor="middle" fontFamily={FONTE} fontWeight={900} fontSize={26} fill="#fff">
                D{i + 1}
              </text>
            </g>
          );
        })}
        <g opacity={surgir(f, perto + 45, fps)}>
          <text x={x0 + 225} y={Y + 120} textAnchor="middle" fontFamily={FONTE} fontWeight={900} fontSize={34} fill={VERMELHO}>
            PERTO: viram pedido
          </text>
        </g>
        {trechos.map((t) => {
          const e = surgir(f, t.t, fps);
          return (
            <g key={t.nome} opacity={e}>
              <rect x={t.de} y={Y - 50} width={(t.ate - t.de) * e} height={100} rx={12} fill="#fff" stroke={CINZA} strokeWidth={5} strokeDasharray="14 10" />
              <text x={(t.de + t.ate) / 2} y={Y + 10} textAnchor="middle" fontFamily={FONTE} fontWeight={800} fontSize={30} fill={CINZA}>
                {t.nome}
              </text>
            </g>
          );
        })}
        <g opacity={surgir(f, longe + 75, fps)}>
          <text x={1470} y={Y + 120} textAnchor="middle" fontFamily={FONTE} fontWeight={900} fontSize={34} fill={CINZA}>
            LONGE: só previsão
          </text>
        </g>
        <Boneco x={330} chao={CHAO} pose={pose} comBinoculo={comBinoculo} rosto={comBinoculo ? "serio" : "feliz"} />
      </Svg>
    </>
  );
};

const C5_INI = C4_FIM;
const C5_FIM = S(62.5);
const CADASTROS = [
  { texto: "Material: Tipo Fornec. Padrão = Schedule", t: 53 },
  { texto: "Cabeçalho do pedido de compra", t: 55.5 },
  { texto: "Aprovador da programação", t: 56.4 },
  { texto: "Tipos de linha (Delivery Authorized)", t: 57.3 },
  { texto: "Template com os horizontes", t: 60 },
];
const Lapis: React.FC = () => (
  <g transform="rotate(-35)">
    <rect x={-10} y={-90} width={20} height={80} fill="#ffd43b" stroke={TINTA} strokeWidth={5} />
    <polygon points="-10,-10 10,-10 0,14" fill="#f4d6a0" stroke={TINTA} strokeWidth={5} strokeLinejoin="round" />
  </g>
);
const Cena5Cadastros: React.FC = () => {
  const f = useCurrentFrame() + C5_INI;
  const { fps } = useVideoConfig();
  const cartao = surgir(f, S(50), fps);
  // o braço "escreve" perto de cada check
  const ultimo = CADASTROS.filter((c) => f >= S(c.t) - 12).length;
  const escrevendo = CADASTROS.some((c) => f >= S(c.t) - 12 && f < S(c.t) + 10);
  const pose: Pose = escrevendo
    ? { ...PARADO, uaR: 95 + Math.sin(f * 0.8) * 8, faR: 20 }
    : f < S(50)
      ? pensar
      : apontar(100);
  return (
    <>
      <Titulo rotulo="BDR · PARTE 1" texto="Cadastros que valem para todos" />
      <Svg>
        <Chao />
        <g transform={`translate(620 ${220 + (1 - cartao) * 40})`} opacity={cartao}>
          <rect x={0} y={0} width={1180} height={560} rx={24} fill="#fff" stroke={TINTA} strokeWidth={6} />
          {CADASTROS.map((c, i) => {
            const y = 70 + i * 104;
            const p = interpolate(f, [S(c.t) - 8, S(c.t) + 8], [0, 1], clamp);
            return (
              <g key={c.texto} opacity={f >= S(50) + i * 6 ? 1 : 0}>
                <circle cx={60} cy={y} r={26} fill={VERMELHO} />
                <text x={60} y={y + 10} textAnchor="middle" fontFamily={FONTE} fontWeight={900} fontSize={28} fill="#fff">
                  {i + 1}
                </text>
                <text x={110} y={y + 12} fontFamily={FONTE} fontWeight={800} fontSize={36} fill={TINTA}>
                  {c.texto}
                </text>
                <Check x={1110} y={y} p={p} />
              </g>
            );
          })}
        </g>
        <Boneco
          x={380}
          chao={CHAO}
          pose={pose}
          naMao={f >= S(50) ? <Lapis /> : undefined}
          rosto={ultimo === CADASTROS.length && !escrevendo ? "sorrisao" : "feliz"}
        />
      </Svg>
    </>
  );
};

const C6_INI = C5_FIM;
const C6_FIM = S(82);
const Cena6Acordo: React.FC = () => {
  const f = useCurrentFrame() + C6_INI;
  const { fps } = useVideoConfig();
  const nos = caminho(f, [
    [S(63.3), -150],
    [S(65.5), 700],
  ]);
  const forn = caminho(f, [
    [S(63.3), 2070],
    [S(65.5), 1000],
  ]);
  const aperto = S(65.8);
  const termos = S(68.5);
  const toler = S(72.6);
  const ativar = S(76.5);
  const virou = S(78.3);

  const apertando = f >= aperto && f < termos;
  const balanco = Math.sin((f - aperto) * 0.5) * 8;
  const poseAperto: Pose = { ...PARADO, uaR: 70 + balanco, faR: 20 };
  const comemora = f >= virou + 10;

  const poseNos: Pose = nos.andando
    ? andar(f)
    : apertando
      ? poseAperto
      : comemora
        ? comemorar(f)
        : f >= ativar
          ? { ...PARADO, uaR: interpolate(f, [ativar, virou], [60, 100], clamp), faR: 0 }
          : apontar(130);
  const poseForn: Pose = forn.andando ? andar(f) : apertando ? poseAperto : comemora ? comemorar(f + 7) : PARADO;

  const chips = ["Frequência", "Dias de buffer", "Template"];
  const chipsSome = interpolate(f, [toler - 10, toler], [1, 0], clamp);
  const gauge = surgir(f, toler, fps) * interpolate(f, [ativar - 10, ativar], [1, 0], clamp);
  const ponteiro = 960 + Math.sin(f * 0.12) * 150;
  const chave = interpolate(f, [virou - 8, virou + 6], [0, 1], clamp);
  const chaveVis = surgir(f, ativar, fps);

  let titulo = { r: "BDR · PARTE 2", t: "O acordo com o fornecedor" };
  if (f >= toler) titulo = { r: "TOLERÂNCIA", t: "Quanto a programação pode variar" };
  if (f >= ativar) titulo = { r: "VALIDAR E ATIVAR", t: "Só com acordo ativo o MRP gera" };

  return (
    <>
      <Sequence from={0} durationInFrames={toler - C6_INI}>
        <Titulo rotulo="BDR · PARTE 2" texto="O acordo com o fornecedor" />
      </Sequence>
      <Sequence from={toler - C6_INI} durationInFrames={ativar - toler}>
        <Titulo rotulo={"TOLERÂNCIA"} texto="Quanto a programação pode variar" />
      </Sequence>
      <Sequence from={ativar - C6_INI}>
        <Titulo rotulo={titulo.r} texto={titulo.t} />
      </Sequence>
      <Svg>
        <Chao />
        {chips.map((c, i) => {
          const e = surgir(f, termos + i * 18, fps) * chipsSome;
          return (
            <g key={c} transform={`translate(${520 + i * 440} 330) scale(${e})`} opacity={e}>
              <rect x={-190} y={-50} width={380} height={100} rx={50} fill="#2b2626" />
              <text x={0} y={14} textAnchor="middle" fontFamily={FONTE} fontWeight={900} fontSize={38} fill="#fff">
                {c}
              </text>
            </g>
          );
        })}
        {gauge > 0 ? (
          <g opacity={gauge}>
            <rect x={560} y={300} width={800} height={60} rx={30} fill="#eee" stroke={TINTA} strokeWidth={6} />
            <rect x={790} y={300} width={340} height={60} fill="#b2f2bb" />
            <rect x={560} y={300} width={800} height={60} rx={30} fill="none" stroke={TINTA} strokeWidth={6} />
            <text x={960} y={410} textAnchor="middle" fontFamily={FONTE} fontWeight={900} fontSize={30} fill="#2f9e44">
              faixa aceita
            </text>
            <polygon points={`${ponteiro},${300} ${ponteiro - 18},${262} ${ponteiro + 18},${262}`} fill={VERMELHO} />
            <line x1={ponteiro} y1={300} x2={ponteiro} y2={360} stroke={VERMELHO} strokeWidth={6} />
          </g>
        ) : null}
        {f >= ativar ? (
          <g transform={`translate(960 330) scale(${chaveVis})`}>
            <rect x={-170} y={-60} width={340} height={120} rx={60} fill={chave > 0.5 ? "#2f9e44" : "#999"} stroke={TINTA} strokeWidth={6} />
            <circle cx={-110 + 220 * chave} cy={0} r={46} fill="#fff" stroke={TINTA} strokeWidth={6} />
            <text x={0} y={-90} textAnchor="middle" fontFamily={FONTE} fontWeight={900} fontSize={40} fill={chave > 0.5 ? "#2f9e44" : CINZA}>
              {chave > 0.5 ? "ATIVO" : "Planned"}
            </text>
          </g>
        ) : null}
        {f >= aperto && f < toler ? (
          <g transform={`translate(850 ${480 - Math.min(1, (f - aperto) / 10) * 20})`} opacity={interpolate(f, [aperto, aperto + 10], [0, 1], clamp)}>
            <Papel x={0} y={0} rotulo="ACORDO" escala={0.9} />
          </g>
        ) : null}
        <Boneco x={forn.x} chao={CHAO} pose={poseForn} virado bone="#2f6fb5" rosto={comemora ? "sorrisao" : "feliz"} />
        <Boneco x={nos.x} chao={CHAO} pose={poseNos} rosto={comemora ? "sorrisao" : "feliz"} />
      </Svg>
    </>
  );
};

const C7_INI = C6_FIM;
const C7_FIM = S(93.5);
const Cena7Material: React.FC = () => {
  const f = useCurrentFrame() + C7_INI;
  const { fps } = useVideoConfig();
  const ms = S(86.5);
  const c1 = surgir(f, S(82.4), fps);
  const c2 = surgir(f, ms, fps);
  const itens1 = ["Pedido de compra ligado", "Quantidade máxima"];
  const itens2 = ["Time fence demanda = 0", "Time fence planejamento = 0", "Criar em todo o horizonte"];
  const pose: Pose = f < ms ? apontar(105) : apontar(80);
  return (
    <>
      <Titulo rotulo="POR MATERIAL E NO MS" texto="Dois ajustes que fecham o cadastro" />
      <Svg>
        <Chao />
        <g transform={`translate(560 ${230 + (1 - c1) * 40})`} opacity={c1}>
          <rect x={0} y={0} width={600} height={360} rx={24} fill="#fff" stroke={TINTA} strokeWidth={6} />
          <circle cx={56} cy={62} r={26} fill={VERMELHO} />
          <text x={56} y={72} textAnchor="middle" fontFamily={FONTE} fontWeight={900} fontSize={28} fill="#fff">
            1
          </text>
          <text x={100} y={74} fontFamily={FONTE} fontWeight={900} fontSize={38} fill={TINTA}>
            Dados do pedido
          </text>
          {itens1.map((t, i) => (
            <g key={t} opacity={surgir(f, S(83.5) + i * 25, fps)}>
              <Check x={60} y={160 + i * 90} p={interpolate(f, [S(84) + i * 25, S(84.5) + i * 25], [0, 1], clamp)} tam={40} />
              <text x={100} y={172 + i * 90} fontFamily={FONTE} fontWeight={700} fontSize={32} fill={TINTA}>
                {t}
              </text>
            </g>
          ))}
        </g>
        <g transform={`translate(1200 ${230 + (1 - c2) * 40})`} opacity={c2}>
          <rect x={0} y={0} width={660} height={420} rx={24} fill="#2b2626" />
          <circle cx={56} cy={62} r={26} fill={VERMELHO} />
          <text x={56} y={72} textAnchor="middle" fontFamily={FONTE} fontWeight={900} fontSize={28} fill="#fff">
            2
          </text>
          <text x={100} y={74} fontFamily={FONTE} fontWeight={900} fontSize={38} fill="#fff">
            MS nível 1 do banco
          </text>
          {itens2.map((t, i) => (
            <g key={t} opacity={surgir(f, S(87.3) + i * 25, fps)}>
              <Check x={60} y={160 + i * 90} p={interpolate(f, [S(87.8) + i * 25, S(88.3) + i * 25], [0, 1], clamp)} tam={40} />
              <text x={100} y={172 + i * 90} fontFamily={FONTE} fontWeight={700} fontSize={32} fill="#fff">
                {t}
              </text>
            </g>
          ))}
        </g>
        <Boneco x={300} chao={CHAO} pose={pose} />
      </Svg>
    </>
  );
};

const C8_INI = C7_FIM;
const C8_FIM = DURACAO_AULA;
const Cena8Final: React.FC = () => {
  const f = useCurrentFrame() + C8_INI;
  const { fps } = useVideoConfig();
  const fim = S(98.3);
  const lista = ["Cadastros (Parte 1)", "Acordo ativo (Parte 2)", "Material e MS ajustados"];
  const prancheta = surgir(f, C8_INI + 10, fps) * interpolate(f, [fim - 10, fim], [1, 0], clamp);
  const logo = surgir(f, fim, fps);
  const pose: Pose = f < fim ? (f > S(96.5) ? joinha : PARADO) : acenar(f);
  return (
    <>
      {f < fim ? <Titulo rotulo="ANTES DE COMEÇAR" texto="Confira o checklist" /> : null}
      <Svg>
        <Chao />
        {prancheta > 0 ? (
          <g transform={`translate(1000 ${260 + (1 - prancheta) * 40})`} opacity={prancheta}>
            <rect x={0} y={0} width={680} height={440} rx={24} fill="#c9a26b" stroke={TINTA} strokeWidth={6} />
            <rect x={30} y={40} width={620} height={370} rx={12} fill="#fff" stroke={TINTA} strokeWidth={4} />
            <rect x={250} y={-20} width={180} height={50} rx={12} fill="#888" stroke={TINTA} strokeWidth={5} />
            {lista.map((t, i) => (
              <g key={t}>
                <Check x={100} y={130 + i * 100} p={interpolate(f, [S(95.3) + i * 15, S(95.8) + i * 15], [0, 1], clamp)} />
                <text x={150} y={142 + i * 100} fontFamily={FONTE} fontWeight={800} fontSize={34} fill={TINTA}>
                  {t}
                </text>
              </g>
            ))}
          </g>
        ) : null}
        <Boneco x={f < fim ? 600 : 360} chao={CHAO} pose={pose} polegar={f < fim && f > S(96.5)} rosto="sorrisao" />
      </Svg>
      {f >= fim ? (
        <div style={{ position: "absolute", left: 720, top: 230, fontFamily: FONTE, opacity: logo, transform: `translateY(${(1 - logo) * 30}px)` }}>
          <Img src={staticFile("tachis-logo.png")} style={{ width: 280 }} />
          <div style={{ fontSize: 72, fontWeight: 900, color: TINTA, marginTop: 26 }}>
            Programação de <span style={{ color: VERMELHO }}>Fornecedor</span>
          </div>
          <div style={{ fontSize: 34, fontWeight: 700, color: CINZA, marginTop: 18 }}>
            PCM · Treinamento IFS Cloud · BDR 8.4.1.1
          </div>
        </div>
      ) : null}
    </>
  );
};

export const AulaFornecedor: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: FUNDO }}>
      <Audio src={staticFile("programacao-fornecedor-narracao.m4a")} />
      <Cena de={C1_INI} ate={C1_FIM}>
        <Cena1Abertura />
      </Cena>
      <Cena de={C2_INI} ate={C2_FIM}>
        <Cena2Requisicao />
      </Cena>
      <Cena de={C3_INI} ate={C3_FIM}>
        <Cena3Fluxo />
      </Cena>
      <Cena de={C4_INI} ate={C4_FIM}>
        <Cena4Horizontes />
      </Cena>
      <Cena de={C5_INI} ate={C5_FIM}>
        <Cena5Cadastros />
      </Cena>
      <Cena de={C6_INI} ate={C6_FIM}>
        <Cena6Acordo />
      </Cena>
      <Cena de={C7_INI} ate={C7_FIM}>
        <Cena7Material />
      </Cena>
      <Cena de={C8_INI} ate={C8_FIM}>
        <Cena8Final />
      </Cena>
      <Legenda />
    </AbsoluteFill>
  );
};
