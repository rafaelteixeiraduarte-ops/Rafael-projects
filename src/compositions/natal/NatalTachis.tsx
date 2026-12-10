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

// Vídeo de Feliz Natal para os colegas da Tachi-S (9:16, 22,5 s).
// Usa só a abertura dos dois clipes do Pinterest (o botão "Natal" sendo apertado).

const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

const fonte = "Inter, 'Helvetica Neue', Arial, sans-serif";
const fonteTitulo = "'Liberation Serif', 'DejaVu Serif', Georgia, serif";
const dourado = "#F3C969";

// Duração das cenas (em quadros, 30 por segundo)
export const CENA1 = 195; // Papai Noel aperta o botão (6,5 s)
export const CENA2 = 180; // "Modo Natal ativado" sobre o teclado (6 s)
export const CENA3 = 300; // Mensagem da Tachi-S (10 s)
export const DURACAO_NATAL = CENA1 + CENA2 + CENA3;

// ---------- Neve caindo ----------

const Neve: React.FC<{ quantidade?: number }> = ({ quantidade = 70 }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {new Array(quantidade).fill(0).map((_, i) => {
        const tamanho = 4 + random(`t${i}`) * 12;
        const velocidade = 1.5 + random(`v${i}`) * 3;
        const xBase = random(`x${i}`) * width;
        const y =
          ((random(`y${i}`) * (height + 100) + frame * velocidade) %
            (height + 100)) -
          50;
        const x = xBase + Math.sin(frame / 25 + i) * 25;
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
              background: "white",
              opacity: 0.35 + random(`o${i}`) * 0.55,
              filter: tamanho > 11 ? "blur(1.5px)" : undefined,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- Cena 1: Papai Noel aperta "Natal" ----------

const CenaBotao: React.FC = () => {
  const frame = useCurrentFrame();
  const flash = interpolate(frame, [CENA1 - 10, CENA1], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <OffthreadVideo
        src={staticFile("natal-papai-noel.mp4")}
        muted
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
      <AbsoluteFill style={{ backgroundColor: "white", opacity: flash }} />
    </AbsoluteFill>
  );
};

// ---------- Cena 2: "Modo Natal ativado" ----------

const CenaAtivado: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const flashEntrada = interpolate(frame, [0, 12], [1, 0], clamp);
  const flashSaida = interpolate(frame, [CENA2 - 12, CENA2], [0, 1], clamp);

  const modo = spring({ frame: frame - 6, fps, config: { damping: 14 } });
  const natal = spring({ frame: frame - 14, fps, config: { damping: 10 } });
  const ativado = spring({ frame: frame - 30, fps, config: { damping: 14 } });
  const barra = interpolate(frame, [36, 150], [0, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  const porcentagem = Math.round(barra * 100);

  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <OffthreadVideo
        src={staticFile("natal-teclado.mp4")}
        muted
        trimBefore={6}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
      {/* escurece o topo para o texto ficar legível */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(20,0,0,0.85) 0%, rgba(20,0,0,0.55) 45%, rgba(0,0,0,0) 70%)",
        }}
      />
      <AbsoluteFill
        style={{
          alignItems: "center",
          paddingTop: 260,
          fontFamily: fonte,
          color: "white",
        }}
      >
        <div
          style={{
            fontSize: 70,
            fontWeight: 300,
            letterSpacing: 18,
            opacity: modo,
            transform: `translateY(${(1 - modo) * -40}px)`,
          }}
        >
          MODO
        </div>
        <div
          style={{
            fontFamily: fonteTitulo,
            fontStyle: "italic",
            fontWeight: 700,
            fontSize: 230,
            lineHeight: 1,
            color: dourado,
            textShadow: "0 0 40px rgba(243,201,105,0.6)",
            transform: `scale(${0.5 + natal * 0.5})`,
            opacity: Math.min(1, natal * 1.5),
          }}
        >
          Natal
        </div>
        <div
          style={{
            fontSize: 64,
            fontWeight: 500,
            letterSpacing: 10,
            marginTop: 10,
            opacity: ativado,
          }}
        >
          ativado
        </div>
        {/* barra listrada de bengala doce */}
        <div
          style={{
            marginTop: 50,
            width: 760,
            height: 34,
            borderRadius: 17,
            background: "rgba(255,255,255,0.25)",
            overflow: "hidden",
            opacity: ativado,
          }}
        >
          <div
            style={{
              width: `${barra * 100}%`,
              height: "100%",
              background: `repeating-linear-gradient(-45deg, ${cores.principal} 0 22px, white 22px 44px)`,
              backgroundPosition: `${frame * 2}px 0`,
            }}
          />
        </div>
        <div
          style={{
            marginTop: 18,
            fontSize: 44,
            fontWeight: 700,
            fontVariantNumeric: "tabular-nums",
            opacity: ativado,
          }}
        >
          {porcentagem}%
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: "white", opacity: flashEntrada }} />
      <AbsoluteFill style={{ backgroundColor: "white", opacity: flashSaida }} />
    </AbsoluteFill>
  );
};

