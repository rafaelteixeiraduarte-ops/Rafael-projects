import { staticFile } from "remotion";
import { mola, vai } from "./pecas";

// A logo é sempre o arquivo oficial. O símbolo é uma mola: aparece sendo
// desenhada (máscara) e cada letra é um recorte do mesmo arquivo.
const MOLA = [
  "M 334 30 C 326 120 250 200 175 200 C 110 200 65 170 65 132 C 65 90 110 64 175 64 C 225 64 265 95 304 132",
  "M 318 145 C 345 200 345 260 320 300 C 290 350 230 394 175 394 C 110 394 65 365 65 327 C 65 285 110 257 175 257 C 220 257 252 280 284 304",
  "M 306 330 C 322 350 334 390 334 432",
];
const LETRAS = [
  "430,50 700,50 700,80 592,390 430,390",
  "700,50 833,50 833,230 895,390 592,390 700,80",
  "833,50 1097,50 1097,390 895,390 833,230",
  "1097,50 1352,50 1352,390 1097,390",
  "1352,50 1450,50 1450,390 1352,390",
  "1450,50 1528,50 1528,390 1450,390",
  "1528,50 1764,50 1764,390 1528,390",
];
const CX = [560, 740, 965, 1220, 1404, 1494, 1625];

/** Desenha a logo centrada em (0,0), com a largura pedida. */
export const LogoMola: React.FC<{ f: number; ini: number; largura: number; simbolo?: boolean; letrasSaem?: number }> = ({ f, ini, largura, simbolo = true, letrasSaem = 9999 }) => {
  const k = largura / 1764;
  const ps = [vai(f, ini, ini + 22), vai(f, ini + 16, ini + 38), vai(f, ini + 34, ini + 42)];
  // ao terminar de se formar, a mola quica e assenta na forma oficial
  const q = f - ini - 40;
  const quica = q > 0 && q < 40 ? 1 - Math.exp(-q / 7) * Math.sin(q / 2.2) * 0.3 : 1;
  const pronto = f >= ini + 42;
  const img = <image href={staticFile("tachis-logo.png")} width={1764} height={459} />;
  return (
    <g transform={`scale(${k}) translate(-882 -230)`}>
      <defs>
        <mask id="mola" maskUnits="userSpaceOnUse" x={0} y={0} width={430} height={459}>
          {pronto ? <rect width={430} height={459} fill="#fff" /> : MOLA.map((d, i) => ps[i] > 0 && (
            <path key={i} d={d} pathLength={1} fill="none" stroke="#fff" strokeWidth={66} strokeDasharray="1 2" strokeDashoffset={1 - ps[i]} />
          ))}
        </mask>
        {LETRAS.map((p, i) => <clipPath key={i} id={`letra${i}`}><polygon points={p} /></clipPath>)}
      </defs>
      {simbolo && <g transform={`translate(0 ${419 * (1 - quica)}) scale(1 ${quica})`}><g mask="url(#mola)">{img}</g></g>}
      {LETRAS.map((_, i) => {
        const s = mola(f, ini + 28 + i * 3, 10, 170);
        const sai = vai(f, letrasSaem + i * 1.5, letrasSaem + 12 + i * 1.5);
        return s > 0 && sai < 1 && (
          <g key={i} opacity={1 - sai} transform={`translate(${CX[i]} ${370 + (1 - s) * 160 + sai * 120}) scale(${s}) translate(${-CX[i]} -370)`}>
            <g clipPath={`url(#letra${i})`}>{img}</g>
          </g>
        );
      })}
    </g>
  );
};
