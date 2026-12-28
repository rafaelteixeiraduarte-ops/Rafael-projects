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

// Vinheta 4: blocos vermelhos cobrem a tela, mostram a logo branca e
// depois se desmancham em diagonal, revelando a logo vermelha (6 s).

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Faixas de texto gigante rolando no fundo.
const FaixaTexto: React.FC<{ y: number; tamanho: number; direcao: number; opacidade: number }> = ({
  y,
  tamanho,
  direcao,
  opacidade,
}) => {
  const frame = useCurrentFrame();
  const x = ((frame * 3 * direcao) % (tamanho * 4.2)) - tamanho * 4.2;
  return (
    <div
      style={{
        position: "absolute",
        top: y,
        left: x,
        whiteSpace: "nowrap",
        fontFamily: fonte,
        fontWeight: 900,
        fontSize: tamanho,
        lineHeight: 1,
        color: "transparent",
        WebkitTextStroke: `2px rgba(161,31,36,0.16)`,
        opacity: opacidade,
      }}
    >
      {"TACHI-S  ".repeat(12)}
    </div>
  );
};

export const LogoBlocos: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const vertical = height > width;

  const colunas = vertical ? 6 : 10;
  const lado = width / colunas;
  const linhas = Math.ceil(height / lado);
  const sobraY = (linhas * lado - height) / 2;

  const larguraLogo = Math.min(width * (vertical ? 0.84 : 0.6), 1200);
  const alt = larguraLogo / LOGO_PROPORCAO;
  const lx = width / 2 - larguraLogo / 2;
  const ly = height / 2 - alt / 2 - (vertical ? 20 : 0);

  const maxDist = Math.hypot(colunas / 2, linhas / 2);

  // Logo branca "pulsa" enquanto está sobre os blocos.
  const logoBranca = spring({ frame: frame - 30, fps, config: { damping: 12 } });

  // Fundo com texto rolando aparece depois que os blocos saem.
  const fundoTexto = interpolate(frame, [95, 125], [0, 1], clamp);
  const linhaFinal = spring({ frame: frame - 118, fps, config: { damping: 200 } });

  const blocos = [];
  for (let l = 0; l < linhas; l++) {
    for (let c = 0; c < colunas; c++) {
      const x = c * lado;
      const y = l * lado - sobraY;
      // Entrada: do centro para fora.
      const dist = Math.hypot(c + 0.5 - colunas / 2, l + 0.5 - linhas / 2) / maxDist;
      const entra = spring({
        frame: frame - dist * 22,
        fps,
        config: { damping: 14, stiffness: 120 },
      });
      // Saída: em diagonal, do canto de cima à esquerda.
      const ordem = (c / colunas + l / linhas) / 2;
      const sai = interpolate(frame, [78 + ordem * 26, 92 + ordem * 26], [0, 1], {
        ...clamp,
        easing: Easing.in(Easing.cubic),
      });
      const escala = entra * (1 - sai);
      if (escala <= 0.001) continue;
      blocos.push(
        <div
          key={`${l}-${c}`}
          style={{
            position: "absolute",
            left: x,
            top: y,
            width: lado + 1,
            height: lado + 1,
            overflow: "hidden",
            background: (l + c) % 2 === 0 ? cores.principal : "#951C21",
            transform: `scale(${escala}) rotate(${sai * 90}deg)`,
          }}
        >
          {/* Pedaço da logo branca que cabe neste bloco */}
          <div
            style={{
              position: "absolute",
              left: lx - x,
              top: ly - y,
              transform: `scale(${logoBranca})`,
              transformOrigin: `${width / 2 - lx}px ${alt / 2}px`,
            }}
          >
            <LogoPintada largura={larguraLogo} cor="#FFFFFF" />
          </div>
        </div>
      );
    }
  }

  const tamanhoTexto = vertical ? 220 : 240;

  return (
    <AbsoluteFill style={{ background: "#FFFFFF", overflow: "hidden" }}>
      {/* Texto gigante no fundo */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <FaixaTexto
          key={i}
          y={i * tamanhoTexto * 1.05 - tamanhoTexto * 0.3}
          tamanho={tamanhoTexto}
          direcao={i % 2 === 0 ? 1 : -1}
          opacidade={fundoTexto}
        />
      ))}

      {/* Logo vermelha (aparece por baixo dos blocos) */}
      <div style={{ position: "absolute", left: lx, top: ly }}>
        <LogoPintada largura={larguraLogo} cor={cores.principal} />
      </div>

      {/* Linha embaixo da logo no final */}
      <div
        style={{
          position: "absolute",
          left: width / 2 - (larguraLogo * linhaFinal) / 2,
          top: ly + alt + (vertical ? 60 : 44),
          width: larguraLogo * linhaFinal,
          height: 8,
          background: cores.texto,
        }}
      />

      {blocos}

      <Audio src={staticFile("tachis-blocos-som.wav")} />
    </AbsoluteFill>
  );
};
