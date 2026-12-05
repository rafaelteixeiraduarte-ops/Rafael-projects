import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { cores, fonte } from "./marca";

// Vinheta animada da logo Tachi-S (8 s).
// Funciona em 16:9 e 9:16: tudo é calculado a partir da largura/altura.

const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

const escuro = "#140506";

// Proporções das peças recortadas da logo original (1764 x 459):
// símbolo 334 x 395 e texto 1296 x 395, separados por 70 px.
const SIMB_L = 334;
const TEXTO_L = 1296;
const VAO = 70;
const ALT = 395;
const TOTAL_L = SIMB_L + VAO + TEXTO_L;

// Pedaços do texto (em px do recorte) que sobem um por um.
const pedacos = [
  [0, 662],
  [662, 906],
  [906, 1015],
  [1015, 1296],
];

// Faixas diagonais da abertura.
const Faixas: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const diag = Math.hypot(width, height);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {[0, 1, 2, 3, 4].map((i) => {
        const inicio = i * 3;
        const x = interpolate(frame, [inicio, inicio + 32], [-0.8, 0.8], {
          ...clamp,
          easing: Easing.inOut(Easing.cubic),
        });
        const grossura = [60, 18, 140, 30, 8][i];
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: width / 2 + x * width * 1.3 + (i - 2) * 90 - grossura / 2,
              top: height / 2 - diag,
              width: grossura,
              height: diag * 2,
              background: i % 2 === 0 ? cores.principal : "#E23A40",
              transform: "rotate(28deg)",
              opacity: i === 4 ? 0.8 : 1,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// Anel que se expande quando o símbolo "bate" na tela.
const Onda: React.FC<{ inicio: number; cor: string; atraso?: number }> = ({
  inicio,
  cor,
  atraso = 0,
}) => {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();
  const t = interpolate(frame, [inicio + atraso, inicio + atraso + 28], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  if (t <= 0 || t >= 1) return null;
  const tamanho = t * width * 0.55;
  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        width: tamanho,
        height: tamanho,
        marginLeft: -tamanho / 2,
        marginTop: -tamanho / 2,
        borderRadius: "50%",
        border: `${interpolate(t, [0, 1], [26, 1])}px solid ${cor}`,
        opacity: 1 - t,
      }}
    />
  );
};

export const LogoMotion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const vertical = height > width;

  // Tamanho final da logo inteira.
  const larguraLogo = Math.min(width * (vertical ? 0.84 : 0.62), 1250);
  const esc = larguraLogo / TOTAL_L;
  const simbL = SIMB_L * esc;
  const textoL = TEXTO_L * esc;
  const alt = ALT * esc;

  // 1) Círculo vermelho cobre a tela escura.
  const raio = Math.hypot(width, height) / 2;
  const circVermelho = interpolate(frame, [16, 40], [0, raio], {
    ...clamp,
    easing: Easing.in(Easing.cubic),
  });

  // 2) Símbolo entra girando e "bate".
  const entra = spring({ frame: frame - 38, fps, config: { damping: 11, mass: 0.9 } });
  const giro = interpolate(entra, [0, 1], [-220, 0]);
  const tamanhoSimbolo = interpolate(entra, [0, 1], [0, 1.9]);

  // 3) Fundo vira branco num círculo que nasce do símbolo.
  const circBranco = interpolate(frame, [80, 104], [0, raio], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  const vermelhoNoSimbolo = interpolate(frame, [86, 100], [0, 1], clamp);

  // 4) Símbolo encolhe e vai para a esquerda, abrindo espaço pro texto.
  const anda = spring({ frame: frame - 98, fps, config: { damping: 16 } });
  const escalaSimbolo = interpolate(anda, [0, 1], [tamanhoSimbolo, 1]);
  const xSimbolo = interpolate(anda, [0, 1], [0, -(larguraLogo / 2 - simbL / 2)]);

  // Leve zoom contínuo no final, para não ficar parado.
  const zoom = interpolate(frame, [100, 240], [1, 1.06], clamp);

  // 6) Brilho que passa por cima da logo.
  const brilho = interpolate(frame, [168, 196], [-0.4, 1.4], {
    ...clamp,
    easing: Easing.inOut(Easing.quad),
  });

  // Saída: fade para branco limpo nos últimos quadros não é necessário;
  // a logo fica parada no fim para servir de encerramento.

  // 5) Frase embaixo.
  const linha = interpolate(frame, [140, 166], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const frase = spring({ frame: frame - 150, fps, config: { damping: 200 } });

  const tamanhoFrase = vertical ? 46 : 40;

  return (
    <AbsoluteFill style={{ background: escuro, overflow: "hidden" }}>
      <Faixas />

      {/* Círculo vermelho */}
      <div
        style={{
          position: "absolute",
          left: width / 2 - circVermelho,
          top: height / 2 - circVermelho,
          width: circVermelho * 2,
          height: circVermelho * 2,
          borderRadius: "50%",
          background: `radial-gradient(circle, #C0262C 0%, ${cores.principal} 55%, #6E1216 100%)`,
        }}
      />

      {/* Círculo branco */}
      <div
        style={{
          position: "absolute",
          left: width / 2 - circBranco,
          top: height / 2 - circBranco,
          width: circBranco * 2,
          height: circBranco * 2,
          borderRadius: "50%",
          background: `radial-gradient(circle, #FFFFFF 0%, #FFFFFF 50%, ${cores.fundo} 100%)`,
        }}
      />

      <Onda inicio={44} cor="#FFFFFF" />
      <Onda inicio={44} cor="#FFFFFF" atraso={6} />
      <Onda inicio={98} cor={cores.principal} />

      {/* Logo */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          transform: `scale(${zoom}) translateY(${vertical ? -40 : -20}px)`,
        }}
      >
        <div style={{ position: "relative", width: larguraLogo, height: alt }}>
          {/* Símbolo: versão branca por baixo, vermelha por cima */}
          <div
            style={{
              position: "absolute",
              left: larguraLogo / 2 - simbL / 2,
              top: 0,
              width: simbL,
              height: alt,
              transform: `translateX(${xSimbolo}px) scale(${escalaSimbolo}) rotate(${giro}deg)`,
            }}
          >
            <Img
              src={staticFile("tachis-simbolo.png")}
              style={{
                position: "absolute",
                width: "100%",
                height: "100%",
                filter: "brightness(0) invert(1)",
                opacity: 1 - vermelhoNoSimbolo,
              }}
            />
            <Img
              src={staticFile("tachis-simbolo.png")}
              style={{
                position: "absolute",
                width: "100%",
                height: "100%",
                opacity: vermelhoNoSimbolo,
              }}
            />
          </div>

          {/* Texto TACHI-S, pedaço por pedaço */}
          {pedacos.map(([de, ate], i) => {
            const sobe = spring({
              frame: frame - 108 - i * 5,
              fps,
              config: { damping: 14, stiffness: 140 },
            });
            const y = interpolate(sobe, [0, 1], [alt * 1.1, 0]);
            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: (SIMB_L + VAO + de) * esc,
                  top: 0,
                  width: (ate - de) * esc,
                  height: alt,
                  overflow: "hidden",
                }}
              >
                <Img
                  src={staticFile("tachis-texto.png")}
                  style={{
                    position: "absolute",
                    left: -de * esc,
                    top: y,
                    width: textoL,
                    height: alt,
                  }}
                />
              </div>
            );
          })}

          {/* Brilho recortado no formato da logo */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              WebkitMaskImage: `url(${staticFile("tachis-logo-sem-margem.png")})`,
              WebkitMaskSize: "100% 100%",
              maskImage: `url(${staticFile("tachis-logo-sem-margem.png")})`,
              maskSize: "100% 100%",
              background: `linear-gradient(105deg, transparent ${
                brilho * 100 - 12
              }%, rgba(255,255,255,0.85) ${brilho * 100}%, transparent ${
                brilho * 100 + 12
              }%)`,
            }}
          />

          {/* Linha e frase */}
          <div
            style={{
              position: "absolute",
              top: alt + (vertical ? 70 : 50),
              left: 0,
              width: larguraLogo,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <div
              style={{
                width: larguraLogo * linha,
                height: 5,
                borderRadius: 3,
                background: cores.principal,
              }}
            />
            <div
              style={{
                marginTop: vertical ? 34 : 26,
                fontFamily: fonte,
                fontSize: tamanhoFrase,
                fontWeight: 500,
                letterSpacing: vertical ? 6 : 10,
                textTransform: "uppercase",
                color: cores.texto,
                opacity: frase,
                transform: `translateY(${interpolate(frase, [0, 1], [30, 0])}px)`,
                textAlign: "center",
                whiteSpace: vertical ? "normal" : "nowrap",
              }}
            >
              Tecnologia em assentos automotivos
            </div>
          </div>
        </div>
      </AbsoluteFill>

      <Audio src={staticFile("tachis-logo-som.wav")} />
    </AbsoluteFill>
  );
};
