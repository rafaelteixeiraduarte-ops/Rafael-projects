import { interpolateColors } from "remotion";

// Personagem da série "Palavra". Olha para a direita, em três quartos.
// humor: 0 = cansado e preocupado, 1 = leve e sorrindo.
// noite: 0 = cores de dia, 1 = cores tingidas pelo escuro.

export const mistura = (t: number, a: string, b: string) => interpolateColors(t, [0, 1], [a, b]);
const NOITE = "#1a2144";

export const Perna: React.FC<{
  x: number;
  y: number;
  hy: number;
  cor: string;
  sapato: string;
}> = ({ x, y, hy, cor, sapato }) => {
  const seg = 56;
  const d = Math.min(Math.hypot(x, y - hy), seg * 2 - 0.3);
  const h = Math.sqrt(seg * seg - (d / 2) ** 2);
  return (
    <>
      <path
        d={`M 0 ${hy} L ${x / 2 + (h * (y - hy)) / d} ${(hy + y) / 2 - (h * x) / d} L ${x} ${y - 5}`}
        fill="none"
        stroke={cor}
        strokeWidth={21}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={`M ${x - 13} ${y + 8} L ${x - 13} ${y - 8} Q ${x} ${y - 15} ${x + 10} ${y - 7} Q ${x + 27} ${y - 4} ${x + 27} ${y + 8} Z`}
        fill={sapato}
      />
    </>
  );
};

