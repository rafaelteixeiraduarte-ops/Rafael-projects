import { AbsoluteFill, Audio, Easing, staticFile } from "remotion";
import { Tela, cor, mix, mola, vai } from "../natal/pecas";
import { Fecho, Texto, useP, usaFonte } from "./base";

// O painel do carro: gira a chave, passa pelos 12 meses e vira o hodômetro. 16 s, 120 bpm.
const FONTE = usaFonte("Chakra Petch", "chakra-petch");
const MES = ["JAN", "FEV", "MAR", "ABR", "MAI", "JUN", "JUL", "AGO", "SET", "OUT", "NOV", "DEZ"];
const c = { fundo: "#14161B", disco: "#1E2128", borda: "#3A3F4A", marfim: "#F4EFE4", apagado: "#8A8F9A", ponteiro: "#E8443F" };
const G0 = -222, G = 264; // ângulo inicial e curso do ponteiro
const pol = (g: number, r: number) => [Math.cos((g * Math.PI) / 180) * r, Math.sin((g * Math.PI) / 180) * r];
const arco = (a: number, b: number, r: number) => { const [x, y] = pol(a, r), [u, v] = pol(b, r); return `M ${x} ${y} A ${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${u} ${v}`; };

const Rolo: React.FC<{ d: number; x: number; L: number; A: number }> = ({ d, x, L, A }) => (
  <g transform={`translate(${x} 0)`}>
    <rect x={-L / 2} y={-A / 2} width={L} height={A} rx={10} fill="#0B0C10" />
    <g clipPath="url(#rolo)">
      {[-1, 0, 1].map((k) => { const n = Math.round(d) + k; return <text key={k} y={(n - d) * A + A * 0.27} textAnchor="middle" fontFamily={FONTE} fontSize={A * 0.78} fill={c.marfim}>{((n % 10) + 10) % 10}</text>; })}
    </g>
    <rect x={-L / 2} y={-A / 2} width={L} height={A * 0.2} rx={10} fill="#000" opacity={0.45} />
    <rect x={-L / 2} y={A * 0.3} width={L} height={A * 0.2} rx={10} fill="#000" opacity={0.45} />
  </g>
);

const ICONE: Record<string, React.ReactNode> = {
  // banco, equipe e bateria
  banco: <path d="M -22 -40 L -8 14 H 30 M -8 14 V 38 H 30 M -34 -40 H -12" />,
  equipe: <path d="M -18 -8 A 14 14 0 1 1 -17.9 -8 M 20 -8 A 14 14 0 1 1 20.1 -8 M -42 36 C -42 4 6 4 6 36 M 14 10 C 34 6 44 18 44 36" />,
  bateria: <path d="M -40 -22 H 40 V 32 H -40 Z M -26 -22 V -34 M 26 -22 V -34 M -26 6 H -8 M 10 6 H 28 M 19 -3 V 15" />,
};

