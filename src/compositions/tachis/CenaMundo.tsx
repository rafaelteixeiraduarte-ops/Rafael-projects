import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { cores, fonte } from "./marca";
import { NOMES_PT, PAISES, PAISES_TACHIS, UNIDADES } from "./mapaMundo";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Ordem em que os arcos saem do Japão, e onde fica o nome de cada país.
const ORDEM: { pais: string; dx: number; dy: number; ancora: "start" | "middle" | "end" }[] = [
  { pais: "USA", dx: 0, dy: -26, ancora: "middle" },
  { pais: "MEX", dx: -20, dy: 6, ancora: "end" },
  { pais: "BRA", dx: 22, dy: 6, ancora: "start" },
  { pais: "CHN", dx: -6, dy: -30, ancora: "middle" },
  { pais: "VNM", dx: 22, dy: 8, ancora: "start" },
  { pais: "THA", dx: -20, dy: -4, ancora: "end" },
  { pais: "MYS", dx: 0, dy: 38, ancora: "middle" },
  { pais: "IND", dx: -20, dy: 6, ancora: "end" },
];

// Momento (em frames da cena) em que o arco de cada país começa.
export const INICIO_ARCOS = 60;
export const INTERVALO_ARCOS = 7;
export const DURACAO_ARCO = 22;

const sede = UNIDADES.find((u) => u.pais === "JPN")!;
const representante = (pais: string) => {
  // Para o Brasil, usa Resende; para os outros, a primeira cidade da lista.
  if (pais === "BRA") return UNIDADES.find((u) => u.cidade === "Resende")!;
  if (pais === "CHN") return UNIDADES.find((u) => u.cidade === "Zhengzhou")!;
  if (pais === "VNM") return UNIDADES.find((u) => u.cidade === "Da Nang")!;
  return UNIDADES.find((u) => u.pais === pais)!;
};

const arco = (a: { x: number; y: number }, b: { x: number; y: number }) => {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dist = Math.hypot(b.x - a.x, b.y - a.y);
  // curva para cima, mais alta quanto maior a distância
  return { d: `M ${a.x} ${a.y} Q ${mx} ${my - dist * 0.28} ${b.x} ${b.y}`, comprimento: dist * 1.25 };
};

