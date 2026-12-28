import { AbsoluteFill, Audio, Easing, staticFile } from "remotion";
import { Tela, Traco, cor, mix, mola, vai } from "../natal/pecas";
import { PAISES, PAISES_TACHIS, UNIDADES } from "../tachis/mapaMundo";
import { Fecho, Texto, useP, usaFonte } from "./base";
import { Fogo } from "./pecas";

// A meia-noite dá a volta ao mundo, na ordem real dos fusos. 20 s, 120 bpm.
const FONTE = usaFonte("Josefin Sans", "josefin-sans");
const L = { jp: usaFonte("Saud JP", "saudacao-jp"), sc: usaFonte("Saud SC", "saudacao-sc"), th: usaFonte("Saud TH", "saudacao-th"), hi: usaFonte("Saud HI", "saudacao-hi"), vi: usaFonte("Saud VI", "saudacao-vi") };
const c = { mar: "#0F4A52", marEscuro: "#0A373E", terra: "#E8D8B4", linha: "#0F4A52", aceso: "#D8453C" };
const U = (cidade: string) => UNIDADES.find((u) => u.cidade === cidade)!;
const pais = (p: string) => UNIDADES.find((u) => u.pais === p)!;

// Hora de Brasília quando é meia-noite lá (1º de janeiro, sem horário de verão).
const PARADAS = [
  { ps: ["JPN"], nome: "Japão", br: "12:00", s: [["明けまして", L.jp], ["おめでとう", L.jp]], z: 4.6, em: pais("JPN") },
  { ps: ["CHN", "MYS"], nome: "China e Malásia", br: "13:00", s: [["新年快乐", L.sc], ["Selamat Tahun Baru", FONTE]], z: 2.1, em: { x: 535, y: -110 } },
  { ps: ["VNM", "THA"], nome: "Vietnã e Tailândia", br: "14:00", s: [["Chúc mừng năm mới", L.vi], ["สวัสดีปีใหม่", L.th]], z: 5, em: { x: (pais("VNM").x + pais("THA").x) / 2, y: (U("Da Nang").y + pais("THA").y) / 2 } },
  { ps: ["IND"], nome: "Índia", br: "15:30", s: [["नया साल मुबारक", L.hi]], z: 3.6, em: pais("IND") },
  { ps: ["BRA"], nome: "Brasil", br: "00:00", s: [["Feliz Ano Novo!", FONTE]], z: 2.7, em: { x: -255, y: 55 } },
  { ps: ["USA"], nome: "Estados Unidos", br: "02:00", s: [["Happy New Year!", FONTE]], z: 2.4, em: { x: -440, y: -225 } },
  { ps: ["MEX"], nome: "México", br: "03:00", s: [["¡Feliz año nuevo!", FONTE]], z: 4, em: pais("MEX") },
];
const ROTA = [pais("JPN"), U("Zhengzhou"), U("Da Nang"), pais("IND"), U("Resende"), U("Farmington Hills"), pais("MEX")];
const T0 = 60, DT = 45, FIM = T0 + PARADAS.length * DT; // 375

