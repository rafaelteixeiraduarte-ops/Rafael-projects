import { AbsoluteFill, Img, staticFile } from "remotion";
import { ARQUIVO_LOGO, cores, fonte } from "./marca";

// Capa (imagem parada) do vídeo Tachi-S, 1920x1080.
export const CapaTachis: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: cores.fundo, fontFamily: fonte }}>
      {/* faixa vermelha inclinada, atrás da foto */}
      <AbsoluteFill
        style={{
          background: cores.principal,
          clipPath: "polygon(1080px 0, 100% 0, 100% 100%, 860px 100%)",
        }}
      />
      <AbsoluteFill style={{ clipPath: "polygon(1112px 0, 100% 0, 100% 100%, 892px 100%)" }}>
        <Img
          src={staticFile("banco-interior.jpg")}
          style={{ position: "absolute", left: 800, top: 0, width: 1440, height: 1080 }}
        />
      </AbsoluteFill>

      <Img
        src={staticFile(ARQUIVO_LOGO)}
        style={{ position: "absolute", left: 90, top: 100, width: 620 }}
      />
      <div
        style={{
          position: "absolute",
          left: 100,
          top: 400,
          fontSize: 126,
          fontWeight: 900,
          lineHeight: 1.08,
          letterSpacing: -3,
          color: cores.texto,
        }}
      >
        Conforto,
        <br />
        segurança
        <br />e qualidade
      </div>
      <div
        style={{
          position: "absolute",
          left: 104,
          top: 880,
          fontSize: 48,
          fontWeight: 700,
          lineHeight: 1.25,
          color: cores.principal,
        }}
      >
        Assentos automotivos
        <br />
        desde 1954
      </div>
    </AbsoluteFill>
  );
};