export const Cabeca: React.FC<{
  f: number;
  humor: number;
  noite: number;
  giro?: number;
  olharY?: number;
  suor?: boolean;
  penteado?: "topete" | "coque" | "curto" | "veu";
  tomPele?: "claro" | "moreno";
  raiva?: number; // 0 a 1: rosto vermelho e sobrancelha brava
  fechado?: boolean; // olhos fechados, sorrindo
  corCabelo?: string;
  lagrima?: number; // 0 a 1
}> = ({ f, humor: h, noite, giro = 0, olharY = 0, suor, penteado = "topete", tomPele = "claro", raiva = 0, fechado, corCabelo, lagrima = 0 }) => {
  const c = (x: string) => mistura(noite * 0.3, x, NOITE);
  const moreno = tomPele === "moreno";
  const pele = c(mistura(raiva, moreno ? "#b9794f" : "#f2c6a5", "#e8745a"));
  const cabelo = c(corCabelo ? corCabelo : penteado === "coque" ? "#6b3d29" : penteado === "curto" ? "#2f1d18" : "#17151c");
  const traco = c("#2a1814");
  const pisca = (f + 40) % 97 < 5 ? 0.12 : 1;
  const olho = (3 + 2.6 * h) * pisca;
  const sob = 4.5 * (1 - h) - 10.5 * raiva; // sobrancelhas: ponta de dentro sobe na preocupação
  const gota = (f % 50) / 50;
  return (
    <g transform={`rotate(${giro})`}>
      <path transform={`rotate(${-giro})`} d="M -10 0 L -10 46 L 14 46 L 14 0 Z" fill={c(moreno ? "#9c6240" : "#dba784")} />
      <path
        d="M -14 -12 C -10 -30 26 -32 33 -12 C 35 -5 35 -1 36 3 C 43 8 42 14 35 14 C 34 28 24 36 12 35 C -6 34 -18 18 -14 -12 Z"
        fill={pele}
      />
      {penteado === "coque" ? (
        <>
          <circle cx={-31} cy={-28} r={17} fill={cabelo} />
          <path
            d="M -20 24 C -40 14 -42 -34 -10 -44 C 14 -52 40 -36 35 -11 C 28 -22 16 -24 6 -20 C 0 -14 -4 -6 -5 3 L -10 -1 C -19 -2 -22 8 -20 24 Z"
            fill={cabelo}
          />
          <path d="M -24 -22 Q -6 -38 18 -34 M -26 -8 Q -16 -24 -2 -28" stroke={c(corCabelo ? "#ffffff" : "#96603f")} strokeWidth={2.4} strokeLinecap="round" fill="none" />
        </>
      ) : penteado === "veu" ? (
        <>
          <path d="M -14 -6 C -8 -24 12 -30 31 -14 L 32 -22 C 14 -40 -14 -34 -18 -8 Z" fill={c("#2f1d18")} />
          <path
            d="M 33 -20 C 26 -52 -26 -56 -36 -14 C -42 14 -36 44 -44 74 C -26 84 0 84 14 74 C 2 60 -10 44 -12 20 C -14 -6 4 -26 33 -20 Z"
            fill={c("#4f86c6")}
          />
          <path d="M -28 -16 C -34 14 -26 44 -30 72" stroke={c("#7fb0e4")} strokeWidth={4} strokeLinecap="round" fill="none" />
        </>
      ) : penteado === "curto" ? (
        <path
          d="M -20 22 C -33 10 -37 -26 -14 -38 C 8 -48 37 -37 34 -14 C 26 -21 14 -21 4 -18 L 0 -8 L -3 2 L -10 -1 C -19 -2 -22 8 -20 22 Z"
          fill={cabelo}
        />
      ) : (
        <>
      {/* cabelo preto, curto e liso, meio arrepiado, com topete curto */}
      <path
        d="M -20 23 C -30 15 -34 0 -31 -14 L -34 -19 L -29 -23 L -29 -30 Q -24 -31 -20 -34 L -18 -39 Q -12 -38 -7 -39 L -2 -44 Q 3 -40 8 -40 L 15 -47 Q 18 -42 22 -41 L 32 -48 Q 32 -42 34 -38 L 41 -39 C 40 -30 37 -22 33 -14 C 27 -21 17 -23 7 -20 L 2 -12 L -3 -8 L -5 4 L -10 -1 C -19 -2 -22 8 -17 17 Z"
        fill={cabelo}
        stroke={cabelo}
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
      <path
        d="M 11 -26 Q 20 -31 29 -41 M 0 -26 Q 6 -33 14 -40 M -12 -22 Q -9 -30 -4 -37"
        stroke={c("#474554")}
        strokeWidth={2.2}
        strokeLinecap="round"
        fill="none"
      />
        </>
      )}
      <ellipse cx={-13} cy={7} rx={7} ry={8.5} fill={pele} />
      <path d="M -15 4 Q -9 6 -13 11" stroke={c(moreno ? "#85502f" : "#bd8262")} strokeWidth={2} fill="none" strokeLinecap="round" />
      <circle cx={7} cy={15} r={6} fill="#e0704f" opacity={0.15 + 0.4 * h} />
      {/* olhos */}
      {[12, 27].map((x) => fechado ? (
        <path key={x} d={`M ${x - 5} 4 Q ${x} -3 ${x + 5} 4`} stroke={traco} strokeWidth={3} strokeLinecap="round" fill="none" />
      ) : (
        <g key={x} transform={`translate(${x} ${2 + olharY})`}>
          <ellipse rx={3.7} ry={olho} fill={traco} />
          {pisca === 1 ? <circle cx={1.3} cy={-olho * 0.4} r={1.3} fill="#fff" /> : null}
        </g>
      ))}
      <g stroke={cabelo} strokeWidth={3.2 - 0.5 * h} strokeLinecap="round" fill="none">
        <path d={`M ${5 + h} ${-8 + sob * 0.6 - 2 * h} Q ${11 - h} ${-11 - 2.5 * h} ${17 - h} ${-9 - sob - 2.5 * h}`} />
        <path d={`M ${23 + h} ${-9 - sob - 2.5 * h} Q ${28 + h} ${-11 - 2.5 * h} 32 ${-8 + sob * 0.6 - 2 * h}`} />
      </g>
      {/* boca */}
      <path
        d={`M ${12 - h} ${21 - 3 * h} C ${15 - 2 * h} ${17 + 12 * h} ${25 + 2 * h} ${17 + 12 * h} ${28 + h} ${21 - 3 * h}${h > 0.6 ? " Q 20 21 11 18" : ""}`}
        fill={h > 0.6 ? "#fff6ea" : "none"}
        fillOpacity={Math.max(0, (h - 0.6) / 0.4)}
        stroke={traco}
        strokeWidth={2.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {lagrima > 0 ? [0, 1].map((i) => {
        const t = ((f + i * 34) % 68) / 68;
        return <path key={i} transform={`translate(${i ? 28 : 12} ${9 + 24 * t})`} d="M 0 -6 Q 6 3 0 6 Q -6 3 0 -6 Z" fill="#a9dcf5" opacity={lagrima * Math.sin(t * Math.PI)} />;
      }) : null}
      {suor ? (
        <path
          transform={`translate(-1 ${-14 + gota * 26})`}
          d="M 0 -7 Q 6 2 0 5 Q -6 2 0 -7 Z"
          fill="#9fd4ea"
          opacity={(1 - h) * Math.sin(gota * Math.PI)}
        />
      ) : null}
    </g>
  );
};

export const Tronco: React.FC<{ cor: string; luz: string; brilho?: number }> = ({ cor, luz, brilho = 0.9 }) => (
  <>
    <path d="M -19 -74 Q 0 -90 19 -74 L 26 20 Q 0 30 -26 20 Z" fill={cor} />
    <path d="M 19 -74 L 26 20 Q 18 24 9 25 L 7 -80 Z" fill={luz} opacity={brilho} />
    <path d="M -17 -80 Q 2 -66 21 -80 L 20 -70 Q 2 -56 -18 -70 Z" fill={luz} />
  </>
);
