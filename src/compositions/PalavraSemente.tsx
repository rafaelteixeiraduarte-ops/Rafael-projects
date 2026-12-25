import { AbsoluteFill, Audio, Easing, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Texto, Versiculo, trava } from "./PalavraAmanha";
import { Cabeca, Perna, Tronco, mistura } from "./PersonagemPalavra";

// Story bíblico (Gálatas 6:9): ele rega a terra e nada aparece, mas a raiz
// cresce escondida. No tempo certo, a árvore sobe e dá fruto.

const CHAO = 1440;
const SEMENTE = 700;
const BROTA = 486;
const ESC = 1.3;
const calma = { ...trava, easing: Easing.inOut(Easing.cubic) };
const salto = { ...trava, easing: Easing.bezier(0.2, 1.35, 0.4, 1) };

// [caminho, quadro inicial, duração, espessura]
const RAIZES: [string, number, number, number][] = [
  ["M 0 74 C -6 130 10 180 -2 250 C -8 300 6 340 0 400", 40, 380, 13],
  ["M -2 120 C -50 140 -90 150 -150 210 C -180 240 -200 250 -250 262", 120, 270, 9],
  ["M 2 130 C 50 150 100 150 150 200 C 190 236 220 240 270 246", 150, 260, 9],
  ["M 2 210 C -40 240 -80 270 -110 330", 210, 210, 7],
  ["M 2 220 C 50 250 80 290 120 344", 230, 200, 7],
  ["M -110 172 C -130 150 -170 140 -210 146", 260, 150, 5],
  ["M 110 168 C 140 140 180 136 214 150", 280, 150, 5],
  ["M -160 218 C -170 260 -190 290 -186 330", 300, 140, 5],
  ["M 170 218 C 184 260 200 280 206 326", 310, 130, 5],
];

