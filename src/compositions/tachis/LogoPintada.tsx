import { staticFile } from "remotion";

// Logo Tachi-S pintada de qualquer cor (usa a logo como máscara).
// Proporção do recorte sem margem: 1700 x 395.
export const LOGO_PROPORCAO = 1700 / 395;

export const LogoPintada: React.FC<{
  largura: number;
  cor: string;
  style?: React.CSSProperties;
}> = ({ largura, cor, style }) => {
  const url = `url(${staticFile("tachis-logo-sem-margem.png")})`;
  return (
    <div
      style={{
        width: largura,
        height: largura / LOGO_PROPORCAO,
        background: cor,
        WebkitMaskImage: url,
        maskImage: url,
        WebkitMaskSize: "100% 100%",
        maskSize: "100% 100%",
        ...style,
      }}
    />
  );
};
