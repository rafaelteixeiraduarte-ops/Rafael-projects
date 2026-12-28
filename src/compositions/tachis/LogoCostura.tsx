import {
  AbsoluteFill,
  Audio,
  Easing,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { LogoPintada, LOGO_PROPORCAO } from "./LogoPintada";
import { cores, fonte } from "./marca";

// Vinheta 3: "costura" de banco. Duas linhas de costura atravessam o couro
// vermelho perfurado e vão revelando a logo (6 s).

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const Costura: React.FC<{ y: number; progresso: number; largura: number }> = ({
  y,
  progresso,
  largura,
}) => {
  const comprimento = largura * 1.1 * progresso;
  const inicio = -largura * 0.05;
  return (
    <>
      {/* Vinco (sombra da costura no couro) */}
      <div
        style={{
          position: "absolute",
          left: inicio,
          top: y + 5,
          width: comprimento,
          height: 3,
          background: "rgba(40,0,2,0.45)",
        }}
      />
      {/* Pontos da linha */}
      <div
        style={{
          position: "absolute",
          left: inicio,
          top: y - 3,
          width: comprimento,
          height: 7,
          borderRadius: 4,
          background:
            "repeating-linear-gradient(90deg, #F6EDE6 0px, #F6EDE6 30px, transparent 30px, transparent 46px)",
          filter: "drop-shadow(0 2px 2px rgba(0,0,0,0.35))",
        }}
      />
      {/* Agulha: ponto brilhante na ponta */}
      {progresso > 0 && progresso < 1 && (
        <div
          style={{
            position: "absolute",
            left: inicio + comprimento - 10,
            top: y - 10,
            width: 20,
            height: 20,
            borderRadius: "50%",
            background: "#FFFFFF",
            boxShadow: "0 0 24px 8px rgba(255,255,255,0.8)",
          }}
        />
      )}
    </>
  );
};

export const LogoCostura: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const vertical = height > width;
  const larguraLogo = Math.min(width * (vertical ? 0.8 : 0.56), 1100);
  const alt = larguraLogo / LOGO_PROPORCAO;
  const folga = alt * (vertical ? 0.75 : 0.65);
  const cy = height / 2 - (vertical ? 30 : 10);

  // Câmera chegando perto do couro.
  const camera = interpolate(frame, [0, 60], [1.25, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });

  // As duas costuras andam da esquerda para a direita.
  const prog = (atraso: number) =>
    interpolate(frame, [8 + atraso, 72 + atraso], [0, 1], {
      ...clamp,
      easing: Easing.inOut(Easing.cubic),
    });
  const p1 = prog(0);
  const p2 = prog(6);

  // A logo é revelada junto com a agulha (posição da ponta na tela).
  const ponta = -width * 0.05 + width * 1.1 * ((p1 + p2) / 2);
  const esquerdaLogo = width / 2 - larguraLogo / 2;
  const revela = interpolate(ponta, [esquerdaLogo, esquerdaLogo + larguraLogo], [0, 1], clamp);

  // Painel acolchoado entre as costuras.
  const painel = interpolate(frame, [70, 92], [0, 1], clamp);

  // Pulo da logo quando termina.
  const pulo = spring({ frame: frame - 80, fps, config: { damping: 9, stiffness: 160 } });
  const escalaLogo = 1 + Math.sin(pulo * Math.PI) * 0.06;

  const texto = spring({ frame: frame - 100, fps, config: { damping: 200 } });

  // Brilho passando pelo couro no fim.
  const brilho = interpolate(frame, [118, 160], [-0.3, 1.3], clamp);

  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#5A0D10" }}>
      <AbsoluteFill style={{ transform: `scale(${camera})` }}>
        {/* Couro vermelho */}
        <AbsoluteFill
          style={{
            background: `radial-gradient(ellipse at 50% 40%, #B3262C 0%, ${cores.principal} 45%, #4E0B0E 100%)`,
          }}
        />
        {/* Furinhos do couro perfurado */}
        <AbsoluteFill
          style={{
            backgroundImage:
              "radial-gradient(rgba(30,0,2,0.55) 3px, transparent 3.5px), radial-gradient(rgba(30,0,2,0.55) 3px, transparent 3.5px)",
            backgroundSize: "34px 34px",
            backgroundPosition: "0 0, 17px 17px",
            opacity: interpolate(painel, [0, 1], [1, 0.75]),
          }}
        />

        {/* Painel acolchoado (faixa lisa entre as costuras) */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: cy - folga,
            width,
            height: folga * 2,
            background: `linear-gradient(180deg, #8E1B20 0%, #B4282E 50%, #8E1B20 100%)`,
            boxShadow: "inset 0 14px 22px rgba(0,0,0,0.35), inset 0 -14px 22px rgba(0,0,0,0.35)",
            opacity: painel,
          }}
        />

        <Costura y={cy - folga} progresso={p1} largura={width} />
        <Costura y={cy + folga} progresso={p2} largura={width} />

        {/* Logo branca */}
        <div
          style={{
            position: "absolute",
            left: esquerdaLogo,
            top: cy - alt / 2,
            clipPath: `inset(0 ${(1 - revela) * 100}% 0 0)`,
            transform: `scale(${escalaLogo})`,
            filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.35))",
          }}
        >
          <LogoPintada largura={larguraLogo} cor="#FFFFFF" />
        </div>

        {/* Brilho do couro */}
        <AbsoluteFill
          style={{
            background: `linear-gradient(110deg, transparent ${brilho * 100 - 15}%, rgba(255,255,255,0.16) ${
              brilho * 100
            }%, transparent ${brilho * 100 + 15}%)`,
          }}
        />
      </AbsoluteFill>

      {/* Frase */}
      <div
        style={{
          position: "absolute",
          top: cy + folga + (vertical ? 70 : 50),
          width: "100%",
          textAlign: "center",
          fontFamily: fonte,
          fontSize: vertical ? 50 : 40,
          fontWeight: 600,
          letterSpacing: vertical ? 10 : 14,
          color: "#F6EDE6",
          textTransform: "uppercase",
          opacity: texto,
          transform: `translateY(${interpolate(texto, [0, 1], [24, 0])}px)`,
        }}
      >
        Assentos automotivos
      </div>

      <Audio src={staticFile("tachis-costura-som.wav")} />
    </AbsoluteFill>
  );
};