// ---------- Cena 3: Mensagem da Tachi-S ----------

const Linha: React.FC<{
  inicio: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ inicio, children, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - inicio, fps, config: { damping: 16 } });
  return (
    <div
      style={{
        opacity: s,
        transform: `translateY(${(1 - s) * 50}px)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

const CenaMensagem: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const flash = interpolate(frame, [0, 14], [1, 0], clamp);
  const fimTela = interpolate(frame, [CENA3 - 20, CENA3], [0, 1], clamp);
  const logo = spring({ frame: frame - 8, fps, config: { damping: 12 } });
  const titulo = spring({ frame: frame - 30, fps, config: { damping: 9 } });
  const brilho = interpolate(frame, [40, 80], [-40, 140], clamp);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 40%, #C8282E 0%, ${cores.principal} 40%, #4A0A0D 100%)`,
        fontFamily: fonte,
        color: "white",
      }}
    >
      <Neve />
      <AbsoluteFill
        style={{ alignItems: "center", paddingTop: 240, textAlign: "center" }}
      >
        {/* logo num cartão branco */}
        <div
          style={{
            background: "white",
            borderRadius: 28,
            padding: "34px 56px",
            boxShadow: "0 20px 60px rgba(0,0,0,0.35)",
            position: "relative",
            overflow: "hidden",
            transform: `scale(${0.6 + logo * 0.4})`,
            opacity: Math.min(1, logo * 1.5),
          }}
        >
          <Img src={staticFile(ARQUIVO_LOGO)} style={{ width: 620 }} />
          <div
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: `${brilho}%`,
              width: 110,
              background:
                "linear-gradient(90deg, transparent, rgba(255,255,255,0.8), transparent)",
              transform: "skewX(-20deg)",
            }}
          />
        </div>

        <div
          style={{
            marginTop: 120,
            fontFamily: fonteTitulo,
            fontStyle: "italic",
            fontWeight: 700,
            fontSize: 190,
            lineHeight: 1.0,
            color: dourado,
            textShadow: "0 6px 30px rgba(0,0,0,0.35)",
            transform: `scale(${0.4 + titulo * 0.6})`,
            opacity: Math.min(1, titulo * 1.5),
          }}
        >
          Feliz
          <br />
          Natal!
        </div>

        <div style={{ marginTop: 70, padding: "0 90px" }}>
          <Linha inicio={70} style={{ fontSize: 62, fontWeight: 600, lineHeight: 1.3 }}>
            A todos os colegas da{" "}
            <span style={{ whiteSpace: "nowrap" }}>Tachi-S,</span>
          </Linha>
          <Linha
            inicio={95}
            style={{ fontSize: 54, fontWeight: 400, lineHeight: 1.35, marginTop: 18 }}
          >
            obrigado pela parceria e pelo trabalho em equipe em 2026.
          </Linha>
          <Linha
            inicio={140}
            style={{
              fontSize: 66,
              fontWeight: 800,
              lineHeight: 1.3,
              marginTop: 50,
              color: dourado,
            }}
          >
            Boas festas e um 2027
            <br />
            cheio de conquistas!
          </Linha>
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: "white", opacity: flash }} />
      <AbsoluteFill style={{ backgroundColor: "black", opacity: fimTela }} />
    </AbsoluteFill>
  );
};

// ---------- Vídeo completo ----------

export const NatalTachis: React.FC = () => {
  // Trilha: o áudio original do clipe do Papai Noel, com fade no final.
  const volume = (f: number) =>
    interpolate(f, [DURACAO_NATAL - 45, DURACAO_NATAL], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <Audio src={staticFile("natal-papai-noel.mp4")} volume={volume} />
      <Sequence durationInFrames={CENA1}>
        <CenaBotao />
      </Sequence>
      <Sequence from={CENA1} durationInFrames={CENA2}>
        <CenaAtivado />
      </Sequence>
      <Sequence from={CENA1 + CENA2} durationInFrames={CENA3}>
        <CenaMensagem />
      </Sequence>
    </AbsoluteFill>
  );
};
