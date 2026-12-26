import { AbsoluteFill, Audio, Easing, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Boneco, calma, mix, passos } from "./BonecoPalavra";
import { Texto, Versiculo, trava } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Story bíblico (Hebreus 11:30): um muro enorme fecha o caminho. Ele toca a
// trombeta, os tijolos caem e aparece o vale do outro lado.

const CHAO = 1600;
const ESC = 1.4;
const TOCA = 216;
const TIJOLOS = Array.from({ length: 6 * 9 }, (_, n) => {
  const r = Math.floor(n / 6);
  const k = n % 6;
  return { n, r, k, x: 520 + k * 142 + (r % 2 ? 71 : 0), y: CHAO - 36 - r * 72 };
});

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [236, 350, 430, 490], [0, 0.45, 0.6, 1], trava);
  const c = (a: string, b: string) => mistura(l, a, b);
  const zoom = interpolate(f, [0, 94, 150, 480, 590], [1.12, 1.17, 1, 1, 1.05], calma);
  const toca = interpolate(f, [TOCA - 26, TOCA - 6, 312, 336], [0, 1, 1, 0], calma);
  const treme = f > TOCA && f < 330 ? Math.sin(f * 2.3) * 5 * interpolate(f, [TOCA, 250, 330], [0, 1, 0], trava) : 0;
  const wx = 230 + interpolate(f, [344, 600], [0, 760], { ...trava, easing: (t) => t * t * 0.12 + t * 0.88 });
  const anda = interpolate(f, [344, 356], [0, 1], trava);
  const cam = interpolate(wx, [230, 420, 990], [0, 40, 480], trava);
  const balanco = Math.sin((wx / (4 * 28 * ESC)) * 2 * Math.PI) * 26 * anda;
  const paz = interpolate(f, [466, 494], [0, 1], calma);
  const inc = interpolate(f, [0, 190, 212, 320, 350, 480], [12, 12, -8, -6, 3, 0], calma);
  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="ceuMu" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c("#1c2226", "#157a86")} />
          <stop offset="0.5" stopColor={c("#2e373b", "#58bcae")} />
          <stop offset="0.82" stopColor={c("#465053", "#fff0b8")} />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ceuMu)" />
      <g transform={`translate(${380 + treme} ${CHAO}) scale(${zoom}) translate(-380 ${-CHAO})`}>
        <circle cx={800} cy={1420 - 230 * l} r={104} fill="#fffbe0" opacity={l} />
        <g transform={`translate(${-cam * 0.2} 0)`}>
          <path d="M -200 1700 V 1420 Q 160 1290 420 1400 T 900 1350 T 1500 1420 V 1700 Z" fill={c("#333d40", "#8fd0a4")} />
        </g>
        <g transform={`translate(${-cam * 0.5} 0)`}>
          <path d="M -200 1800 V 1520 Q 300 1450 700 1520 T 1700 1500 V 1800 Z" fill={c("#2b3437", "#55ab7f")} />
          {[[640, 1510, 1], [760, 1520, 0.8], [1120, 1520, 1.15], [1280, 1500, 0.85]].map(([x, y, e]) => (
            <g key={x} transform={`translate(${x} ${y}) scale(${e})`}>
              <path d="M 0 0 V -70" stroke={c("#262d30", "#8a5a3a")} strokeWidth={16} strokeLinecap="round" />
              <circle cx={-26} cy={-92} r={36} fill={c("#2f393b", "#2f8a5e")} /><circle cx={26} cy={-92} r={36} fill={c("#2f393b", "#2f8a5e")} /><circle cy={-124} r={42} fill={c("#354042", "#3d9f6c")} />
              {[[-20, -96], [16, -84], [4, -128]].map(([a, b]) => <circle key={a} cx={a} cy={b} r={8} fill="#ff8a5c" opacity={l} />)}
            </g>
          ))}
        </g>
        <g transform={`translate(${-cam} 0)`}>
          <rect x={-300} y={CHAO - 4} width={2400} height={900} fill={c("#22292c", "#4f9a62")} />
          <path d={`M -300 ${CHAO - 4} H 2100 V ${CHAO + 96} H -300 Z`} fill={c("#414b4e", "#ecc98a")} />
          <path d={`M -300 ${CHAO - 4} H 2100`} stroke={c("#5b676a", "#fff0c4")} strokeWidth={9} />
          {/* flores do outro lado */}
          {Array.from({ length: 22 }, (_, i) => {
            const s = interpolate(f, [430 + i * 3, 454 + i * 3], [0, 1], calma);
            return (
              <g key={i} transform={`translate(${120 + ((i * 211) % 1500)} ${CHAO + 170 + ((i * 53) % 170)}) scale(${s * 1.15})`}>
                <path d="M 0 0 V -30" stroke="#2f7a4c" strokeWidth={6} strokeLinecap="round" />
                {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 9} cy={-36 + Math.sin((a * Math.PI) / 180) * 9} r={8} fill={["#fff4e0", "#ff9f86", "#ffe06a"][i % 3]} />)}
                <circle cy={-36} r={6} fill="#e8903c" />
              </g>
            );
          })}
          {/* sombra do muro e poeira */}
          <ellipse cx={wx} cy={CHAO + 40} rx={72} ry={11} fill="#0e1214" opacity={0.35} />

          {/* tijolos que caem para trás do caminho */}
          {TIJOLOS.map((t) => {
            const em = 238 + (8 - t.r) * 5 + t.k * 4 + ((t.n * 7) % 9);
            const q = interpolate(f, [em, em + 26 + t.r * 1.6], [0, 1], { ...trava, easing: Easing.in(Easing.quad) });
            const some = interpolate(f, [em + 40, em + 78], [1, 0], trava);
            const alvoX = t.x + 60 + ((t.n * 37) % 190) - 70;
            const alvoY = CHAO + (t.n % 2 ? -10 : 120) + ((t.n * 29) % 40);
            const fica = t.n % 4 === 1;
            const op = fica ? 1 : some;
            const luzinha = (t.n * 7) % 3;
            return op > 0 ? (
              <g key={t.n} transform={`translate(${t.x + (alvoX - t.x) * q} ${t.y + (alvoY + (fica ? 60 * (t.n % 2) : 0) - t.y) * q}) rotate(${(((t.n * 53) % 120) - 60) * q})`} opacity={op}>
                <rect x={-68} y={-33} width={136} height={66} rx={9} fill={c(["#59646a", "#4f5a5f", "#636e73"][luzinha], ["#c98d63", "#b97c54", "#d69c70"][luzinha])} />
                <path d="M -58 -24 H 56" stroke={c("#77838a", "#ecc09a")} strokeWidth={6} strokeLinecap="round" />
              </g>
            ) : null;
          })}
          {/* rachaduras antes da queda */}
          <path d="M 640 1590 L 700 1490 L 660 1410 L 760 1310 L 730 1220 L 800 1090 M 700 1490 L 820 1450 L 900 1360 M 760 1310 L 880 1270" stroke="#15191b" strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" fill="none" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - interpolate(f, [TOCA, 238], [0, 1], trava)} opacity={interpolate(f, [238, 246], [1, 0], trava) * (f > TOCA ? 1 : 0)} />
          {Array.from({ length: 16 }, (_, i) => {
            const t = interpolate(f, [262 + i * 4, 330 + i * 4], [0, 1], trava);
            return t > 0 && t < 1 ? <circle key={i} cx={500 + ((i * 131) % 840)} cy={CHAO - 10 - 130 * t} r={50 + 80 * t} fill={c("#8b9698", "#f6e2bd")} opacity={0.36 * (1 - t)} /> : null;
          })}

          {/* ondas do som */}
          {[0, 1, 2, 3].map((i) => {
            const t = ((f - TOCA + i * 11) % 44) / 44;
            return toca > 0.5 && f > TOCA ? <path key={i} d={`M ${wx + 190 + 210 * t} ${1290 - 60 - 90 * t} q ${40 + 40 * t} ${60 + 90 * t} 0 ${120 + 180 * t}`} stroke="#ffd36b" strokeWidth={10} strokeLinecap="round" fill="none" opacity={Math.sin(t * Math.PI) * toca} /> : null;
          })}

          <Boneco
            x={wx}
            y={CHAO + 40}
            esc={ESC}
            pes={passos(wx, ESC, 9 + 18 * anda)}
            inclina={inc}
            mao={mix(paz, mix(toca, { x: 14 + balanco, y: 13 - Math.abs(balanco) * 0.3 }, { x: 60, y: -92 }), { x: -56, y: -98 })}
            maoFundo={mix(paz, mix(toca, { x: 20 - balanco, y: 12 - Math.abs(balanco) * 0.3 }, { x: 42, y: -86 }), { x: 64, y: -102 })}
            dobra={1 - 1.5 * paz}
            dobraFundo={1 - 0.5 * paz}
            calca={["#33405e", "#4a5c84"]}
            sapato={["#3a2420", "#64402f"]}
            roupa={{ cor: c("#7a4a40", "#e8603f"), luz: c("#9a6a5c", "#ff9670"), manga: c("#663d35", "#c44c2e"), mangaFundo: c("#54322b", "#a33e25") }}
            cabeca={{ f, humor: interpolate(f, [0, 190, 250, 350, 420], [0.02, 0.2, 0.5, 0.8, 1], trava), noite: 0.25 * (1 - l), giro: interpolate(f, [0, 60, 100, 190, 212, 330, 360, 480], [10, 10, -24, -20, -8, -8, -4, -12], calma), fechado: (f > TOCA - 8 && f < 300) || f > 548 }}
          />
          {/* trombeta de chifre */}
          {toca > 0 && paz === 0 ? (
            <g transform={`translate(${wx} ${CHAO + 31}) scale(${ESC}) translate(0 -107) rotate(${inc})`} opacity={interpolate(toca, [0.3, 0.7], [0, 1], trava)}>
              <path d="M 26 -98 Q 74 -88 96 -132 Q 104 -146 128 -140 L 138 -92 Q 108 -92 98 -80 Q 72 -60 28 -90 Z" fill="#e9b03c" stroke="#a8702a" strokeWidth={4} strokeLinejoin="round" />
              <path d="M 128 -140 Q 152 -118 138 -92 Q 118 -110 128 -140 Z" fill="#fff0c4" stroke="#a8702a" strokeWidth={4} />
            </g>
          ) : null}
        </g>
      </g>
    </svg>
  );
};

export const PalavraMuralha: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#1c2226" }}>
    <Audio src={staticFile("palavra-muralha.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}>
      <Texto linhas={["Tem um muro", "no caminho?"]} dura={94} tamanho={122} claro modo="peso" />
    </Sequence>
    <Sequence from={96} durationInFrames={240}>
      <Versiculo dura={240} tamanho={116} tamanhoResto={69} grande={["“Pela fé caíram", "os muros", "de Jericó,"]} resto={["depois de serem rodeados", "durante sete dias.”"]} fonte="Hebreus 11:30" quandoFonte={128} />
    </Sequence>
    <Sequence from={344} durationInFrames={108}>
      <Texto linhas={["Deus derruba", "o que te trava."]} dura={108} tamanho={124} passo={6} claro />
    </Sequence>
    <Sequence from={462}>
      <Texto linhas={["Pode seguir", "em frente."]} dura={138} tamanho={140} passo={7} claro fica />
    </Sequence>
  </AbsoluteFill>
);