export const Mundo: React.FC = () => {
  const p = useP(), { f, w, h, V } = p;
  const larga = { x: 15, y: V ? -40 : 15, z: V ? 0.6 : 0.86 };
  const alvo = (i: number) => (i < 0 || i >= PARADAS.length ? larga : { x: PARADAS[i].em.x, y: PARADAS[i].em.y, z: PARADAS[i].z * (V ? 1 : 0.95) });
  const i = Math.min(PARADAS.length, Math.floor((f - T0) / DT + 0.0001)), dentro = f - T0 - i * DT;
  const a = alvo(i - 1), b = alvo(i);
  const q = f < T0 ? 0 : vai(dentro, 0, i >= PARADAS.length ? 30 : 17, Easing.inOut(Easing.cubic));
  const longe = Math.hypot(b.x - a.x, b.y - a.y);
  const z = Math.exp(mix(Math.log(a.z), Math.log(b.z), q) - Math.sin(q * Math.PI) * Math.min(0.9, longe / 700)) * (1 + Math.max(0, dentro) * 0.0006);
  const x = mix(a.x, b.x, q), y = mix(a.y, b.y, q);
  const painel = vai(f, T0 - 6, T0 + 10, Easing.out(Easing.cubic)) * (1 - vai(f, FIM - 2, FIM + 12, Easing.in(Easing.cubic)));
  const sx = V ? 0 : mix(0, -380, painel), sy = V ? mix(0, -330, painel) : mix(0, 0, painel);
  const fimSobe = V ? 0 : -50 * vai(f, FIM + 4, FIM + 30);
  const chegou = (k: number) => T0 + k * DT + 14;
  const at = PARADAS[Math.min(PARADAS.length - 1, Math.max(0, i))], dp = i >= PARADAS.length ? 99 : dentro, vira = dp >= 14, bateu = Math.exp(-Math.max(0, dp - 14) / 6);
  const AP = V ? 700 : h, py = h - AP * painel;
  return (
    <AbsoluteFill style={{ background: c.mar }}>
      <Audio src={staticFile("anonovo-mundo.wav")} />
      <Tela w={w} h={h}>
        <g transform={`translate(${sx} ${sy + fimSobe}) scale(${z}) translate(${-x} ${-y})`}>
          {[-60, -30, 0, 30, 60].map((k) => <line key={k} x1={-1200} x2={1200} y1={k * 6} y2={k * 6} stroke="#fff" strokeOpacity={0.07} strokeWidth={2 / z} />)}
          {new Array(17).fill(0).map((_, k) => <line key={k} y1={-900} y2={900} x1={(k - 8) * 150} x2={(k - 8) * 150} stroke="#fff" strokeOpacity={0.07} strokeWidth={2 / z} />)}
          {Object.entries(PAISES).map(([cod, d]) => {
            const k = PARADAS.findIndex((s) => s.ps.includes(cod)), on = k < 0 ? 0 : vai(f, chegou(k), chegou(k) + 6);
            return <g key={cod}><path d={d} fill={c.terra} stroke={c.linha} strokeWidth={1.6 / z} strokeLinejoin="round" />{on > 0 && <path d={d} fill={c.aceso} opacity={on} stroke={c.linha} strokeWidth={1.6 / z} />}</g>;
          })}
          {/* rota da meia-noite */}
          {PARADAS.slice(1).map((_, k) => {
            const A = ROTA[k], B = ROTA[k + 1], pr = vai(f, T0 + (k + 1) * DT, T0 + (k + 1) * DT + 16);
            return <Traco key={k} p={pr} c={cor.ouro} l={9 / z} d={`M ${A.x} ${A.y} Q ${(A.x + B.x) / 2} ${(A.y + B.y) / 2 - Math.hypot(B.x - A.x, B.y - A.y) * 0.22} ${B.x} ${B.y}`} />;
          })}
          {UNIDADES.map((u) => {
            const k = PARADAS.findIndex((s) => s.ps.includes(u.pais)), s = mola(f, chegou(k), 9, 190), o = f - chegou(k);
            return s > 0 && <g key={u.cidade} transform={`translate(${u.x} ${u.y}) scale(${1 / z})`}>
              {o < 26 && <circle r={o * 5} fill="none" stroke={cor.ouroClaro} strokeWidth={8 * (1 - o / 26)} />}
              <circle r={13 * s} fill={cor.creme} stroke={cor.vinho} strokeWidth={5} />
            </g>;
          })}
        </g>
        {f > FIM + 20 && [[FIM + 32, V ? -0.3 : -0.43, V ? -0.3 : -0.3, cor.ouro], [FIM + 45, V ? 0.3 : 0.43, -0.3, c.aceso], [FIM + 60, 0, V ? -0.4 : 0.06, cor.ouroClaro], [FIM + 75, V ? 0.3 : 0.42, V ? -0.36 : 0.14, c.aceso], [FIM + 84, V ? -0.3 : -0.42, V ? -0.38 : 0.14, cor.ouro]].map(([t, X, Y, k], n) => <Fogo key={n} f={f} t0={Number(t)} x={Number(X) * w} y={Number(Y) * h * (V ? 0.9 : 1)} r={V ? 170 : 130} c={String(k)} chao={h / 2} />)}
      </Tela>
      {/* painel do cartão-postal */}
      {painel > 0 && (
        <div style={{ position: "absolute", left: V ? 0 : undefined, right: V ? undefined : -780 * (1 - painel), top: V ? py : 0, width: V ? w : 780, height: AP, background: cor.creme, borderTop: V ? `18px solid ${cor.ouro}` : undefined, borderLeft: V ? undefined : `18px solid ${cor.ouro}`, boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", fontFamily: FONTE, color: c.marEscuro, whiteSpace: "pre" }}>
          <div style={{ fontSize: 66, lineHeight: 1.1 }}>{at.nome}</div>
          <div style={{ fontSize: 210, lineHeight: 1, marginTop: 14, color: vira ? c.aceso : c.marEscuro, transform: `scale(${1 + (vira ? bateu * 0.16 : 0)})`, fontVariantNumeric: "tabular-nums" }}>{vira ? "00:00" : "23:59"}</div>
          <div style={{ height: 190, display: "flex", flexDirection: "column", justifyContent: "center" }}>
            {at.s.map(([t, ft], k) => <div key={k} style={{ fontFamily: ft, fontSize: at.s.length > 1 ? (V ? 76 : 66) : V ? 100 : 84, lineHeight: 1.28, opacity: vai(dp, 15 + k * 4, 20 + k * 4), transform: `translateY(${(1 - vai(dp, 15 + k * 4, 26 + k * 4, Easing.out(Easing.exp))) * 40}px)` }}>{t}</div>)}
          </div>
          <div style={{ fontSize: 52, marginTop: 26, color: "#2C6169" }}>{at.nome === "Brasil" ? "chegou a nossa vez!" : `no Brasil são ${at.br}`}</div>
        </div>
      )}
      <Texto {...p} modo="sobe" fonte={FONTE} ini={4} fim={50} y={V ? -640 : 420} linhas={V ? [{ t: "A virada dá", tam: 118, c: cor.creme }, { t: "a volta ao mundo", tam: 118, c: cor.ouroClaro }] : [{ t: "A virada dá a volta ao mundo", tam: 112, c: cor.creme }]} />
      <Texto {...p} modo="sobe" fonte={FONTE} ini={FIM + 20} y={V ? 600 : 400} linhas={V ? [{ t: "Feliz 2027!", tam: 190, c: cor.ouroClaro }, { t: `${PAISES_TACHIS.length} países, um só time`, tam: 88, c: cor.creme }] : [{ t: `Feliz 2027!`, tam: 150, c: cor.ouroClaro }, { t: `${PAISES_TACHIS.length} países, um só time`, tam: 66, c: cor.creme }]} />
      <Fecho {...p} ini={495} fundo={cor.creme} atras={<g fill="none" stroke="#E4D2AA" strokeWidth={8}>{[1, 2, 3, 4].map((k) => <circle key={k} r={360 + k * 260 + ((f - 495) * 1.2)} />)}</g>}>
        <Texto {...p} modo="sobe" fonte={FONTE} ini={532} y={140} linhas={[{ t: "Juntos, em qualquer fuso.", tam: V ? 78 : 90, c: c.marEscuro }]} />
      </Fecho>
    </AbsoluteFill>
  );
};
