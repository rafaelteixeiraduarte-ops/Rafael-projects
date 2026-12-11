import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  random,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ARQUIVO_LOGO, cores } from "../tachis/marca";

// Convite do Café Natalino da Tachi-S (9:16).
// Cena 1: Papai Noel pendura a bola de Natal; dentro dela aparece o convite.
// Cena 2: bolas de Natal ao fundo com data, horário e local.

const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

const fonte = "Inter, 'Helvetica Neue', Arial, sans-serif";
const fonteTitulo = "'Liberation Serif', 'DejaVu Serif', Georgia, serif";
const dourado = "#F3C969";

// ---- Informações do café (mude aqui se precisar) ----
const INFO = {
  dia: "16 de dezembro",
  semana: "quarta-feira",
  hora: "07:30",
  periodo: "da manhã",
  local: "2º andar",
  localDetalhe: "na nossa sala",
};

export const CENA_BOLA = 355; // duração do clipe do Papai Noel (11,8 s)
export const CENA_INFO = 300; // fundo de bolas de Natal (10 s)
export const DURACAO_CAFE = CENA_BOLA + CENA_INFO;

// Posição do miolo verde da bola, já na escala 1080x1920
const BOLA = { x: 539, y: 929, raio: 262 };
const BOLA_APARECE = 125; // quadro em que o miolo verde começa a aparecer

// ---------- Cena 1: a bola com o convite ----------

const ConteudoBola: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entra = spring({ frame: frame - BOLA_APARECE - 6, fps, config: { damping: 14 } });
  const logo = spring({ frame: frame - BOLA_APARECE - 14, fps, config: { damping: 14 } });
  const titulo = spring({ frame: frame - BOLA_APARECE - 26, fps, config: { damping: 11 } });
  const data = spring({ frame: frame - BOLA_APARECE - 48, fps, config: { damping: 12 } });
  const brilho = interpolate(frame, [BOLA_APARECE + 40, BOLA_APARECE + 85], [-50, 150], clamp);
  return (
    <div
      style={{
        position: "absolute",
        left: BOLA.x - BOLA.raio,
        top: BOLA.y - BOLA.raio,
        width: BOLA.raio * 2,
        height: BOLA.raio * 2,
        borderRadius: "50%",
        overflow: "hidden",
        background: `radial-gradient(circle at 40% 35%, #FFFFFF 0%, #FBF3E4 55%, #EAD9B8 100%)`,
        opacity: entra,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: fonte,
      }}
    >
      <Img
        src={staticFile(ARQUIVO_LOGO)}
        style={{
          width: 250,
          opacity: logo,
          transform: `translateY(${(1 - logo) * -20}px)`,
        }}
      />
      <div
        style={{
          marginTop: 14,
          fontFamily: fonteTitulo,
          fontStyle: "italic",
          fontWeight: 700,
          fontSize: 92,
          lineHeight: 0.95,
          color: cores.principal,
          textAlign: "center",
          transform: `scale(${0.5 + titulo * 0.5})`,
          opacity: Math.min(1, titulo * 1.5),
        }}
      >
        Café
        <br />
        Natalino
      </div>
      <div
        style={{
          marginTop: 16,
          padding: "6px 26px",
          borderRadius: 30,
          background: cores.principal,
          color: "white",
          fontSize: 38,
          fontWeight: 800,
          letterSpacing: 2,
          opacity: data,
          transform: `scale(${0.6 + data * 0.4})`,
        }}
      >
        16/12 · {INFO.hora}
      </div>
      {/* reflexo do vidro passando */}
      <div
        style={{
          position: "absolute",
          top: -40,
          bottom: -40,
          left: `${brilho}%`,
          width: 90,
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.75), transparent)",
          transform: "skewX(-20deg)",
        }}
      />
    </div>
  );
};

const CenaBola: React.FC = () => {
  const frame = useCurrentFrame();
  // No final a câmera entra na bola e a tela clareia.
  const zoom = interpolate(frame, [CENA_BOLA - 45, CENA_BOLA], [1, 2.6], {
    ...clamp,
    easing: Easing.in(Easing.cubic),
  });
  const flash = interpolate(frame, [CENA_BOLA - 12, CENA_BOLA], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <AbsoluteFill
        style={{
          transform: `scale(${zoom})`,
          transformOrigin: `${BOLA.x}px ${BOLA.y}px`,
        }}
      >
        <ConteudoBola />
        <OffthreadVideo
          src={staticFile("cafe-2-alpha.webm")}
          transparent
          muted
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: "white", opacity: flash }} />
    </AbsoluteFill>
  );
};

// ---------- Cena 2: data, horário e local ----------