export const CenaMundo: React.FC<{ duracao: number }> = ({ duracao }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrada = interpolate(frame, [0, 8], [0, 1], clamp);
  const saida = interpolate(frame, [duracao - 10, duracao], [1, 0], clamp);

  // Câmera: começa perto do Brasil (onde a cena anterior terminou) e se afasta até o mundo inteiro.
  const resende = representante("BRA");
  const sjp = UNIDADES.find((u) => u.cidade === "São José dos Pinhais")!;
  const afasta = interpolate(frame, [8, 55], [0, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  const cx = interpolate(afasta, [0, 1], [(resende.x + sjp.x) / 2, 30]);
  const cy = interpolate(afasta, [0, 1], [(resende.y + sjp.y) / 2, -50]);
  const altura = interpolate(afasta, [0, 1], [70, 1040], {
    easing: Easing.in(Easing.quad),
  });
  const largura = (altura * 16) / 9;
  const k = altura / 1080;

  const titulo = spring({ frame: frame - 45, fps, config: { damping: 16 } });

  return (
    <AbsoluteFill style={{ opacity: entrada * saida }}>
      <svg
        width="100%"
        height="100%"
        viewBox={`${cx - largura / 2} ${cy - altura / 2} ${largura} ${altura}`}
      >
        {Object.entries(PAISES).map(([codigo, d]) => {
          const i = ORDEM.findIndex((o) => o.pais === codigo);
          const temTachis = PAISES_TACHIS.includes(codigo);
          const chegada =
            codigo === "JPN" ? 40 : INICIO_ARCOS + i * INTERVALO_ARCOS + DURACAO_ARCO;
          const acende = temTachis ? interpolate(frame, [chegada, chegada + 10], [0, 1], clamp) : 0;
          return (
            <path
              key={codigo}
              d={d}
              fill={acende > 0 ? cores.principal : "#FFFFFF"}
              fillOpacity={acende > 0 ? 0.25 + acende * 0.55 : 0.95}
              stroke={acende > 0 ? cores.principal : "#CFC6C6"}
              strokeWidth={1 * k}
              strokeLinejoin="round"
            />
          );
        })}

        {ORDEM.map((o, i) => {
          const destino = representante(o.pais);
          const { d, comprimento } = arco(sede, destino);
          const inicio = INICIO_ARCOS + i * INTERVALO_ARCOS;
          const progresso = interpolate(frame, [inicio, inicio + DURACAO_ARCO], [0, 1], {
            ...clamp,
            easing: Easing.inOut(Easing.quad),
          });
          if (progresso === 0) return null;
          return (
            <path
              key={o.pais}
              d={d}
              fill="none"
              stroke={cores.destaque}
              strokeWidth={2.2 * k}
              strokeLinecap="round"
              strokeDasharray={comprimento}
              strokeDashoffset={comprimento * (1 - progresso)}
              opacity={0.7}
            />
          );
        })}

        {UNIDADES.map((u) => {
          const i = ORDEM.findIndex((o) => o.pais === u.pais);
          const chegada =
            u.pais === "JPN" ? 40 : INICIO_ARCOS + i * INTERVALO_ARCOS + DURACAO_ARCO;
          const s = spring({ frame: frame - chegada, fps, config: { damping: 8 } });
          if (frame < chegada) return null;
          const pulso = ((frame - chegada) % 36) / 36;
          const ehSede = u.pais === "JPN";
          const raio = (ehSede ? 8 : 5.5) * k;
          return (
            <g key={u.cidade}>
              <circle
                cx={u.x}
                cy={u.y}
                r={raio + pulso * 22 * k}
                fill="none"
                stroke={cores.principal}
                strokeWidth={2 * k}
                opacity={(1 - pulso) * 0.8}
              />
              <circle
                cx={u.x}
                cy={u.y}
                r={raio * s}
                fill={ehSede ? cores.destaque : cores.principal}
                stroke="#FFFFFF"
                strokeWidth={2 * k}
              />
            </g>
          );
        })}

        {[{ pais: "JPN", dx: 18, dy: -14, ancora: "start" as const }, ...ORDEM].map((o) => {
          const i = ORDEM.findIndex((x) => x.pais === o.pais);
          const chegada =
            o.pais === "JPN" ? 40 : INICIO_ARCOS + i * INTERVALO_ARCOS + DURACAO_ARCO;
          const s = spring({ frame: frame - chegada - 3, fps, config: { damping: 14 } });
          if (frame < chegada) return null;
          const p = o.pais === "JPN" ? sede : representante(o.pais);
          return (
            <text
              key={`nome-${o.pais}`}
              x={p.x + o.dx * k}
              y={p.y + o.dy * k}
              textAnchor={o.ancora}
              fontFamily={fonte}
              fontWeight={900}
              fontSize={(o.pais === "JPN" ? 30 : 25) * k}
              fill={cores.texto}
              stroke="#FFFFFF"
              strokeWidth={7 * k}
              paintOrder="stroke"
              opacity={s}
            >
              {o.pais === "JPN" ? "Japão · sede" : NOMES_PT[o.pais]}
            </text>
          );
        })}
      </svg>

      <div
        style={{
          position: "absolute",
          left: 90,
          bottom: 170,
          fontFamily: fonte,
          opacity: titulo,
          transform: `translateY(${(1 - titulo) * 30}px)`,
        }}
      >
        <div style={{ color: cores.principal, fontSize: 30, fontWeight: 700, letterSpacing: 8 }}>
          TACHI-S
        </div>
        <div style={{ color: cores.texto, fontSize: 64, fontWeight: 900, lineHeight: 1.05 }}>
          Do Japão
          <br />
          para o mundo
        </div>
      </div>
    </AbsoluteFill>
  );
};
