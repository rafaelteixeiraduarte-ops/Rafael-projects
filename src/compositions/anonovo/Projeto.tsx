import { AbsoluteFill, Audio, Easing, staticFile } from "remotion";
import { Banco, Tela, Traco, cor, mix, mola, peles, vai } from "../natal/pecas";
import { Fecho, Texto, useP, usaFonte } from "./base";

// 2027 como um projeto: a planta é desenhada, vira banco e recebe o carimbo. 16 s, 120 bpm.
const FONTE = usaFonte("Architects Daughter", "architects-daughter");
const CARIMBO = usaFonte("Barlow Condensed", "barlow-condensed");
const azul = "#1E4A86", giz = "#EAF2FB";

const TRACOS = [
  "M -150 -120 C -196 -290 -184 -458 -124 -500 C -62 -526 62 -526 124 -500 C 184 -458 196 -290 150 -120",
  "M -150 -178 L 150 -178 C 196 -178 212 -140 204 -104 C 198 -66 176 -48 140 -48 L -140 -48 C -176 -48 -198 -66 -204 -104 C -212 -140 -196 -178 -150 -178 Z",
  "M -48 -650 H 48 C 78 -650 92 -636 92 -606 V -576 C 92 -546 78 -532 48 -532 H -48 C -78 -532 -92 -546 -92 -576 V -606 C -92 -636 -78 -650 -48 -650 Z",
  "M -46 -532 V -514 M -32 -532 V -514 M 32 -532 V -514 M 46 -532 V -514",
  "M -92 -178 C -114 -290 -110 -420 -80 -462 C -40 -478 40 -478 80 -462 C 110 -420 114 -290 92 -178",
  "M -96 -178 C -112 -140 -112 -90 -100 -48 M 96 -178 C 112 -140 112 -90 100 -48",
  "M -102 -375 Q 0 -355 102 -375 M -105 -285 Q 0 -265 105 -285",
  "M -124 -48 L -132 -14 L 132 -14 L 124 -48 M -155 -20 H 155 V 0 H -155 Z",
];

const Nota: React.FC<{ f: number; ini: number; x: number; y: number; t: string[]; de: [number, number]; ate: [number, number]; ancora?: "start" | "middle" | "end" }> = ({ f, ini, x, y, t, de, ate, ancora = "middle" }) => {
  const dx = ate[0] - de[0], dy = ate[1] - de[1], m = [(de[0] + ate[0]) / 2 - dy * 0.18, (de[1] + ate[1]) / 2 + dx * 0.18];
  const gf = Math.atan2(ate[1] - m[1], ate[0] - m[0]), q = vai(f, ini + 14, ini + 18);
  return (
    <g>
      {t.map((l, i) => {
        const r = vai(f, ini + i * 7, ini + 12 + i * 7, Easing.linear);
        return <g key={i}><clipPath id={`n${ini}${i}`}><rect x={ancora === "start" ? x - 20 : ancora === "end" ? x - 700 : x - 350} y={y + i * 62 - 64} width={r * 700} height={100} /></clipPath>
          <text x={x} y={y + i * 62} textAnchor={ancora} fontFamily={FONTE} fontSize={58} fill="#FFE08A" clipPath={`url(#n${ini}${i})`} opacity={ancora === "end" ? r : 1}>{l}</text></g>;
      })}
      <Traco d={`M ${de[0]} ${de[1]} Q ${m[0]} ${m[1]} ${ate[0]} ${ate[1]}`} p={vai(f, ini + 4, ini + 16)} c="#FFE08A" l={6} />
      {q > 0 && [-0.5, 0.5].map((s) => <line key={s} x1={ate[0]} y1={ate[1]} x2={ate[0] - Math.cos(gf + s) * 30 * q} y2={ate[1] - Math.sin(gf + s) * 30 * q} stroke="#FFE08A" strokeWidth={6} strokeLinecap="round" />)}
    </g>
  );
};