const Brilhos: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {new Array(45).fill(0).map((_, i) => {
        const tamanho = 3 + random(`t${i}`) * 9;
        const velocidade = 1 + random(`v${i}`) * 2.2;
        const y =
          ((random(`y${i}`) * (height + 60) + frame * velocidade) % (height + 60)) - 30;
        const x = random(`x${i}`) * width + Math.sin(frame / 30 + i) * 20;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: tamanho,
              height: tamanho,
              borderRadius: "50%",
              background: i % 3 === 0 ? dourado : "white",
              opacity: 0.3 + random(`o${i}`) * 0.5,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

const Item: React.FC<{
  inicio: number;
  rotulo: string;
  valor: string;
  detalhe: string;
}> = ({ inicio, rotulo, valor, detalhe }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - inicio, fps, config: { damping: 15 } });
  return (
    <div
      style={{
        opacity: s,
        transform: `translateX(${(1 - s) * -60}px)`,
        marginTop: 42,
      }}
    >
      <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: 6, color: dourado }}>
        {rotulo}
      </div>
      <div
        style={{
          fontFamily: fonteTitulo,
          fontSize: 100,
          fontWeight: 700,
          lineHeight: 1.05,
          color: "white",
        }}
      >
        {valor}
      </div>
      <div style={{ fontSize: 40, color: "rgba(255,255,255,0.85)" }}>{detalhe}</div>
    </div>
  );
};

const CenaInfo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const flash = interpolate(frame, [0, 14], [1, 0], clamp);
  const fim = interpolate(frame, [CENA_INFO - 20, CENA_INFO], [0, 1], clamp);
  const logo = spring({ frame: frame - 6, fps, config: { damping: 13 } });
  const titulo = spring({ frame: frame - 16, fps, config: { damping: 11 } });
  const final = spring({ frame: frame - 150, fps, config: { damping: 9 } });

  return (
    <AbsoluteFill style={{ backgroundColor: "black", fontFamily: fonte }}>
      <OffthreadVideo
        src={staticFile("cafe-1.mp4")}
        muted
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
      {/* escurece para o texto ficar legível */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(40,0,4,0.35) 0%, rgba(40,0,4,0.7) 35%, rgba(30,0,3,0.85) 100%)",
        }}
      />
      <Brilhos />
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 290 }}>
        <div
          style={{
            background: "white",
            borderRadius: 24,
            padding: "22px 40px",
            boxShadow: "0 16px 50px rgba(0,0,0,0.4)",
            transform: `scale(${0.6 + logo * 0.4})`,
            opacity: Math.min(1, logo * 1.5),
          }}
        >
          <Img src={staticFile(ARQUIVO_LOGO)} style={{ width: 420 }} />
        </div>
        <div
          style={{
            marginTop: 34,
            fontFamily: fonteTitulo,
            fontStyle: "italic",
            fontWeight: 700,
            fontSize: 112,
            color: dourado,
            textShadow: "0 6px 30px rgba(0,0,0,0.5)",
            transform: `scale(${0.5 + titulo * 0.5})`,
            opacity: Math.min(1, titulo * 1.5),
          }}
        >
          Café Natalino
        </div>
        <div
          style={{
            width: 760,
            borderLeft: `6px solid ${dourado}`,
            paddingLeft: 44,
            marginTop: 10,
          }}
        >
          <Item inicio={40} rotulo="QUANDO" valor={INFO.dia} detalhe={INFO.semana} />
          <Item inicio={70} rotulo="HORÁRIO" valor={INFO.hora} detalhe={INFO.periodo} />
          <Item inicio={100} rotulo="ONDE" valor={INFO.local} detalhe={INFO.localDetalhe} />
        </div>
        <div
          style={{
            marginTop: 100,
            padding: "20px 56px",
            borderRadius: 60,
            background: cores.principal,
            border: `3px solid ${dourado}`,
            color: "white",
            fontSize: 58,
            fontWeight: 800,
            transform: `scale(${0.5 + final * 0.5})`,
            opacity: Math.min(1, final * 1.5),
          }}
        >
          Contamos com você! ☕
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: "white", opacity: flash }} />
      <AbsoluteFill style={{ backgroundColor: "black", opacity: fim }} />
    </AbsoluteFill>
  );
};

// ---------- Vídeo completo ----------

export const CafeNatalino: React.FC = () => {
  // Cada cena usa a música do próprio clipe, com uma troca suave entre elas.
  const volume1 = (f: number) =>
    interpolate(f, [CENA_BOLA - 20, CENA_BOLA + 10], [1, 0], clamp);
  const volume2 = (f: number) =>
    interpolate(f, [0, 15, CENA_INFO - 40, CENA_INFO], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <Sequence durationInFrames={CENA_BOLA + 10}>
        <Audio src={staticFile("cafe-2.mp4")} volume={volume1} />
      </Sequence>
      <Sequence from={CENA_BOLA}>
        <Audio src={staticFile("cafe-1.mp4")} volume={volume2} />
      </Sequence>
      <Sequence durationInFrames={CENA_BOLA}>
        <CenaBola />
      </Sequence>
      <Sequence from={CENA_BOLA} durationInFrames={CENA_INFO}>
        <CenaInfo />
      </Sequence>
    </AbsoluteFill>
  );
};
