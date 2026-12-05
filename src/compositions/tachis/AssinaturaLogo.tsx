import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { ARQUIVO_LOGO, cores, fonte } from "./marca";

// Logo animado para assinatura de e-mail (vira GIF).
// O quadro 0 já mostra tudo completo: o Outlook do Windows só exibe o 1º quadro.
// Ciclo: parado -> brilho passa pelo logo -> linha vermelha corre -> volta ao início.

export const ASSINATURA_FRAMES = 90; // 3 s a 30 fps

const LARGURA_LOGO = 520;
const ALTURA_LOGO = (LARGURA_LOGO * 459) / 1764;

export const AssinaturaLogo: React.FC = () => {
  const frame = useCurrentFrame();
  const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

  // Brilho diagonal atravessando o logo (frames 15 a 45)
  const brilhoX = interpolate(frame, [15, 45], [-40, 140], clamp);

  // Linha vermelha: um trecho mais claro corre da esquerda para a direita (frames 40 a 75)
  const linhaX = interpolate(frame, [40, 75], [-30, 130], clamp);

  const mascara = {
    WebkitMaskImage: `url(${staticFile(ARQUIVO_LOGO)})`,
    WebkitMaskSize: "100% 100%",
    maskImage: `url(${staticFile(ARQUIVO_LOGO)})`,
    maskSize: "100% 100%",
  } as React.CSSProperties;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFFFF",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: fonte,
      }}
    >
      <div style={{ position: "relative", width: LARGURA_LOGO, height: ALTURA_LOGO }}>
        <Img
          src={staticFile(ARQUIVO_LOGO)}
          style={{ width: "100%", height: "100%", display: "block" }}
        />
        {/* Brilho recortado no formato do logo */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            ...mascara,
            background: `linear-gradient(110deg, rgba(255,255,255,0) ${brilhoX - 12}%, rgba(255,255,255,0.75) ${brilhoX}%, rgba(255,255,255,0) ${brilhoX + 12}%)`,
          }}
        />
      </div>

      <div
        style={{
          marginTop: 10,
          width: LARGURA_LOGO,
          textAlign: "right",
          paddingRight: 8,
          color: cores.principal,
          fontSize: 34,
          letterSpacing: 18,
          fontWeight: 400,
        }}
      >
        Brasil
      </div>

      <div
        style={{
          marginTop: 14,
          width: LARGURA_LOGO,
          height: 6,
          borderRadius: 3,
          background: `linear-gradient(90deg, ${cores.principal} ${linhaX - 15}%, #E0525A ${linhaX}%, ${cores.principal} ${linhaX + 15}%)`,
        }}
      />
    </AbsoluteFill>
  );
};
