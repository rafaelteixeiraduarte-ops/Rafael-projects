import { AbsoluteFill, Audio, Easing, staticFile } from "remotion";
import { Banco, Tela, Titulo, cor, mix, mola, peles, vai } from "../natal/pecas";
import { Fecho, useP, usaFonte } from "./base";

// 2027 bordado no couro do banco. 16 s, 120 bpm.
//   0-100 costura reta   105-285 bordado   285-335 afasta e mostra o banco   390-480 logo
const FONTE = usaFonte("BalooDois", "baloo-2");
const pele = peles.vermelho;

type Pt = { x: number; y: number; a: number };
type Bez = number[]; // x0 y0 c1x c1y c2x c2y x1 y1
const NUM: Record<string, Bez[]> = {
  "2": [[12, 42, 10, -10, 90, -10, 88, 40], [88, 40, 86, 74, 34, 92, 14, 132], [14, 132, 40, 132, 66, 132, 92, 132]],
  "0": [[50, 4, 4, 4, 4, 134, 50, 134], [50, 134, 96, 134, 96, 4, 50, 4]],
  "7": [[8, 10, 36, 10, 64, 10, 92, 10], [92, 10, 66, 44, 46, 90, 42, 134]],
};
const PASSO = 2.4;
const amostra = (bs: Bez[], dx: number): Pt[] => {
  const pts: Pt[] = [];
  let resto = 0, ant: [number, number] | null = null;
  bs.forEach(([a, b, c, d, e, g, i, j]) => {
    for (let k = 0; k <= 400; k++) {
      const t = k / 400, u = 1 - t;
      const x = u * u * u * a + 3 * u * u * t * c + 3 * u * t * t * e + t * t * t * i;
      const y = u * u * u * b + 3 * u * u * t * d + 3 * u * t * t * g + t * t * t * j;
      if (ant) {
        const q = Math.hypot(x - ant[0], y - ant[1]);
        resto += q;
        if (resto >= PASSO && q > 0) { pts.push({ x: x + dx, y, a: Math.atan2(y - ant[1], x - ant[0]) }); resto = 0; }
      }
      ant = [x, y];
    }
  });
  return pts;
};
const LARG = 4 * 100 + 3 * 16;
const DIGITOS = ["2", "0", "2", "7"].map((d, i) => amostra(NUM[d], i * 116 - LARG / 2));
const TOTAL = DIGITOS.reduce((s, d) => s + d.length, 0);
const CORES = [[cor.creme, "#DCC79F"], [cor.ouroClaro, "#C98F22"], [cor.creme, "#DCC79F"], [cor.ouroClaro, "#C98F22"]];

const Bordado: React.FC<{ n: number }> = ({ n }) => {
  let antes = 0;
  return (
    <g transform="translate(0 -70)">
      {DIGITOS.map((pts, i) => {
        const feito = Math.min(pts.length, Math.floor(n - antes));
        antes += pts.length;
        if (feito < 2) return null;
        const d = `M ${pts.slice(0, feito).map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" L ")}`;
        return (
          <g key={i} fill="none" strokeLinejoin="round" strokeLinecap="round">
            <path d={d} stroke="#5A0F15" strokeWidth={31} transform="translate(1.5 3)" />
            <path d={d} stroke={CORES[i][1]} strokeWidth={26} />
            {pts.slice(0, feito).map((p, k) => {
              const g = p.a + Math.PI / 2 + 0.22, r = 13.5;
              return <line key={k} x1={p.x - Math.cos(g) * r} y1={p.y - Math.sin(g) * r} x2={p.x + Math.cos(g) * r} y2={p.y + Math.sin(g) * r} stroke={k % 3 ? CORES[i][0] : CORES[i][1]} strokeWidth={1.9} />;
            })}
          </g>
        );
      })}
    </g>
  );
};
const cabeca = (n: number): Pt => {
  let k = Math.min(TOTAL - 1, Math.max(0, Math.floor(n)));
  for (const d of DIGITOS) { if (k < d.length) return d[k]; k -= d.length; }
  return DIGITOS[3][0];
};

