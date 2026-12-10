import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  random,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from "remotion";

// Vídeo de Natal e Ano Novo da SR Cargo — vertical 1080x1920, 24,5 s.
// Cores tiradas da logo: laranja #E8650F e grafite #23262B.

const cor = {
  laranja: "#EE6A12",
  laranjaClaro: "#FF9A3D",
  grafite: "#23262B",
  noite: "#0E1014",
  branco: "#FFFFFF",
  vermelho: "#D7262E",
  verde: "#1F8A4C",
  dourado: "#FFD27A",
};
const fonte = "'Inter Display', Inter, 'Helvetica Neue', Arial, sans-serif";

const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

// Aparece e some suavemente dentro de uma cena.
const useFade = (dur: number, entrada = 12, saida = 12) => {
  const frame = useCurrentFrame();
  return Math.min(
    interpolate(frame, [0, entrada], [0, 1], clamp),
    interpolate(frame, [dur - saida, dur], [1, 0], clamp),
  );
};

// ---------- Fundo, neve e luzinhas (o vídeo todo) ----------

const Fundo: React.FC = () => {
  const frame = useCurrentFrame();
  const pulso = 0.5 + 0.5 * Math.sin(frame / 25);
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 42%, #2A2017 0%, ${cor.noite} 62%)`,
      }}
    >
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 45%, ${cor.laranja}${Math.round(
            20 + pulso * 18,
          )
            .toString(16)
            .padStart(2, "0")} 0%, transparent 45%)`,
        }}
      />
    </AbsoluteFill>
  );
};

const Neve: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const flocos = new Array(90).fill(0).map((_, i) => {
    const tamanho = 4 + random(`t${i}`) * 12;
    const velocidade = 1.2 + random(`v${i}`) * 2.6 + tamanho * 0.08;
    const y0 = random(`y${i}`) * (height + 100);
    const y = ((y0 + frame * velocidade) % (height + 100)) - 50;
    const x =
      random(`x${i}`) * width + Math.sin(frame / 30 + i) * (10 + tamanho * 2);
    return { x, y, tamanho, opacidade: 0.35 + random(`o${i}`) * 0.6 };
  });
  return (
    <AbsoluteFill>
      {flocos.map((f, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: f.x,
            top: f.y,
            width: f.tamanho,
            height: f.tamanho,
            borderRadius: "50%",
            background: cor.branco,
            opacity: f.opacidade,
            filter: f.tamanho > 12 ? "blur(1.5px)" : undefined,
          }}
        />
      ))}
    </AbsoluteFill>
  );
};

// Fio de luzinhas de Natal no topo.
const Luzes: React.FC = () => {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();
  const n = 13;
  const coresLuz = [cor.laranja, cor.vermelho, cor.dourado, cor.verde];
  const entrada = interpolate(frame, [0, 20], [-200, 0], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const pontos = new Array(n).fill(0).map((_, i) => {
    const x = (i / (n - 1)) * (width + 80) - 40;
    const y = 120 + Math.sin((i / (n - 1)) * Math.PI * 3) * 40;
    return { x, y };
  });
  const caminho = pontos
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
    .join(" ");
  return (
    <AbsoluteFill style={{ transform: `translateY(${entrada}px)` }}>
      <svg width={width} height={300} style={{ position: "absolute", top: 0 }}>
        <path d={caminho} stroke="#3A3D44" strokeWidth={4} fill="none" />
      </svg>
      {pontos.map((p, i) => {
        const c = coresLuz[i % coresLuz.length];
        const brilho = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(frame / 6 + i * 1.7));
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: p.x - 14,
              top: p.y + 4,
              width: 28,
              height: 40,
              borderRadius: "50% 50% 50% 50% / 40% 40% 60% 60%",
              background: c,
              opacity: brilho,
              boxShadow: `0 0 ${30 * brilho}px ${10 * brilho}px ${c}`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- Peças ----------

const Logo: React.FC<{ largura: number }> = ({ largura }) => (
  <div
    style={{
      background: cor.branco,
      borderRadius: 40,
      padding: "34px 46px",
      boxShadow: `0 30px 80px rgba(0,0,0,0.55), 0 0 0 6px ${cor.laranja}`,
    }}
  >
    <Img src={staticFile("srcargo-logo.png")} style={{ width: largura, display: "block" }} />
  </div>
);

// Gorro de Papai Noel em SVG.
const Gorro: React.FC<{ tamanho: number }> = ({ tamanho }) => (
  <svg width={tamanho} height={tamanho} viewBox="0 0 100 100">
    <path d="M12 78 C 20 40, 45 12, 78 18 C 88 22, 92 40, 86 52 L 80 78 Z" fill={cor.vermelho} />
    <circle cx="86" cy="54" r="10" fill={cor.branco} />
    <rect x="6" y="70" width="84" height="20" rx="10" fill={cor.branco} />
  </svg>
);

// Van de carga (lateral) com presente no teto.
const Van: React.FC<{ largura: number }> = ({ largura }) => {
  const frame = useCurrentFrame();
  const giro = frame * 14;
  const pula = Math.abs(Math.sin(frame / 3)) * 3;
  const Roda = ({ cx }: { cx: number }) => (
    <g transform={`rotate(${giro} ${cx} 150)`}>
      <circle cx={cx} cy={150} r={26} fill="#111" />
      <circle cx={cx} cy={150} r={12} fill="#9AA0A8" />
      <rect x={cx - 2} y={128} width={4} height={44} fill="#555" />
    </g>
  );
  return (
    <svg width={largura} height={largura * 0.5} viewBox="0 0 360 180">
      <g transform={`translate(0 ${-pula})`}>
        {/* presente no teto */}
        <rect x="120" y="14" width="70" height="44" rx="4" fill={cor.vermelho} />
        <rect x="150" y="14" width="10" height="44" fill={cor.dourado} />
        <rect x="120" y="30" width="70" height="10" fill={cor.dourado} />
        <path d="M155 14 C 135 -6, 125 8, 155 14 C 185 -6, 195 8, 155 14" fill="none" stroke={cor.dourado} strokeWidth="6" />
        {/* baú */}
        <rect x="20" y="58" width="230" height="92" rx="10" fill="#F4F4F4" />
        {/* cabine */}
        <path d="M250 70 L 300 70 L 335 110 L 340 150 L 250 150 Z" fill="#F4F4F4" />
        <path d="M262 80 L 296 80 L 322 110 L 262 110 Z" fill="#7FB3D5" />
        {/* faixa laranja */}
        <rect x="20" y="118" width="320" height="12" fill={cor.laranja} />
        <text x="135" y="106" textAnchor="middle" fontFamily={fonte} fontWeight={900} fontStyle="italic" fontSize="34" fill={cor.grafite}>
          SR<tspan fill={cor.laranja}> CARGO</tspan>
        </text>
        <rect x="332" y="128" width="12" height="8" rx="2" fill={cor.dourado} />
      </g>
      <Roda cx={80} />
      <Roda cx={290} />
    </svg>
  );
};

// ---------- Cenas ----------

const CenaAbertura: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacidade = useFade(110, 1, 14);
  const s = spring({ frame, fps, config: { damping: 11, mass: 0.8 } });
  const gorro = spring({ frame: frame - 18, fps, config: { damping: 9 } });
  const texto = interpolate(frame, [30, 50], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: opacidade }}>
      <div style={{ position: "relative", transform: `scale(${s}) rotate(${(1 - s) * -8}deg)` }}>
        <Logo largura={720} />
        <div
          style={{
            position: "absolute",
            top: -110,
            left: -70,
            transform: `scale(${gorro}) rotate(-22deg)`,
          }}
        >
          <Gorro tamanho={220} />
        </div>
      </div>
      <div
        style={{
          marginTop: 90,
          fontFamily: fonte,
          fontSize: 64,
          fontWeight: 600,
          color: cor.branco,
          opacity: texto,
          transform: `translateY(${(1 - texto) * 40}px)`,
          letterSpacing: 2,
        }}
      >
        deseja a você…
      </div>
    </AbsoluteFill>
  );
};

const CenaFelizNatal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const dur = 180;
  const opacidade = useFade(dur, 10, 14);
  const Letra: React.FC<{ txt: string; atraso: number; cor: string; tamanho: number }> = ({
    txt,
    atraso,
    cor: c,
    tamanho,
  }) => (
    <div style={{ display: "flex", justifyContent: "center" }}>
      {txt.split("").map((l, i) => {
        const s = spring({ frame: frame - atraso - i * 3, fps, config: { damping: 10 } });
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              fontFamily: fonte,
              fontWeight: 900,
              fontStyle: "italic",
              fontSize: tamanho,
              lineHeight: 1,
              color: c,
              transform: `translateY(${(1 - s) * 160}px) scale(${s})`,
              opacity: Math.min(1, s * 1.5),
              textShadow: "0 12px 40px rgba(0,0,0,0.6)",
            }}
          >
            {l}
          </span>
        );
      })}
    </div>
  );
  const vanX = interpolate(frame, [20, 150], [-700, width + 100], clamp);
  const estrela = spring({ frame: frame - 40, fps, config: { damping: 12 } });
  return (
    <AbsoluteFill style={{ opacity: opacidade }}>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 260 }}>
        <div
          style={{
            fontSize: 130,
            transform: `scale(${estrela}) rotate(${frame * 1.5}deg)`,
            color: cor.dourado,
            textShadow: `0 0 50px ${cor.dourado}`,
            marginBottom: 20,
          }}
        >
          ★
        </div>
        <Letra txt="Feliz" atraso={6} cor={cor.branco} tamanho={230} />
        <Letra txt="Natal!" atraso={20} cor={cor.laranja} tamanho={270} />
      </AbsoluteFill>
      {/* estrada com neve */}
      <div
        style={{
          position: "absolute",
          bottom: 360,
          left: 0,
          right: 0,
          height: 10,
          background: `linear-gradient(90deg, transparent, ${cor.branco}, transparent)`,
          opacity: 0.5,
        }}
      />
      <div style={{ position: "absolute", bottom: 362, left: vanX }}>
        <Van largura={560} />
      </div>
    </AbsoluteFill>
  );
};

const CenaMensagem: React.FC = () => {
  const frame = useCurrentFrame();
  const opacidade = useFade(165, 12, 14);
  const linhas = [
    { t: "Aos nossos clientes", c: cor.branco },
    { t: "e amigos:", c: cor.branco },
    { t: "obrigado pela", c: cor.laranjaClaro },
    { t: "confiança em 2026!", c: cor.laranjaClaro },
  ];
  const sub = interpolate(frame, [70, 90], [0, 1], clamp);
  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        opacity: opacidade,
        padding: "0 70px",
        textAlign: "center",
      }}
    >
      {linhas.map((l, i) => {
        const p = interpolate(frame, [8 + i * 10, 26 + i * 10], [0, 1], {
          ...clamp,
          easing: Easing.out(Easing.cubic),
        });
        return (
          <div
            key={i}
            style={{
              fontFamily: fonte,
              fontWeight: 800,
              fontSize: 82,
              lineHeight: 1.15,
              color: l.c,
              opacity: p,
              transform: `translateX(${(1 - p) * (i % 2 ? 120 : -120)}px)`,
            }}
          >
            {l.t}
          </div>
        );
      })}
      <div
        style={{
          marginTop: 70,
          padding: "30px 44px",
          borderRadius: 28,
          background: "rgba(255,255,255,0.08)",
          border: `3px solid ${cor.laranja}`,
          fontFamily: fonte,
          fontSize: 58,
          fontWeight: 600,
          lineHeight: 1.3,
          color: cor.branco,
          opacity: sub,
          transform: `scale(${0.9 + sub * 0.1})`,
        }}
      >
        Que 2027 seja cheio de
        <br />
        <span style={{ color: cor.laranja, fontWeight: 800 }}>boas entregas</span> 🎁
      </div>
    </AbsoluteFill>
  );
};

const Fogos: React.FC = () => {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();
  const explosoes = [
    { t: 5, x: 0.25, y: 520, c: cor.laranja },
    { t: 18, x: 0.75, y: 440, c: cor.dourado },
    { t: 34, x: 0.5, y: 330, c: cor.laranjaClaro },
    { t: 52, x: 0.2, y: 1450, c: cor.dourado },
    { t: 64, x: 0.8, y: 1400, c: cor.laranja },
    { t: 85, x: 0.35, y: 420, c: cor.dourado },
    { t: 98, x: 0.7, y: 1500, c: cor.laranjaClaro },
  ];
  return (
    <AbsoluteFill>
      {explosoes.map((e, k) => {
        const f = frame - e.t;
        if (f < 0 || f > 45) return null;
        const raio = interpolate(f, [0, 30], [0, 230], {
          ...clamp,
          easing: Easing.out(Easing.cubic),
        });
        const op = interpolate(f, [0, 4, 25, 45], [0, 1, 1, 0], clamp);
        return new Array(22).fill(0).map((_, i) => {
          const ang = (i / 22) * Math.PI * 2 + k;
          const x = e.x * width + Math.cos(ang) * raio;
          const y = e.y + Math.sin(ang) * raio + f * f * 0.06;
          return (
            <div
              key={`${k}-${i}`}
              style={{
                position: "absolute",
                left: x - 6,
                top: y - 6,
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: e.c,
                opacity: op,
                boxShadow: `0 0 18px 6px ${e.c}`,
              }}
            />
          );
        });
      })}
    </AbsoluteFill>
  );
};

const CenaAnoNovo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacidade = useFade(150, 12, 14);
  const titulo = spring({ frame: frame - 4, fps, config: { damping: 11 } });
  // 2026 sobe e sai, 2027 entra no lugar
  const troca = interpolate(frame, [40, 58], [0, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  const pulo = spring({ frame: frame - 58, fps, config: { damping: 8 } });
  const ano = (txt: string, y: number, op: number, escala = 1) => (
    <div
      style={{
        position: "absolute",
        width: "100%",
        textAlign: "center",
        transform: `translateY(${y}px) scale(${escala})`,
        opacity: op,
        fontFamily: fonte,
        fontWeight: 900,
        fontStyle: "italic",
        fontSize: 300,
        lineHeight: 1,
        color: cor.laranja,
        textShadow: `0 0 60px ${cor.laranja}88`,
      }}
    >
      {txt}
    </div>
  );
  const sub = interpolate(frame, [70, 90], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: opacidade }}>
      <Fogos />
      <div
        style={{
          fontFamily: fonte,
          fontWeight: 900,
          fontStyle: "italic",
          fontSize: 120,
          lineHeight: 1.05,
          textAlign: "center",
          color: cor.branco,
          transform: `scale(${titulo})`,
          textShadow: "0 12px 40px rgba(0,0,0,0.6)",
        }}
      >
        Próspero
        <br />
        Ano Novo!
      </div>
      <div style={{ position: "relative", width: "100%", height: 320, marginTop: 40, overflow: "hidden" }}>
        {ano("2026", -troca * 320, 1 - troca)}
        {ano("2027", (1 - troca) * 320, troca, 0.85 + 0.15 * pulo)}
      </div>
      <div
        style={{
          marginTop: 30,
          fontFamily: fonte,
          fontSize: 56,
          fontWeight: 600,
          lineHeight: 1.3,
          textAlign: "center",
          color: cor.branco,
          opacity: sub,
          transform: `translateY(${(1 - sub) * 30}px)`,
        }}
      >
        Muita saúde, paz
        <br />e sucesso para todos!
      </div>
    </AbsoluteFill>
  );
};

const CenaFinal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacidade = interpolate(frame, [0, 12], [0, 1], clamp);
  const s = spring({ frame, fps, config: { damping: 12 } });
  const item = (i: number) => interpolate(frame, [20 + i * 8, 36 + i * 8], [0, 1], clamp);
  // Zoom final: o texto some e a logo cresce até o centro da tela.
  const zoom = interpolate(frame, [100, 128], [0, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  const respira = interpolate(frame, [128, 170], [0, 0.04], clamp);
  const brilho = interpolate(frame, [118, 128, 150], [0, 1, 0.35], clamp);
  const contatos = ["📞 (24) 97401-3219", "📞 (24) 99250-6766", "srcargo.com.br"];
  return (
    <AbsoluteFill
      style={{ alignItems: "center", justifyContent: "center", opacity: opacidade, paddingTop: 40 }}
    >
      <div
        style={{
          transform: `translateY(${zoom * 300}px) scale(${s * (1 + zoom * 0.4 + respira)})`,
          filter: `drop-shadow(0 0 ${brilho * 70}px ${cor.laranja})`,
          zIndex: 2,
        }}
      >
        <Logo largura={560} />
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          opacity: 1 - zoom,
          transform: `translateY(${zoom * 120}px)`,
        }}
      >
      <div
        style={{
          marginTop: 80,
          fontFamily: fonte,
          fontWeight: 900,
          fontStyle: "italic",
          fontSize: 104,
          color: cor.branco,
          opacity: item(0),
          transform: `translateY(${(1 - item(0)) * 40}px)`,
        }}
      >
        Boas Festas
      </div>
      <div
        style={{
          fontFamily: fonte,
          fontWeight: 800,
          fontStyle: "italic",
          fontSize: 64,
          color: cor.laranja,
          opacity: item(0),
        }}
      >
        e Próspero 2027!
      </div>
      <div
        style={{
          width: 520 * item(1),
          height: 8,
          borderRadius: 4,
          background: cor.laranja,
          margin: "34px 0 44px",
        }}
      />
      {contatos.map((c, i) => (
        <div
          key={c}
          style={{
            fontFamily: fonte,
            fontWeight: 700,
            fontSize: 58,
            lineHeight: 1.5,
            color: i === 2 ? cor.laranja : cor.branco,
            opacity: item(i + 2),
            transform: `translateY(${(1 - item(i + 2)) * 30}px)`,
          }}
        >
          {c}
        </div>
      ))}
      </div>
    </AbsoluteFill>
  );
};

export const SrCargoNatal: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: cor.noite }}>
      <Fundo />
      <Sequence durationInFrames={110}>
        <CenaAbertura />
      </Sequence>
      <Sequence from={100} durationInFrames={180}>
        <CenaFelizNatal />
      </Sequence>
      <Sequence from={270} durationInFrames={165}>
        <CenaMensagem />
      </Sequence>
      <Sequence from={425} durationInFrames={150}>
        <CenaAnoNovo />
      </Sequence>
      <Sequence from={565}>
        <CenaFinal />
      </Sequence>
      <Neve />
      <Luzes />
      <Audio
        src={staticFile("natal-jingle.wav")}
        volume={(f) => interpolate(f, [695, 735], [1, 0], clamp)}
      />
    </AbsoluteFill>
  );
};