const Regador: React.FC<{ derrama: number }> = ({ derrama }) => (
  <g transform={`rotate(${derrama * 30})`}>
    <path d="M 4 -4 Q 22 -34 46 -2" stroke="#7d93a3" strokeWidth={7} fill="none" strokeLinecap="round" />
    <path d="M 48 42 L 92 4" stroke="#7d93a3" strokeWidth={10} strokeLinecap="round" />
    <path d="M 82 -8 L 104 12 L 98 18 L 78 0 Z" fill="#a9bcc7" />
    <path d="M 0 0 L 52 0 L 57 56 L -5 56 Z" fill="#a9bcc7" />
    <path d="M 40 0 L 52 0 L 57 56 L 43 56 Z" fill="#c8d6dd" />
  </g>
);

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  // Dias e noites passando enquanto ele espera.
  const dia = interpolate(f, [0, 90, 352, 470, 600], [0.09, 0.11, 2.1, 2.11, 2.125], {
    ...trava,
    easing: Easing.bezier(0.4, 0, 0.6, 1),
  });
  const ang = dia * Math.PI * 2;
  const claro = Math.max(0, Math.min(1, 0.5 + Math.sin(ang) * 0.9));
  const c = (noite: string, d: string) => mistura(claro, noite, d);
  const astro = (a: number) => ({ cx: 540 - 600 * Math.cos(a), cy: CHAO - 40 - 330 * Math.sin(a) });

  const derrama =
    interpolate(f, [100, 118, 186, 204], [0, 1, 1, 0], calma) + interpolate(f, [236, 254, 330, 348], [0, 1, 1, 0], calma);
  const cresce = interpolate(f, [BROTA, BROTA + 46], [0, 1], salto);
  const broto = interpolate(f, [BROTA - 34, BROTA - 8], [0, 1], salto);
  const brilhoRaiz = interpolate(f, [360, 400, 480, 520], [0, 1, 1, 0.3], trava);

  const humor = interpolate(f, [0, 100, 250, 350, 440, BROTA, BROTA + 18], [0, 0.05, 0.35, 0.4, 0.55, 0.6, 1], trava);
  const cabeca = interpolate(f, [0, 90, 380, 460, BROTA, BROTA + 24], [17, 15, 12, 20, 16, -16], calma);
  const alegria = interpolate(f, [BROTA + 8, BROTA + 28], [0, 1], salto);
  const pulo = f > BROTA + 14 ? Math.abs(Math.sin((f - BROTA - 14) / 8)) * 16 * interpolate(f, [BROTA + 14, BROTA + 78], [1, 0], trava) : 0;
  const zoom = interpolate(f, [340, 420, 478, 530], [1, 1.09, 1.09, 1], calma);

  const px = 350;
  const hy = -106;
  // bico do regador (aprox.) até a terra
  const bico = { x: px + 172, y: CHAO - 122 };

  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="ceuS" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c("#0f1e3c", "#1f6687")} />
          <stop offset="0.5" stopColor={c("#1f3560", "#2f7f97")} />
          <stop offset="0.76" stopColor={c("#3b4f7c", "#8cc3b4")} />
        </linearGradient>
        <linearGradient id="terra" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6b412c" />
          <stop offset="1" stopColor="#33201a" />
        </linearGradient>
        <radialGradient id="aura">
          <stop offset="0" stopColor="#ffc766" stopOpacity={0.5} />
          <stop offset="1" stopColor="#ffc766" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ceuS)" />
      <g transform={`translate(600 1920) scale(${zoom}) translate(-600 -1920)`}>
        <circle {...astro(ang)} r={250} fill="url(#aura)" />
        <circle {...astro(ang)} r={62} fill="#ffe6a3" />
        <g transform={`translate(${astro(ang + Math.PI).cx} ${astro(ang + Math.PI).cy})`}>
          <path d="M 14 -46 A 48 48 0 1 0 46 22 A 40 40 0 0 1 14 -46 Z" fill="#dfe6f2" />
        </g>
        <path
          d={`M -200 ${CHAO} L -200 1300 C 60 1210 260 1250 470 1320 C 700 1390 900 1260 1300 1290 L 1300 ${CHAO} Z`}
          fill={c("#22375c", "#5fa08d")}
        />
        <path
          d={`M -200 ${CHAO} L -200 1390 C 120 1340 400 1400 640 1388 C 860 1376 1000 1340 1300 1370 L 1300 ${CHAO} Z`}
          fill={c("#1b2d4b", "#3f8272")}
        />

        {/* terra em corte */}
        <rect x={-200} y={CHAO} width={1500} height={600} fill="url(#terra)" />
        <path d={`M -200 ${CHAO + 190} C 200 ${CHAO + 150} 500 ${CHAO + 230} 1300 ${CHAO + 170} L 1300 2100 L -200 2100 Z`} fill="#2a1914" opacity={0.35} />
        {[[90, 90, 26], [250, 250, 34], [150, 380, 22], [985, 110, 30], [1010, 330, 24], [430, 120, 18], [890, 420, 30]].map(([x, y, r]) => (
          <path
            key={x}
            transform={`translate(${x} ${CHAO + y})`}
            d={`M ${-r} 4 Q ${-r} ${-r * 0.8} 0 ${-r * 0.75} Q ${r * 1.1} ${-r * 0.6} ${r} ${r * 0.2} Q ${r * 0.6} ${r * 0.7} ${-r * 0.4} ${r * 0.6} Z`}
            fill="#8a6350"
            opacity={0.55}
          />
        ))}
        {/* minhoca */}
        <path
          transform={`translate(${190 + f * 0.16} ${CHAO + 150})`}
          d={`M 0 0 ${[1, 2, 3, 4, 5, 6, 7].map((n) => `L ${n * 11} ${Math.sin(n * 0.95 - f / 9) * 8}`).join(" ")}`}
          stroke="#e39a8a"
          strokeWidth={13}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <rect x={-200} y={CHAO - 9} width={1500} height={22} fill={c("#23405a", "#4f9a5e")} />
        <ellipse cx={SEMENTE} cy={CHAO + 2} rx={92} ry={17} fill={mistura(Math.min(1, derrama), "#7a4b33", "#54301f")} />
        {Array.from({ length: 30 }, (_, i) => {
          const x = -40 + i * 40;
          if (Math.abs(x - SEMENTE) < 115) return null;
          const v = Math.sin(f / 20 + i) * 3;
          return (
            <path
              key={i}
              d={`M ${x} ${CHAO} q ${v} -16 ${v - 8} -28 M ${x + 7} ${CHAO} q 4 -20 ${v + 5} -${32 + (i % 3) * 8}`}
              stroke={c("#23405a", "#4f9a5e")}
              strokeWidth={6}
              strokeLinecap="round"
              fill="none"
            />
          );
        })}

        {/* semente e raízes */}
        <circle cx={SEMENTE} cy={CHAO + 210} r={360} fill="url(#aura)" opacity={brilhoRaiz * 0.8} />
        <g transform={`translate(${SEMENTE} ${CHAO})`}>
          {RAIZES.map(([d, ini, dur, w]) => {
            const t = interpolate(f, [ini, ini + dur], [0, 1], { ...trava, easing: Easing.out(Easing.quad) });
            return t > 0 ? (
              <path
                key={d}
                d={d}
                pathLength={1}
                strokeDasharray="1 1"
                strokeDashoffset={1 - t}
                stroke={mistura(brilhoRaiz, "#d9b98c", "#ffe2a0")}
                strokeWidth={w * (0.55 + 0.45 * t)}
                strokeLinecap="round"
                fill="none"
              />
            ) : null;
          })}
          <path d="M 0 36 C 24 40 26 78 0 88 C -26 78 -24 40 0 36 Z" fill="#e0a052" />
          <path d="M -7 48 Q -14 60 -8 72" stroke="#f6cd8c" strokeWidth={4} strokeLinecap="round" fill="none" />
          {/* broto rompendo a terra */}
          <path
            d="M 0 40 C -4 10 4 -20 0 -54"
            pathLength={1}
            strokeDasharray="1 1"
            strokeDashoffset={1 - Math.min(1, broto)}
            stroke={mistura(Math.max(0, Math.min(1, cresce * 3)), "#8fc45e", "#7b4a30")}
            strokeWidth={9 + 13 * cresce}
            strokeLinecap="round"
            fill="none"
          />
          <g transform={`translate(0 -52) scale(${Math.max(0, broto) * (1 - Math.min(1, cresce))})`} fill="#9ed069">
            <path d="M 0 0 C -10 -30 -40 -34 -52 -26 C -46 -4 -20 6 0 0 Z" />
            <path d="M 0 0 C 10 -30 40 -34 52 -26 C 46 -4 20 6 0 0 Z" />
          </g>
          {/* árvore com frutos */}
          {cresce > 0 ? (
            <g transform={`scale(${0.25 + 0.75 * cresce} ${cresce}) rotate(${Math.sin(f / 24) * 0.8})`}>
              <path d="M -30 6 C -14 -40 -20 -130 -16 -230 L 18 -230 C 20 -130 14 -40 34 6 Z" fill="#7b4a30" />
              <path d="M 0 -150 L -70 -240 M 2 -170 L 76 -260" stroke="#7b4a30" strokeWidth={15} strokeLinecap="round" />
              <g fill="#3f8f58">
                <circle cx={-98} cy={-268} r={84} />
                <circle cx={104} cy={-276} r={88} />
                <circle cx={0} cy={-300} r={112} />
                <circle cx={-52} cy={-372} r={82} />
                <circle cx={60} cy={-376} r={80} />
              </g>
              <g fill="#64b068">
                <circle cx={-70} cy={-386} r={50} />
                <circle cx={44} cy={-394} r={52} />
                <circle cx={-118} cy={-292} r={44} />
                <circle cx={92} cy={-310} r={46} />
              </g>
              {[[-110, -236], [-46, -300], [28, -250], [108, -242], [62, -344], [-78, -376], [6, -404], [138, -304]].map(([x, y], i) => {
                const m = interpolate(f, [BROTA + 34 + i * 3, BROTA + 50 + i * 3], [0, 1], salto);
                return (
                  <g key={i} transform={`translate(${x} ${y}) scale(${m})`}>
                    <circle r={21} fill="#f08a34" />
                    <circle cx={-6} cy={-7} r={6} fill="#ffc07a" />
                    <path d="M 0 -19 q 6 -12 17 -10 q -4 11 -17 10 Z" fill="#2f7348" />
                  </g>
                );
              })}
            </g>
          ) : null}
        </g>

        {/* água do regador */}
        {derrama > 0.7
          ? Array.from({ length: 15 }, (_, i) => {
              const t = ((f * 1.3 + i * 5.3) % 22) / 22;
              const lado = ((i * 7) % 5) - 2;
              return (
                <ellipse
                  key={i}
                  cx={bico.x + (178 + lado * 14) * t}
                  cy={bico.y - 60 * t + (CHAO - bico.y + 56) * t * t}
                  rx={4}
                  ry={8}
                  fill="#bfe6f2"
                />
              );
            })
          : null}

        {/* personagem */}
        <g transform={`translate(${px} ${CHAO - 10 - pulo}) scale(${ESC})`}>
          <Perna x={-17} y={0} hy={hy} cor="#2d3f63" sapato="#5a3527" />
          <Perna x={13} y={0} hy={hy} cor="#3c5482" sapato="#7a4a35" />
          <g transform={`translate(0 ${hy}) rotate(${6 - alegria * 6 + Math.sin(f / 30) * 0.8})`}>
            <path
              d={`M 4 -62 Q ${26 - 6 * alegria} ${-44 - 40 * alegria} ${50 - 6 * alegria} ${-38 - 104 * alegria}`}
              stroke="#8f3f52"
              strokeWidth={16}
              fill="none"
              strokeLinecap="round"
            />
            <circle cx={50 - 6 * alegria} cy={-38 - 104 * alegria} r={9} fill="#dba784" />
            <g transform="translate(-2 -116)">
              <Cabeca f={f} humor={humor} noite={(1 - claro) * 0.6} giro={cabeca} olharY={f < BROTA ? 2 : -1.5} />
            </g>
            <Tronco cor="#b24f63" luz="#d97a82" />
            <g transform={`translate(${56 - 10 * alegria} ${-40 + 44 * alegria})`}>
              <Regador derrama={derrama} />
            </g>
            <path
              d={`M 0 -62 Q ${22 - 6 * alegria} ${-26 + 6 * alegria} ${62 - 10 * alegria} ${-46 + 42 * alegria}`}
              stroke="#9c4458"
              strokeWidth={17}
              fill="none"
              strokeLinecap="round"
            />
            <circle cx={64 - 10 * alegria} cy={-46 + 42 * alegria} r={9.5} fill="#f2c6a5" />
          </g>
        </g>
      </g>
    </svg>
  );
};

export const PalavraSemente: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#1f6687" }}>
    <Audio src={staticFile("palavra-semente.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={96}>
      <Texto linhas={["Parece que", "nada está", "acontecendo?"]} dura={96} tamanho={128} claro modo="peso" />
    </Sequence>
    <Sequence from={98} durationInFrames={258}>
      <Versiculo
        dura={258}
        tamanho={112}
        tamanhoResto={74}
        grande={["“E não nos", "cansemos de", "fazer o bem,"]}
        resto={["pois no tempo próprio", "colheremos, se não", "desanimarmos.”"]}
        fonte="Gálatas 6:9"
      />
    </Sequence>
    <Sequence from={362} durationInFrames={116}>
      <Texto
        linhas={["A raiz cresce", "antes de", "aparecer."]}
        dura={116}
        tamanho={128}
        passo={4}
        claro
        apoio={[{ texto: "Continue regando.", em: 44 }]}
      />
    </Sequence>
    <Sequence from={484}>
      <Texto linhas={["Não desista.", "No tempo certo,", "vai dar fruto."]} dura={116} tamanho={114} passo={5} claro fica />
    </Sequence>
  </AbsoluteFill>
);
