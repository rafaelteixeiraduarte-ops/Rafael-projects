import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { cores, fonte } from "../tachis/marca";

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export { cores, fonte };

// Fundo claro com linhas de velocidade, igual ao vídeo Tachi-S.
export const Fundo: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const linhas = new Array(12).fill(0).map((_, i) => {
    const y = ((i * 137) % 100) / 100;
    const velocidade = 10 + ((i * 53) % 18);
    const comprimento = 200 + ((i * 97) % 500);
    const x = ((frame * velocidade + i * 400) % (width + comprimento * 2)) - comprimento;
    return { y: y * height, x, comprimento, opacidade: 0.05 + (i % 4) * 0.03 };
  });
  return (
    <AbsoluteFill
      style={{ background: `radial-gradient(circle at 50% 45%, ${cores.fundoClaro} 0%, ${cores.fundo} 75%)` }}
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
            background: `linear-gradient(90deg, transparent, ${i % 5 === 0 ? cores.destaque : cores.principal})`,
            opacity: l.opacidade * 1.5,
          }}
        />
      ))}
    </AbsoluteFill>
  );
};

// Entrada e saída suaves de cada cena.
export const useCena = (duracao: number) => {
  const frame = useCurrentFrame();
  return interpolate(frame, [0, 10, duracao - 10, duracao], [0, 1, 1, 0], clamp);
};

// Rótulo pequeno + título grande no topo da cena.
export const Cabecalho: React.FC<{ rotulo: string; titulo: string }> = ({ rotulo, titulo }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = spring({ frame, fps, config: { damping: 16 } });
  const b = spring({ frame: frame - 6, fps, config: { damping: 16 } });
  return (
    <div style={{ position: "absolute", top: 70, left: 120, right: 120, fontFamily: fonte }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          opacity: a,
          transform: `translateX(${(1 - a) * -40}px)`,
        }}
      >
        <div style={{ width: 14, height: 34, background: cores.principal, transform: "skewX(-15deg)" }} />
        <div style={{ color: cores.principal, fontSize: 28, fontWeight: 800, letterSpacing: 4 }}>{rotulo}</div>
      </div>
      <div
        style={{
          marginTop: 14,
          color: cores.texto,
          fontSize: 68,
          fontWeight: 900,
          lineHeight: 1.05,
          opacity: b,
          transform: `translateY(${(1 - b) * 30}px)`,
        }}
      >
        {titulo}
      </div>
    </div>
  );
};

// Caixa do fluxo: entra com mola; tracejada quando é opcional.
export const Caixa: React.FC<{
  inicio: number;
  titulo: string;
  sub?: string;
  opcional?: boolean;
  destaque?: boolean;
  largura?: number;
  altura?: number;
}> = ({ inicio, titulo, sub, opcional, destaque, largura = 230, altura = 150 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - inicio, fps, config: { damping: 13 } });
  const fundo = opcional ? "#FFFFFF" : destaque ? cores.principal : "#2B2D31";
  const corTexto = opcional ? cores.texto : "#FFFFFF";
  return (
    <div
      style={{
        width: largura,
        height: altura,
        borderRadius: 18,
        background: fundo,
        border: opcional ? `4px dashed ${cores.textoSuave}` : "none",
        boxShadow: opcional ? "none" : "0 18px 40px rgba(40, 20, 20, 0.22)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: 14,
        boxSizing: "border-box",
        fontFamily: fonte,
        opacity: s,
        transform: `translateY(${(1 - s) * 60}px) scale(${0.85 + s * 0.15})`,
      }}
    >
      <div style={{ color: corTexto, fontSize: 30, fontWeight: 800, lineHeight: 1.1 }}>{titulo}</div>
      {sub ? (
        <div style={{ color: opcional ? cores.textoSuave : "rgba(255,255,255,0.75)", fontSize: 22, marginTop: 8 }}>
          {sub}
        </div>
      ) : null}
    </div>
  );
};

// Seta que se desenha da esquerda para a direita.
export const Seta: React.FC<{ inicio: number; largura?: number }> = ({ inicio, largura = 46 }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [inicio, inicio + 10], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <svg width={largura} height={40} style={{ flexShrink: 0 }}>
      <line x1={2} y1={20} x2={2 + (largura - 16) * p} y2={20} stroke={cores.textoSuave} strokeWidth={5} strokeLinecap="round" />
      <polygon
        points={`${largura - 16},8 ${largura - 2},20 ${largura - 16},32`}
        fill={cores.textoSuave}
        opacity={p > 0.9 ? 1 : 0}
      />
    </svg>
  );
};

// Selo "Fonte: ..." no canto.
export const Fonte: React.FC<{ texto: string }> = ({ texto }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        top: 82,
        right: 120,
        fontFamily: fonte,
        fontSize: 20,
        color: cores.textoSuave,
        padding: "8px 16px",
        borderRadius: 999,
        border: `2px solid ${cores.textoSuave}55`,
        opacity: interpolate(frame, [20, 35], [0, 1], clamp),
      }}
    >
      {texto}
    </div>
  );
};
