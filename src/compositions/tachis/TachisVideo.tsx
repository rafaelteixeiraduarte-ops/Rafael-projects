import {
  AbsoluteFill,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  Easing,
  Audio,
} from "remotion";
import { Legendas } from "./Legendas";
import { CenaMapa } from "./CenaMapa";
import { CenaMundo } from "./CenaMundo";
import { CenaClientes } from "./CenaClientes";
import { ARQUIVO_LOGO, TEM_LOGO, cores, fonte } from "./marca";

const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

// ---------- Peças reutilizáveis ----------

const Fundo: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  // Linhas de velocidade que atravessam a tela o tempo todo.
  const linhas = new Array(14).fill(0).map((_, i) => {
    const y = ((i * 137) % 100) / 100;
    const velocidade = 18 + ((i * 53) % 30);
    const comprimento = 200 + ((i * 97) % 500);
    const x =
      ((frame * velocidade + i * 400) % (width + comprimento * 2)) -
      comprimento;
    return { y: y * height, x, comprimento, opacidade: 0.06 + (i % 4) * 0.04 };
  });
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 45%, ${cores.fundoClaro} 0%, ${cores.fundo} 70%)`,
      }}
    >
      {linhas.map((l, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: l.y,
            left: l.x,
            width: l.comprimento,
            height: 3,
            borderRadius: 2,
            background: `linear-gradient(90deg, transparent, ${
              i % 5 === 0 ? cores.destaque : cores.principal
            })`,
            opacity: l.opacidade * 1.6,
          }}
        />
      ))}
    </AbsoluteFill>
  );
};

const Marca: React.FC<{ tamanho: number }> = ({ tamanho }) => {
  if (TEM_LOGO) {
    return (
      <Img
        src={staticFile(ARQUIVO_LOGO)}
        style={{ height: tamanho * 1.1, objectFit: "contain" }}
      />
    );
  }
  return (
    <div
      style={{
        fontFamily: fonte,
        fontWeight: 900,
        fontSize: tamanho,
        letterSpacing: tamanho * 0.06,
        color: cores.texto,
        fontStyle: "italic",
      }}
    >
      TACHI-S
    </div>
  );
};

// Faz a cena entrar e sair suavemente.
const useEntradaSaida = (duracao: number) => {
  const frame = useCurrentFrame();
  return interpolate(frame, [0, 8, duracao - 8, duracao], [0, 1, 1, 0], clamp);
};

// ---------- Cena 1: abertura com a marca (0 a 3,5 s) ----------

const CenaAbertura: React.FC<{ duracao: number }> = ({ duracao }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacidade = useEntradaSaida(duracao);

  const flash = interpolate(frame, [12, 16, 26], [0, 0.9, 0], clamp);
  const escala = spring({ frame: frame - 12, fps, config: { damping: 12 } });
  const brilho = interpolate(frame, [22, 55], [-30, 130], clamp);
  const barra = interpolate(frame, [30, 60], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{ justifyContent: "center", alignItems: "center", opacity: opacidade }}
    >
      <div
        style={{
          position: "relative",
          transform: `scale(${0.6 + escala * 0.4})`,
          opacity: Math.min(1, escala * 1.5),
          overflow: "hidden",
          padding: "10px 40px",
        }}
      >
        <Marca tamanho={190} />
        {/* faixa de brilho passando por cima da marca */}
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: `${brilho}%`,
            width: 120,
            background:
              "linear-gradient(90deg, transparent, rgba(255,255,255,0.7), transparent)",
            transform: "skewX(-20deg)",
          }}
        />
      </div>
      <div
        style={{
          marginTop: 30,
          height: 8,
          width: 700 * barra,
          background: `linear-gradient(90deg, ${cores.principal}, ${cores.destaque})`,
          borderRadius: 4,
        }}
      />
      <AbsoluteFill style={{ backgroundColor: cores.principal, opacity: flash }} />
    </AbsoluteFill>
  );
};

// ---------- Cena 2: desde 1954 (3,5 a 7 s) ----------

const CenaHistoria: React.FC<{ duracao: number }> = ({ duracao }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacidade = useEntradaSaida(duracao);

  const ano = Math.round(
    interpolate(frame, [5, 45], [1900, 1954], {
      ...clamp,
      easing: Easing.out(Easing.cubic),
    }),
  );
  const desde = spring({ frame, fps, config: { damping: 15 } });
  const legenda = spring({ frame: frame - 45, fps, config: { damping: 15 } });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        fontFamily: fonte,
        opacity: opacidade,
      }}
    >
      <div
        style={{
          color: cores.textoSuave,
          fontSize: 60,
          fontWeight: 600,
          letterSpacing: 20,
          transform: `translateY(${(1 - desde) * -40}px)`,
          opacity: desde,
        }}
      >
        DESDE
      </div>
      <div
        style={{
          fontSize: 300,
          fontWeight: 900,
          lineHeight: 1,
          fontVariantNumeric: "tabular-nums",
          color: cores.principal,
          textShadow: "0 12px 40px rgba(161,31,36,0.25)",
        }}
      >
        {ano}
      </div>
      <div
        style={{
          marginTop: 20,
          color: cores.texto,
          fontSize: 56,
          fontWeight: 700,
          opacity: legenda,
          transform: `translateY(${(1 - legenda) * 30}px)`,
        }}
      >
        Mais de <span style={{ color: cores.destaque }}>70 anos</span> fabricando assentos
      </div>
    </AbsoluteFill>
  );
};

// ---------- Cena 3: o banco sendo desenhado (7 a 11 s) ----------

const CenaAssento: React.FC<{ duracao: number }> = ({ duracao }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacidade = useEntradaSaida(duracao);

  const desenho = interpolate(frame, [0, 50], [1, 0], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  const preenchimento = interpolate(frame, [40, 60], [0, 0.35], clamp);
  // depois do desenho, aparece a foto real do banco
  const foto = interpolate(frame, [48, 62], [0, 1], clamp);
  const zoomFoto = interpolate(frame, [48, 120], [1.15, 1.3], clamp);
  const palavras = ["CONFORTO", "SEGURANÇA", "QUALIDADE"];

  // Banco de carro genérico desenhado com linhas.
  const encosto =
    "M 190 60 C 230 50 262 64 258 104 L 236 300 C 233 322 218 334 196 334 L 150 334 C 132 334 124 320 128 302 L 152 104 C 156 78 168 64 190 60 Z";
  const cabeca =
    "M 196 6 C 232 4 248 22 244 44 C 241 60 226 66 206 66 C 182 66 168 56 170 36 C 172 18 180 8 196 6 Z";
  const assento =
    "M 126 320 C 120 300 132 290 154 290 L 360 296 C 386 297 398 312 394 334 L 390 352 C 386 370 372 378 350 378 L 150 378 C 130 378 120 366 122 348 Z";
  const trilho = "M 150 396 L 380 396 M 180 378 L 180 396 M 350 378 L 350 396";

  const pathStyle = (comprimento: number): React.CSSProperties => ({
    fill: cores.principal,
    fillOpacity: preenchimento,
    stroke: cores.texto,
    strokeWidth: 5,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeDasharray: comprimento,
    strokeDashoffset: comprimento * desenho,
  });

  return (
    <AbsoluteFill
      style={{
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        gap: 140,
        fontFamily: fonte,
        opacity: opacidade,
      }}
    >
      <div
        style={{
          position: "relative",
          width: 640,
          height: 520,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <svg width={520} height={520} viewBox="80 -10 340 420">
          <path d={cabeca} style={pathStyle(260)} />
          <path d={encosto} style={pathStyle(800)} />
          <path d={assento} style={pathStyle(760)} />
          <path
            d={trilho}
            style={{ ...pathStyle(400), fill: "none", stroke: cores.principal }}
          />
        </svg>
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: 28,
            overflow: "hidden",
            border: `6px solid ${cores.principal}`,
            boxShadow: "0 30px 70px rgba(60, 20, 20, 0.25)",
            opacity: foto,
            transform: `scale(${0.92 + foto * 0.08})`,
          }}
        >
          <Img
            src={staticFile("banco-interior.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "30% 60%",
              transform: `scale(${zoomFoto})`,
            }}
          />
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 30 }}>
        <div
          style={{
            color: cores.textoSuave,
            fontSize: 44,
            fontWeight: 600,
            opacity: interpolate(frame, [5, 20], [0, 1], clamp),
          }}
        >
          Assentos automotivos com
        </div>
        {palavras.map((p, i) => {
          const s = spring({ frame: frame - 20 - i * 12, fps, config: { damping: 14 } });
          return (
            <div
              key={p}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 24,
                transform: `translateX(${(1 - s) * 120}px)`,
                opacity: s,
              }}
            >
              <div
                style={{
                  width: 18,
                  height: 70,
                  background: i === 1 ? cores.destaque : cores.principal,
                  transform: "skewX(-15deg)",
                }}
              />
              <div style={{ color: cores.texto, fontSize: 96, fontWeight: 900 }}>{p}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ---------- Cena 4: presença global e fechamento (11 a 15 s) ----------

const CenaFinal: React.FC<{ duracao: number }> = ({ duracao }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entrada = interpolate(frame, [0, 8], [0, 1], clamp);
  const saida = interpolate(frame, [duracao - 12, duracao], [1, 0], clamp);
  const marca = spring({ frame: frame - 8, fps, config: { damping: 12 } });
  const brilho = interpolate(frame, [20, 50], [-30, 130], clamp);
  const linha = spring({ frame: frame - 22, fps, config: { damping: 16 } });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        fontFamily: fonte,
        opacity: entrada * saida,
      }}
    >
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          padding: "10px 40px",
          opacity: marca,
          transform: `scale(${0.7 + marca * 0.3})`,
        }}
      >
        <Marca tamanho={170} />
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: `${brilho}%`,
            width: 120,
            background:
              "linear-gradient(90deg, transparent, rgba(255,255,255,0.7), transparent)",
            transform: "skewX(-20deg)",
          }}
        />
      </div>
      <div
        style={{
          marginTop: 30,
          color: cores.textoSuave,
          fontSize: 38,
          letterSpacing: 8,
          opacity: linha,
          transform: `translateY(${(1 - linha) * 20}px)`,
        }}
      >
        ASSENTOS AUTOMOTIVOS · DESDE 1954
      </div>
    </AbsoluteFill>
  );
};

// ---------- Vídeo completo: 30 s a 30 fps ----------

export const TachisVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: cores.fundo }}>
      <Fundo />
      <Audio src={staticFile("tachis-trilha.wav")} volume={0.55} />
      <Audio src={staticFile("tachis-efeitos.wav")} volume={0.9} />
      <Sequence durationInFrames={105}>
        <CenaAbertura duracao={105} />
      </Sequence>
      <Sequence from={105} durationInFrames={105}>
        <CenaHistoria duracao={105} />
      </Sequence>
      <Sequence from={210} durationInFrames={120}>
        <CenaAssento duracao={120} />
      </Sequence>
      <Sequence from={330} durationInFrames={150}>
        <CenaMapa duracao={150} />
      </Sequence>
      <Sequence from={480} durationInFrames={150}>
        <CenaClientes duracao={150} />
      </Sequence>
      <Sequence from={630} durationInFrames={180}>
        <CenaMundo duracao={180} />
      </Sequence>
      <Sequence from={810} durationInFrames={90}>
        <CenaFinal duracao={90} />
      </Sequence>
      <Legendas />
    </AbsoluteFill>
  );
};