const Agulha: React.FC<{ f: number; x: number; y: number; w: number; h: number; o: number; linha: string }> = ({ f, x, y, w, h, o, linha }) => {
  const fura = Math.abs(Math.sin((f / 7.5) * Math.PI)) * 46;
  const ex = x + 214 + fura * 0.7, ey = y - 214 - fura * 0.7;
  return (
    <g opacity={o}>
      <ellipse cx={x + 70} cy={y + 34} rx={96} ry={14} fill="#3A080C" opacity={0.35} transform={`rotate(-14 ${x} ${y})`} />
      <path d={`M ${ex} ${ey} C ${ex + 160} ${ey - 30} ${w / 2 - 120} ${ey + 200} ${w / 2 + 60} ${-h / 2 + 260}`} fill="none" stroke={linha} strokeWidth={10} strokeLinecap="round" />
      <g transform={`translate(${x + fura * 0.7} ${y - fura * 0.7}) rotate(45)`}>
        <path d="M 0 0 L -11 -60 L -14 -300 Q 0 -340 14 -300 L 11 -60 Z" fill="#CBD4DA" stroke="#5B6770" strokeWidth={4} strokeLinejoin="round" />
        <path d="M -5 -50 L -7 -270" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
        <rect x={-5} y={-318} width={10} height={36} rx={5} fill="#5A0F15" />
      </g>
    </g>
  );
};

