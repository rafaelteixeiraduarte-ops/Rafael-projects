import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ARQUIVO_LOGO, cores, fonte } from "./marca";

// Gráfico em cascata: perda acumulada vendendo à LBA pelo preço dela,
// pela projeção de Compras até fevereiro (valores em R$ mil).
const ETAPAS = [
  { nome: "Dezembro", valor: 44, inicio: 30 },
  { nome: "Janeiro", valor: 88, inicio: 70 },
  { nome: "Fevereiro", valor: 88, inicio: 110 },
  { nome: "Saldo fim fev.", valor: 84, inicio: 150 },
];
const TOTAL = 304;
const INICIO_TOTAL = 200;

const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

const BASE_Y = 900;
const ALTURA_MAX = 520;
const escala = ALTURA_MAX / TOTAL;
const LARG = 210;
const X0 = 230;
const PASSO = 300;

export const PerdaLBA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cresce = (inicio: number) =>
    spring({ frame: frame - inicio, fps, config: { damping: 200 }, durationInFrames: 30 });

  // Contador acompanha as colunas.
  let acumulado = 0;
  for (const e of ETAPAS) acumulado += e.valor * cresce(e.inicio);

  const tituloOp = interpolate(frame, [0, 15], [0, 1], clamp);
  const tituloY = interpolate(frame, [0, 15], [20, 0], clamp);

  let base = 0;
  const colunas = ETAPAS.map((e, i) => {
    const p = cresce(e.inicio);
    const col = { ...e, base, p, x: X0 + i * PASSO };
    base += e.valor;
    return col;
  });
  const pTotal = cresce(INICIO_TOTAL);
  const destaque = interpolate(frame, [INICIO_TOTAL + 20, INICIO_TOTAL + 35], [0, 1], clamp);

  return (
    <AbsoluteFill style={{ background: "#F7F4F4", fontFamily: fonte, color: cores.texto }}>
      <div style={{ position: "absolute", left: 128, top: 96, opacity: tituloOp, transform: `translateY(${tituloY}px)` }}>
        <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: 3, color: cores.principal, textTransform: "uppercase" }}>
          Projeção de Compras até fevereiro
        </div>
        <div style={{ fontSize: 58, fontWeight: 800, marginTop: 12 }}>Perda acumulada no preço da LBA</div>
      </div>

      <div style={{ position: "absolute", right: 128, top: 96, textAlign: "right", opacity: tituloOp }}>
        <div style={{ fontSize: 26, color: cores.textoSuave, fontWeight: 600 }}>Acumulado</div>
        <div
          style={{
            fontSize: 96,
            fontWeight: 800,
            color: cores.principal,
            transform: `scale(${1 + 0.08 * destaque * (1 - destaque) * 4})`,
            transformOrigin: "right center",
          }}
        >
          −R$ {Math.round(acumulado)} mil
        </div>
      </div>

      {/* linha de base */}
      <div style={{ position: "absolute", left: 128, top: BASE_Y, width: 1664, height: 3, background: "#B8B0B0" }} />

      {colunas.map((c, i) => {
        const h = c.valor * escala * c.p;
        const topo = BASE_Y - c.base * escala - h;
        const rotuloOp = interpolate(frame, [c.inicio + 18, c.inicio + 28], [0, 1], clamp);
        return (
          <div key={c.nome}>
            {/* ligação com a coluna anterior */}
            {i > 0 ? (
              <div
                style={{
                  position: "absolute",
                  left: c.x - PASSO + LARG,
                  top: BASE_Y - c.base * escala,
                  width: (PASSO - LARG) * c.p,
                  height: 2,
                  background: "#9A9494",
                }}
              />
            ) : null}
            <div
              style={{
                position: "absolute",
                left: c.x,
                top: topo,
                width: LARG,
                height: h,
                background: i === 3 ? cores.destaque : cores.principal,
                borderRadius: 6,
              }}
            />
            <div style={{ position: "absolute", left: c.x - 40, width: LARG + 80, textAlign: "center", top: topo - 60, fontSize: 38, fontWeight: 800, opacity: rotuloOp }}>
              −{c.valor}
            </div>
            <div style={{ position: "absolute", left: c.x - 40, width: LARG + 80, textAlign: "center", top: BASE_Y + 20, fontSize: 28, fontWeight: 600, color: cores.textoSuave }}>
              {c.nome}
            </div>
          </div>
        );
      })}

      {/* coluna do total */}
      {(() => {
        const x = X0 + 4 * PASSO;
        const h = TOTAL * escala * pTotal;
        return (
          <div>
            <div style={{ position: "absolute", left: x, top: BASE_Y - h, width: LARG, height: h, background: cores.texto, borderRadius: 6 }} />
            <div style={{ position: "absolute", left: x - 40, width: LARG + 80, textAlign: "center", top: BASE_Y - h - 60, fontSize: 38, fontWeight: 800, color: cores.principal, opacity: destaque }}>
              −{TOTAL}
            </div>
            <div style={{ position: "absolute", left: x - 40, width: LARG + 80, textAlign: "center", top: BASE_Y + 20, fontSize: 28, fontWeight: 800, color: cores.texto }}>
              Total
            </div>
          </div>
        );
      })()}

      <div style={{ position: "absolute", left: 128, bottom: 56, fontSize: 24, color: cores.textoSuave, opacity: tituloOp }}>
        Valores em R$ mil · quantidade × (nosso preço − preço LBA)
      </div>
      <Img src={staticFile(ARQUIVO_LOGO)} style={{ position: "absolute", right: 128, bottom: 44, height: 52, opacity: tituloOp }} />
    </AbsoluteFill>
  );
};