export const Projeto: React.FC = () => {
  const p = useP(), { f, w, h, V } = p;
  const k = V ? 1.3 : 1, base = V ? 560 : 430;
  const cheio = vai(f, 240, 292, Easing.inOut(Easing.quad));
  const yc = cheio < 1 ? mix(10, -700, cheio) : -1500;
  const salta = f >= 292 ? 1 + Math.exp(-(f - 292) / 7) * Math.sin((f - 292) / 2.4) * 0.05 : 1;
  const bate = vai(f, 306, 315, Easing.in(Easing.cubic)), treme = f >= 315 ? Math.exp(-(f - 315) / 4) * Math.sin(f * 2.3) * 12 : 0;
  const grade = V ? 60 : 60;
  const cota = vai(f, 74, 100);
  const xc = -260 * k;
  const linhas = (o: number, esp: number, larg: number) => (
    <g stroke={giz} strokeWidth={larg} opacity={o}>
      {new Array(Math.ceil(w / esp) + 1).fill(0).map((_, i) => { const x = (i - Math.ceil(w / esp / 2)) * esp; return <line key={"v" + i} x1={x} x2={x} y1={-h / 2} y2={h / 2} />; })}
      {new Array(Math.ceil(h / esp) + 1).fill(0).map((_, i) => { const y = (i - Math.ceil(h / esp / 2)) * esp; return <line key={"h" + i} y1={y} y2={y} x1={-w / 2} x2={w / 2} />; })}
    </g>
  );
  return (
    <AbsoluteFill style={{ background: azul }}>
      <Audio src={staticFile("anonovo-projeto.wav")} />
      <AbsoluteFill style={{ transform: `translate(${treme}px, ${treme * 0.6}px)` }}>
        <Tela w={w} h={h}>
          {linhas(0.1, grade, 2)}{linhas(0.16, grade * 5, 3)}
          <rect x={-w / 2 + 40} y={-h / 2 + 40} width={w - 80} height={h - 80} fill="none" stroke={giz} strokeWidth={5} opacity={0.7} />
          <g transform={`translate(0 ${base}) scale(${k * (2 - salta)} ${k * salta})`}>
            <defs>
              <clipPath id="feito"><rect x={-400} y={yc} width={800} height={1600} /></clipPath>
              <clipPath id="planta"><rect x={-400} y={-900} width={800} height={Math.max(0, 900 + yc)} /></clipPath>
            </defs>
            <g clipPath="url(#planta)">
              {TRACOS.map((d, i) => <Traco key={i} d={d} p={vai(f, -12 + i * 10, 18 + i * 10)} c={giz} l={i === 6 ? 3.5 : 5.5} />)}
              <path d="M 0 -690 V 40 M -240 -178 H 240" stroke={giz} strokeWidth={2.5} strokeDasharray="22 8 5 8" opacity={0.55 * cota} fill="none" />
            </g>
            {cheio > 0 && <g clipPath="url(#feito)"><Banco pele={peles.vermelho} chapeu={f > 338 ? "festa" : undefined} chapeuY={-(1 - mola(f, 339, 9, 150)) * 600} /></g>}
            {cheio > 0 && cheio < 1 && <line x1={-250} x2={250} y1={yc} y2={yc} stroke="#FFE08A" strokeWidth={7} strokeLinecap="round" />}
          </g>
          {/* cota com o ano no lugar da medida */}
          <g opacity={cota * (1 - vai(f, 300, 310))} stroke={giz} strokeWidth={4} fill="none">
            <path d={`M ${xc} ${base - 650 * k} V ${mix(base - 650 * k, base, cota)} M ${xc - 18} ${base - 650 * k} H ${xc + 60} M ${xc - 18} ${base} H ${xc + 60}`} />
            <text transform={`translate(${xc - 24} ${base - 325 * k}) rotate(-90)`} textAnchor="middle" fontFamily={FONTE} fontSize={50} fill={giz} stroke="none">365 dias</text>
          </g>
          {f < 304 && <g opacity={1 - vai(f, 294, 304)}>
            {V ? <>
              <Nota f={f} ini={120} x={-330} y={-490} t={["ideias", "novas"]} de={[-250, -404]} ate={[-132, -240]} />
              <Nota f={f} ini={150} x={350} y={-330} t={["um time", "que apoia"]} de={[360, -240]} ate={[238, 10]} />
              <Nota f={f} ini={180} x={0} y={730} t={["base firme"]} de={[-200, 708]} ate={[-150, 584]} />
            </> : <>
              <Nota f={f} ini={120} x={330} y={-330} t={["ideias novas"]} de={[312, -344]} ate={[106, -190]} ancora="start" />
              <Nota f={f} ini={150} x={470} y={-60} t={["um time", "que apoia"]} de={[450, -76]} ate={[200, 50]} ancora="start" />
              <Nota f={f} ini={180} x={450} y={330} t={["base firme"]} de={[430, 316]} ate={[220, 346]} ancora="start" />
            </>}
          </g>}
          {f >= 306 && (
            <g transform={`translate(${V ? 230 : 560} ${V ? 560 : 170}) rotate(-9) scale(${mix(3.2, 1, bate)})`} opacity={vai(f, 306, 311)}>
              <rect x={-250} y={-104} width={500} height={208} rx={18} fill={cor.creme} />
              <rect x={-234} y={-88} width={468} height={176} rx={10} fill="none" stroke={cor.vermelho} strokeWidth={9} />
              <text y={37} textAnchor="middle" fontFamily={CARIMBO} fontSize={106} fill={cor.vermelho}>APROVADO</text>
            </g>
          )}
        </Tela>
        <Texto {...p} modo="escreve" fonte={FONTE} ini={10} fim={304} x={V ? 0 : -620} y={V ? -770 : -300} linhas={V ? [{ t: "Projeto: 2027", tam: 124, c: giz }] : [{ t: "Projeto:", tam: 118, c: giz }, { t: "2027", tam: 200, c: giz }]} />
        <Texto {...p} modo="escreve" fonte={FONTE} ini={322} x={V ? 0 : -600} y={V ? -720 : -40} linhas={V ? [{ t: "Feliz 2027!", tam: 176, c: giz }] : [{ t: "Feliz", tam: 190, c: giz }, { t: "2027!", tam: 220, c: "#FFE08A" }]} />
      </AbsoluteFill>
      <Fecho {...p} ini={390} fundo="#FBFAF5" atras={<g stroke="#B9CCE4" strokeWidth={2} opacity={0.55}>
        {new Array(Math.ceil(w / 60) + 1).fill(0).map((_, i) => <line key={i} x1={-w / 2 + i * 60} x2={-w / 2 + i * 60} y1={-h / 2} y2={h / 2} />)}
        {new Array(Math.ceil(h / 60) + 1).fill(0).map((_, i) => <line key={i} y1={-h / 2 + i * 60} y2={-h / 2 + i * 60} x1={-w / 2} x2={w / 2} />)}
      </g>}>
        <Texto {...p} modo="escreve" fonte={FONTE} ini={426} y={130} linhas={[{ t: "O melhor projeto é junto.", tam: V ? 78 : 88, c: azul }]} />
      </Fecho>
    </AbsoluteFill>
  );
};