export const Costura: React.FC = () => {
  const p = useP(), { f, w, h, V } = p;
  const K = 0.36; // unidades do bordado -> unidades do banco
  const z = Math.exp(mix(Math.log(V ? 5.6 : 7.4), Math.log(V ? 1.55 : 1.14), vai(f, 285, 335)));
  const a = vai(f, 285, 335);
  const X = mix(0, V ? 0 : 430, a), Y = mix(V ? 40 : 70, V ? 800 - 330 * 1.55 : 490 - 330 * 1.14, a);
  const n = vai(f, 112, 280, Easing.inOut(Easing.sin)) * TOTAL;
  const pt = cabeca(n), ponta = { x: X + pt.x * K * z, y: Y + (pt.y - 70) * K * z };
  // costura reta
  const sobe = vai(f, 88, 112) * h;
  const xs = mix(-w / 2 - 80, w / 2 + 260, vai(f, 4, 92, Easing.inOut(Easing.sin)));
  const onda = (x: number) => (V ? 60 : 170) + Math.sin(x / (w * 0.16)) * (V ? 90 : 60);
  const pontos = new Array(Math.ceil(w / 92) + 2).fill(0).map((_, i) => -w / 2 - 40 + i * 92).filter((x) => x + 58 < xs);
  const grao = 1 - vai(f, 290, 322);
  const chapeu = mola(f, 338, 9, 150);
  return (
    <AbsoluteFill style={{ background: "#BFD8D2" }}>
      <Audio src={staticFile("anonovo-costura.wav")} />
      <Tela w={w} h={h}>
        <circle cx={X} cy={Y} r={V ? 500 : 460} fill={cor.ouroClaro} />
        <ellipse cx={X} cy={Y + 330 * z} rx={230 * z} ry={18 * z} fill="#7FA39A" opacity={0.7} />
        <g transform={`translate(${X} ${Y}) scale(${z}) translate(0 330)`}>
          <Banco pele={pele} chapeu={chapeu > 0 ? "festa" : undefined} chapeuY={-(1 - chapeu) * 500} />
          {grao > 0 && <rect x={-600} y={-900} width={1200} height={1200} fill={pele.claro} opacity={grao} />}
        </g>
        {grao > 0 && <g opacity={grao}>
          {new Array(Math.ceil((w + h) / 90) + 2).fill(0).map((_, i) => <path key={i} d={`M ${-w / 2 - h + i * 90} ${-h / 2} l ${h} ${h}`} stroke="#B22E34" strokeWidth={34} />)}
        </g>}
        {f < 114 && (
          <g transform={`translate(0 ${-sobe})`}>
            <path d={`M ${new Array(41).fill(0).map((_, i) => { const x = -w / 2 - 20 + (i / 40) * (w + 40); return `${x} ${onda(x) + 46}`; }).join(" L ")}`} fill="none" stroke={pele.escuro} strokeWidth={14} opacity={0.55} />
            {pontos.map((x) => (
              <g key={x} strokeLinecap="round">
                <line x1={x} y1={onda(x) + 7} x2={x + 56} y2={onda(x + 56) + 7} stroke="#5A0F15" strokeWidth={24} />
                <line x1={x} y1={onda(x)} x2={x + 56} y2={onda(x + 56)} stroke={cor.creme} strokeWidth={20} />
                <line x1={x + 6} y1={onda(x) - 4} x2={x + 46} y2={onda(x + 46) - 4} stroke="#fff" strokeWidth={5} />
              </g>
            ))}
            {xs < w / 2 + 250 && <Agulha f={f} x={xs} y={onda(xs)} w={w} h={h} o={1} linha={cor.creme} />}
          </g>
        )}
        <g transform={`translate(${X} ${Y}) scale(${z * K})`}><Bordado n={n} /></g>
        {f > 104 && f < 296 && <Agulha f={f} x={ponta.x} y={ponta.y - vai(f, 280, 294) * h} w={w} h={h} o={vai(f, 104, 112)} linha={cor.creme} />}
      </Tela>
      <Titulo fonte={FONTE} espaco="0.28em" f={f} ini={10} fim={86} x={0} y={V ? -500 : -350} w={w} h={h} linhas={V
        ? [{ t: "Ponto a ponto,", tam: 128, c: cor.creme }, { t: "fizemos 2026.", tam: 128, c: cor.ouroClaro }]
        : [{ t: "Ponto a ponto,", tam: 126, c: cor.creme }, { t: "fizemos 2026.", tam: 126, c: cor.ouroClaro }]} />
      <Titulo fonte={FONTE} espaco="0.28em" f={f} ini={122} fim={276} x={0} y={V ? -560 : 420} w={w} h={h} linhas={V
        ? [{ t: "E o próximo já", tam: 124, c: cor.creme }, { t: "está na agulha.", tam: 124, c: cor.ouroClaro }]
        : [{ t: "E o próximo já está na agulha.", tam: 108, c: cor.creme }]} />
      <Titulo fonte={FONTE} espaco="0.28em" f={f} ini={322} x={V ? 0 : -420} y={V ? -690 : 0} w={w} h={h} linhas={V
        ? [{ t: "Feliz 2027!", tam: 172, c: cor.vermelho }]
        : [{ t: "Feliz", tam: 230, c: cor.vermelho }, { t: "2027!", tam: 270, c: cor.vermelho }]} />
      <Fecho {...p} ini={390} fundo={cor.creme} origem={[X, Y]} atras={
        <rect x={-w / 2 + 50} y={-h / 2 + 50} width={w - 100} height={h - 100} rx={60} fill="none" stroke={cor.vermelho} strokeWidth={10} strokeDasharray="44 26" strokeLinecap="round" strokeDashoffset={-f * 1.5} />
      }>
        <Titulo fonte={FONTE} espaco="0.28em" f={f} ini={424} x={0} y={V ? 170 : 150} w={w} h={h} linhas={V ? [{ t: "Feito à mão,", tam: 100, c: "#5A0F15" }, { t: "feito junto.", tam: 100, c: "#5A0F15" }] : [{ t: "Feito à mão, feito junto.", tam: 92, c: "#5A0F15" }]} />
      </Fecho>
    </AbsoluteFill>
  );
};
