import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { cores, fonte } from "./marca";
import { DISTANCIA_KM, ESTADOS, PLANTAS } from "./mapaBrasil";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const DESTAQUE = ["RJ", "PR"];

type Planta = (typeof PLANTAS)[keyof typeof PLANTAS];

const Pino: React.FC<{
  p: Planta;
  inicio: number;
  k: number;
  ladoTexto: "direita" | "esquerda";
}> = ({ p, inicio, k, ladoTexto }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const queda = spring({ frame: frame - inicio, fps, config: { damping: 9 } });
  const pulso = ((frame - inicio) % 30) / 30;
  const texto = spring({ frame: frame - inicio - 8, fps, config: { damping: 15 } });
  if (frame < inicio) return null;

  const r = 11 * k;
  const dx = ladoTexto === "direita" ? 34 * k : -34 * k;

  return (
    <g>
      <circle
        cx={p.x}
        cy={p.y}
        r={r + pulso * 40 * k}
        fill="none"
        stroke={cores.principal}
        strokeWidth={3 * k}
        opacity={1 - pulso}
      />
      <g transform={`translate(${p.x} ${p.y - (1 - queda) * 120 * k})`}>
        <path
          d={`M 0 0 C ${-r * 0.4} ${-r * 1.4} ${-r * 1.9} ${-r * 1.8} ${-r * 1.9} ${-r * 3} A ${r * 1.9} ${r * 1.9} 0 1 1 ${r * 1.9} ${-r * 3} C ${r * 1.9} ${-r * 1.8} ${r * 0.4} ${-r * 1.4} 0 0 Z`}
          fill={cores.principal}
          stroke="#FFFFFF"
          strokeWidth={2.5 * k}
        />
        <circle cx={0} cy={-r * 3} r={r * 0.75} fill="#FFFFFF" />
      </g>
      <g opacity={texto} transform={`translate(${(1 - texto) * dx} 0)`}>
        {(() => {
          const larguraCard = Math.max(p.nome.length * 19.5, 190) * k + 44 * k;
          const alturaCard = 92 * k;
          const x0 = ladoTexto === "direita" ? p.x + dx : p.x + dx - larguraCard;
          const y0 = p.y - 78 * k;
          const xt = x0 + 22 * k;
          return (
            <>
              <rect
                x={x0}
                y={y0 + 4 * k}
                width={larguraCard}
                height={alturaCard}
                rx={14 * k}
                fill="rgba(0,0,0,0.12)"
              />
              <rect
                x={x0}
                y={y0}
                width={larguraCard}
                height={alturaCard}
                rx={14 * k}
                fill="#FFFFFF"
                stroke={cores.principal}
                strokeWidth={2.5 * k}
              />
              <text x={xt} y={y0 + 40 * k} fontFamily={fonte} fontWeight={900} fontSize={34 * k} fill={cores.texto}>
                {p.nome}
              </text>
              <text
                x={xt}
                y={y0 + 74 * k}
                fontFamily={fonte}
                fontWeight={700}
                fontSize={24 * k}
                fill={cores.principal}
                letterSpacing={3 * k}
              >
                {`PLANTA · ${p.uf}`}
              </text>
            </>
          );
        })()}
      </g>
    </g>
  );
};

export const CenaMapa: React.FC<{ duracao: number }> = ({ duracao }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrada = interpolate(frame, [0, 8], [0, 1], clamp);
  const saida = interpolate(frame, [duracao - 8, duracao], [1, 0], clamp);

  // Câmera: começa com o Brasil inteiro e aproxima no Sul/Sudeste.
  const zoom = interpolate(frame, [30, 70], [0, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  const r = PLANTAS.resende;
  const s = PLANTAS.sjp;
  const cx = interpolate(zoom, [0, 1], [400, (r.x + s.x) / 2 + 10]);
  const cy = interpolate(zoom, [0, 1], [410, (r.y + s.y) / 2 - 15]);
  const altura = interpolate(zoom, [0, 1], [880, 300]);
  const largura = (altura * 16) / 9;
  const k = altura / 1080; // converte pixels da tela em unidades do mapa

  const desenho = interpolate(frame, [0, 30], [1, 0], clamp);
  const destaque = interpolate(frame, [55, 75], [0, 1], clamp);

  // Linha tracejada entre as plantas, desenhada aos poucos.
  const linha = interpolate(frame, [92, 118], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const meioX = (r.x + s.x) / 2;
  const meioY = (r.y + s.y) / 2;
  const curvaX = meioX + 20;
  const curvaY = meioY + 45;
  const rotulo = spring({ frame: frame - 112, fps, config: { damping: 14 } });

  const titulo = spring({ frame: frame - 5, fps, config: { damping: 16 } });

  return (
    <AbsoluteFill style={{ opacity: entrada * saida }}>
      <svg
        width="100%"
        height="100%"
        viewBox={`${cx - largura / 2} ${cy - altura / 2} ${largura} ${altura}`}
      >
        {Object.entries(ESTADOS).map(([uf, d]) => {
          const ehDestaque = DESTAQUE.includes(uf);
          return (
            <path
              key={uf}
              d={d}
              pathLength={1}
              fill={ehDestaque ? cores.principal : "#FFFFFF"}
              fillOpacity={ehDestaque ? 0.12 + destaque * 0.2 : 0.9 * (1 - desenho)}
              stroke={ehDestaque && destaque > 0 ? cores.principal : "#C9BFBF"}
              strokeWidth={(ehDestaque ? 2.5 : 1.5) * Math.max(k, 0.35)}
              strokeDasharray={1}
              strokeDashoffset={desenho}
              strokeLinejoin="round"
            />
          );
        })}

        <path
          d={`M ${r.x} ${r.y} Q ${curvaX} ${curvaY} ${s.x} ${s.y}`}
          fill="none"
          stroke={cores.texto}
          strokeWidth={3.5 * k}
          strokeDasharray={`${12 * k} ${10 * k}`}
          strokeLinecap="round"
          opacity={linha > 0 ? 0.8 : 0}
          style={{
            clipPath: `inset(0 0 0 ${(1 - linha) * 100}%)`,
          }}
        />
        <g
          opacity={rotulo}
          transform={`translate(${meioX + 12} ${meioY + 30}) scale(${0.6 + rotulo * 0.4})`}
        >
          <rect
            x={-82 * k}
            y={-24 * k}
            width={164 * k}
            height={48 * k}
            rx={24 * k}
            fill={cores.texto}
          />
          <text
            x={0}
            y={11 * k}
            textAnchor="middle"
            fontFamily={fonte}
            fontWeight={800}
            fontSize={30 * k}
            fill="#FFFFFF"
          >
            {`~${Math.round(DISTANCIA_KM / 10) * 10} km`}
          </text>
        </g>

        <Pino p={r} inicio={72} k={k} ladoTexto="direita" />
        <Pino p={s} inicio={84} k={k} ladoTexto="esquerda" />
      </svg>

      <div
        style={{
          position: "absolute",
          top: 70,
          left: 90,
          fontFamily: fonte,
          opacity: titulo,
          transform: `translateY(${(1 - titulo) * -30}px)`,
        }}
      >
        <div style={{ color: cores.principal, fontSize: 30, fontWeight: 700, letterSpacing: 8 }}>
          TACHI-S
        </div>
        <div style={{ color: cores.texto, fontSize: 68, fontWeight: 900 }}>
          Plantas no Brasil
        </div>
      </div>
    </AbsoluteFill>
  );
};