export const Painel: React.FC = () => {
  const p = useP(), { f, w, h, V } = p;
  const R = V ? 440 : 400, cy = V ? -20 : 10;
  const aperta = f >= 40 && f < 50 ? 0.92 : 1;
  const abre = vai(f, 48, 66, Easing.out(Easing.exp));
  // ponteiro: varredura de teste, um mês por batida, e a virada
  let v = vai(f, 62, 78, Easing.inOut(Easing.quad)) * (1 - vai(f, 78, 94, Easing.inOut(Easing.quad)));
  if (f >= 100) { const k = Math.floor((f - 105) / 15); v = Math.min(11, Math.max(0, k + mola(f, 105 + Math.max(0, k) * 15, 12, 220))) / 11; if (f < 105) v = 0; }
  if (f >= 285) v = 1 + Math.sin(f * 2.1) * 0.008;
  if (f >= 300) v = mix(1, 0, mola(f, 300, 15, 150));
  const mes = Math.round(v * 11), gira = G0 + v * G;
  const vira = mola(f, 300, 13, 120), novo = f >= 300;
  const rola = 6 + vira;
  const luz = novo ? cor.ouroClaro : c.marfim;
  const lamp = [["banco", "Bancos ok", 210], ["equipe", "Time ok", 240], ["bateria", "Energia 100%", 270]] as const;
  return (
    <AbsoluteFill style={{ background: c.fundo }}>
      <Audio src={staticFile("anonovo-painel.wav")} />
      <Tela w={w} h={h}>
        <defs><clipPath id="rolo"><rect x={-60} y={-66} width={120} height={132} /></clipPath></defs>
        {/* ondas que saem do painel na virada */}
        {novo && [0, 1, 2].map((i) => { const q = vai(f, 300 + i * 8, 350 + i * 8, Easing.out(Easing.quad)); return q > 0 && q < 1 && <circle key={i} cy={cy} r={R + q * 700} fill="none" stroke={[cor.ouro, c.ponteiro, c.marfim][i]} strokeWidth={26 * (1 - q)} />; })}
        <g transform={`translate(0 ${cy})`}>
          {f >= 48 && <g transform={`scale(${mix(0.45, 1, abre)})`} opacity={vai(f, 48, 56)}>
            <circle r={R + 26} fill={c.borda} /><circle r={R + 12} fill="#0B0C10" /><circle r={R} fill={c.disco} />
            <path d={arco(G0, G0 + G, R - 26)} stroke="#0F1116" strokeWidth={24} fill="none" />
            {v > 0.004 && <path d={arco(G0, gira, R - 26)} stroke={cor.ouro} strokeWidth={24} fill="none" />}
            {new Array(56).fill(0).map((_, i) => {
              const g = G0 + (i / 55) * G, maior = i % 5 === 0, [x, y] = pol(g, R - 50), [u, t] = pol(g, R - (maior ? 88 : 68));
              return <line key={i} x1={x} y1={y} x2={u} y2={t} stroke={i > 49 ? c.ponteiro : c.marfim} strokeWidth={maior ? 8 : 4} strokeLinecap="round" />;
            })}
            {MES.map((m, i) => {
              const [x, y] = pol(G0 + (i / 11) * G, R - 134), on = mes === i && f >= 100;
              return <text key={m} x={x} y={y + 14} textAnchor="middle" fontFamily={FONTE} fontSize={on ? 50 : 40} fill={on ? luz : c.apagado}>{m}</text>;
            })}
            {/* hodômetro */}
            <g transform={`translate(0 ${R * 0.72}) scale(${0.82 + (novo ? Math.exp(-(f - 300) / 9) * 0.22 : 0)})`}>
              <rect x={-206} y={-78} width={412} height={156} rx={22} fill={novo ? cor.ouro : c.borda} />
              {[2, 0, 2, rola].map((d, i) => <Rolo key={i} d={d} x={(i - 1.5) * 98} L={90} A={132} />)}
            </g>
            <g transform={`rotate(${gira})`}>
              <path d={`M 0 -12 L ${R - 176} -4 L ${R - 176} 4 L 0 12 Z`} fill={c.ponteiro} />
            </g>
            <circle r={46} fill="#0B0C10" /><circle r={34} fill={c.borda} />
          </g>}
          {/* botão de partida */}
          {f < 60 && <g transform={`scale(${mola(f, -8, 12) * (V ? 1.75 : 1.5) * aperta * (1 + vai(f, 48, 58) * 0.5)})`} opacity={1 - vai(f, 48, 58)}>
            <circle r={226} fill={c.borda} /><circle r={206} fill="#0B0C10" />
            <circle r={186} fill="none" stroke={f >= 40 ? cor.ouro : c.ponteiro} strokeWidth={12} opacity={f >= 40 ? 1 : 0.45 + 0.55 * Math.abs(Math.sin((f / 15) * Math.PI))} />
            <circle r={166} fill={c.disco} />
            <text y={-4} textAnchor="middle" fontFamily={FONTE} fontSize={66} fill={c.marfim}>LIGAR</text>
            <text y={62} textAnchor="middle" fontFamily={FONTE} fontSize={66} fill={cor.ouroClaro}>2027</text>
          </g>}
        </g>
        {/* luzes de aviso */}
        {f < 392 && lamp.map(([ic, t, t0], i) => {
          const s = vai(f, t0, t0 + 6), x = V ? (i - 1) * 330 : 484, y = V ? 640 : (i - 1) * 190 + cy;
          return f >= 66 && (
            <g key={ic} transform={`translate(${x} ${y})`} opacity={vai(f, 66, 80)}>
              <g transform={V ? "" : "translate(50 0)"} fill="none" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" stroke={s > 0 ? "#7FD6A0" : "#4A505C"}>
                <g transform={`scale(${1.25 * (1 + (s > 0 ? Math.exp(-(f - t0) / 5) * 0.4 : 0))})`}>{ICONE[ic]}</g>
              </g>
              <text x={V ? 0 : 130} y={V ? 116 : 18} textAnchor={V ? "middle" : "start"} fontFamily={FONTE} fontSize={V ? 44 : 42} fill={c.marfim} opacity={s}>{t}</text>
            </g>
          );
        })}
      </Tela>
      <Texto {...p} modo="sobe" fonte={FONTE} ini={100} fim={196} x={V ? 0 : -870} alinha={V ? "center" : "left"} y={V ? -700 : cy} linhas={[{ t: "12 meses", tam: V ? 130 : 96, c: c.marfim }, { t: "de estrada.", tam: V ? 130 : 78, c: cor.ouroClaro }]} />
      <Texto {...p} modo="sobe" fonte={FONTE} ini={208} fim={290} x={V ? 0 : -870} alinha={V ? "center" : "left"} y={V ? -700 : cy} linhas={[{ t: "Tudo pronto", tam: V ? 130 : 72, c: c.marfim }, { t: "pra virar?", tam: V ? 130 : 84, c: cor.ouroClaro }]} />
      <Texto {...p} modo="sobe" fonte={FONTE} ini={302} x={V ? 0 : -870} alinha={V ? "center" : "left"} y={V ? -700 : cy} linhas={V ? [{ t: "Feliz 2027!", tam: 172, c: cor.ouroClaro }] : [{ t: "Feliz", tam: 150, c: c.marfim }, { t: "2027!", tam: 164, c: cor.ouroClaro }]} />
      <Fecho {...p} ini={390} fundo="#F2EDE3" origem={[0, cy + R * 0.72]} atras={
        <path d={arco(200, 340, V ? 560 : 620)} transform={`translate(0 ${V ? 160 : 250})`} fill="none" stroke="#D9D1C2" strokeWidth={16} strokeDasharray="6 30" />
      }>
        <Texto {...p} modo="sobe" fonte={FONTE} ini={428} y={130} linhas={[{ t: "Aperte o cinto. Vamos juntos.", tam: V ? 62 : 74, c: "#23262E" }]} />
      </Fecho>
    </AbsoluteFill>
  );
};
