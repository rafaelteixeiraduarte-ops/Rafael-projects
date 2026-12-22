import {
  AbsoluteFill,
  Audio,
  continueRender,
  delayRender,
  interpolate,
  random,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// Reel do Mestre das TV's: "Tem som, mas não tem imagem?" (teste da lanterna).
// Vertical 1080x1920, 20 s. O vídeo inteiro é a TV do mascote: moldura, tela e botões.

const L = "#F2762E";
const P = "#141416";
const B = "#FFF8F1";
const CZ = "#6B6B74";

const fontes = delayRender("Fontes");
if (typeof document !== "undefined") {
  Promise.all(
    [
      ["Bevan", "400", "Bevan-400"],
      ["Lexend", "600", "Lexend-600"],
      ["Lexend", "700", "Lexend-700"],
    ].map(async ([nome, weight, arq]) => {
      const f = new FontFace(nome, `url(${staticFile(`mestre/${arq}.woff2`)})`, {
        weight,
      });
      (document.fonts as unknown as Set<FontFace>).add(await f.load());
    }),
  ).finally(() => continueRender(fontes));
}

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const T1 = 105; // começa o teste
const T2 = 360; // por dentro da TV
const T3 = 480; // chama o Mestre
const FIM = 600;

// ---------- Moldura (igual às capas dos posts) ----------
const Moldura: React.FC<{
  moldura: string;
  tela: string;
  botao: string;
  canal: string;
  children: React.ReactNode;
}> = ({ moldura, tela, botao, canal, children }) => (
  <AbsoluteFill style={{ backgroundColor: moldura }}>
    <div
      style={{
        position: "absolute",
        inset: "40px 40px 250px",
        borderRadius: 120,
        overflow: "hidden",
        background: tela,
      }}
    >
      {/* coordenadas internas: 1000 x 1630 */}
      <div
        style={{
          position: "absolute",
          top: 130,
          left: 70,
          font: "700 40px Lexend",
          color: moldura === L ? B : P,
        }}
      >
        {canal}
      </div>
      {children}
    </div>
    <div
      style={{
        position: "absolute",
        left: 120,
        right: 120,
        bottom: 80,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        font: "600 44px Lexend",
        color: moldura === L ? P : B,
      }}
    >
      <i style={{ width: 96, height: 96, borderRadius: 48, background: botao }} />
      @mestredastvs_
      <i style={{ width: 96, height: 96, borderRadius: 48, background: botao }} />
    </div>
  </AbsoluteFill>
);

// Título com linhas que sobem; "*" marca a linha de destaque
const Titulo: React.FC<{
  linhas: string[];
  tam?: number;
  top?: number;
  escuro?: boolean;
  imediato?: boolean;
}> = ({ linhas, tam = 120, top = 205, escuro = true, imediato }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ position: "absolute", left: 70, top, fontFamily: "Bevan" }}>
      {linhas.map((l, i) => {
        const s = spring({
          frame: frame - i * 5 + (imediato ? 60 : 0),
          fps,
          config: { damping: 15, stiffness: 170 },
        });
        const k = l[0] === "*";
        return (
          <div
            key={l}
            style={{
              width: "fit-content",
              whiteSpace: "nowrap",
              fontSize: tam,
              lineHeight: 1.13,
              transform: `translateY(${(1 - s) * 70}px)`,
              opacity: Math.min(1, s * 1.6),
              color: escuro ? (k ? L : B) : k ? B : P,
              ...(k && !escuro
                ? {
                    background: P,
                    padding: "0 26px 6px",
                    marginLeft: -16,
                    marginTop: 10,
                    borderRadius: 22,
                  }
                : {}),
            }}
          >
            {k ? l.slice(1) : l}
          </div>
        );
      })}
    </div>
  );
};

// ---------- TV moderna ----------
const Paisagem: React.FC = () => (
  <>
    <rect width="744" height="444" fill="#8FD3EE" />
    <circle cx="560" cy="110" r="56" fill="#FFD75E" />
    <path d="M0 330L190 150 340 300 460 210 744 400V444H0z" fill="#2F7D5B" />
    <path d="M0 390Q370 300 744 400V444H0z" fill="#54AE6B" />
  </>
);

const Tv: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 900 640" width="940" style={{ overflow: "visible" }}>
    <path
      d="M280 518l-40 84M620 518l40 84"
      stroke={CZ}
      strokeWidth="22"
      strokeLinecap="round"
    />
    <rect
      x="60"
      y="30"
      width="780"
      height="480"
      rx="26"
      fill="#050506"
      stroke={CZ}
      strokeWidth="16"
    />
    <svg x="78" y="48" width="744" height="444" viewBox="0 0 744 444">
      {children}
    </svg>
  </svg>
);

// Ondas de som e notas saindo da TV (o som funciona o tempo todo)
const Som: React.FC<{ forca: number }> = ({ forca }) => {
  const frame = useCurrentFrame();
  return (
    <svg
      viewBox="0 0 1000 1630"
      width="1000"
      height="1630"
      style={{ position: "absolute", inset: 0, opacity: forca }}
    >
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const c = ((frame + i * 17) % 102) / 102;
        const x = [150, 830, 330, 700, 90, 900][i] + Math.sin(frame / 9 + i) * 18;
        return (
          <g
            key={i}
            transform={`translate(${x} ${880 - c * 210}) rotate(${Math.sin(frame / 8 + i * 2) * 14}) scale(1.25)`}
            opacity={Math.sin(c * Math.PI)}
            fill={L}
          >
            <ellipse cx="0" cy="30" rx="17" ry="13" transform="rotate(-18 0 30)" />
            <path d="M11 28V-34L46-22V-6L18-16V28z" />
          </g>
        );
      })}
    </svg>
  );
};

// ---------- Cenas 1 e 2: a mesma TV na sala ----------
const Sala: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // a luz da sala apaga com o "clique" (quadro 129)
  const luz = interpolate(frame, [128, 132], [1, 0], clamp);
  // celular com a lanterna
  const entra = spring({
    frame: frame - 180,
    fps,
    config: { damping: 18, stiffness: 90 },
  });
  const acesa = frame >= 198;
  // posição da lanterna na tela da TV (coordenadas 744 x 444)
  const lx = interpolate(frame, [198, 250, 300, 355], [560, 560, 190, 520], {
    ...clamp,
    easing: (x) => x * x * (3 - 2 * x),
  });
  const ly = 215 + Math.sin(frame / 14) * 22;
  const ve = acesa ? interpolate(frame, [198, 214, 256, 272], [0.12, 0.2, 0.2, 0.62], clamp) : 0;
  const batida = 1 + 0.012 * Math.max(0, Math.cos((frame / 15) * 2 * Math.PI));
  const esc = 940 / 900;
  const telaX = 30 + 78 * esc;
  const telaY = 790 + 48 * esc;
  return (
    <Moldura
      moldura={L}
      botao={P}
      canal="CANAL 2 · DEFEITOS"
      tela={`radial-gradient(circle at 50% 60%, rgb(${20 + luz * 74},${20 + luz * 40},${22 + luz * 14}) 0%, ${P} 75%)`}
    >
      <Sequence durationInFrames={T1} layout="none">
        <Titulo linhas={["Tem som,", "mas não", "*tem imagem?"]} tam={114} imediato />
      </Sequence>
      <Sequence from={T1} durationInFrames={72} layout="none">
        <Titulo linhas={["Teste da", "lanterna:", "*apaga a luz"]} />
      </Sequence>
      <Sequence from={T1 + 72} durationInFrames={83} layout="none">
        <Titulo linhas={["Encosta", "a lanterna", "*na tela"]} />
      </Sequence>
      <Sequence from={T1 + 155} durationInFrames={T2 - T1 - 155} layout="none">
        <Titulo linhas={["Apareceu", "uma imagem", "*fraquinha?"]} tam={114} />
      </Sequence>

      <div
        style={{
          position: "absolute",
          left: 30,
          top: 790,
          transform: `scale(${frame < T1 ? batida : 1})`,
          transformOrigin: "50% 45%",
        }}
      >
        <Tv>
          <defs>
            <radialGradient id="foco">
              <stop offset="0" stopColor="#fff" />
              <stop offset="0.65" stopColor="#fff" stopOpacity="0.75" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </radialGradient>
            <mask id="lanterna">
              <circle cx={lx} cy={ly} r="205" fill="url(#foco)" />
            </mask>
          </defs>
          {acesa ? (
            <g mask="url(#lanterna)">
              <rect width="744" height="444" fill="#4A4438" />
              <g opacity={ve}>
                <Paisagem />
              </g>
            </g>
          ) : null}
          {frame < T1 ? (
            <g transform="translate(262 118) scale(1.1)">
              <path d="M0 65h45l60-55v190L45 145H0z" fill={L} />
              {[0, 1].map((i) => (
                <path
                  key={i}
                  d={i ? "M185 25q75 80 0 160" : "M140 60q38 45 0 90"}
                  fill="none"
                  stroke={L}
                  strokeWidth="19"
                  strokeLinecap="round"
                  opacity={Math.floor(frame / 7.5) % 3 >= i + 1 ? 1 : 0.28}
                />
              ))}
            </g>
          ) : null}
        </Tv>
      </div>
      <Som forca={interpolate(frame, [0, 6, T1, T1 + 20], [0.7, 1, 1, 0.45], clamp)} />

      {/* celular */}
      {frame >= 180 ? (
        <div
          style={{
            position: "absolute",
            left: telaX + lx * esc - 60,
            top: telaY + ly * esc + 20 + (1 - entra) * 900,
            transform: "rotate(-14deg)",
            transformOrigin: "60px 50px",
          }}
        >
          <svg width="250" height="500" viewBox="0 0 250 500" style={{ overflow: "visible" }}>
            {acesa ? (
              <circle cx="60" cy="55" r="75" fill="#FFF3C4" opacity={0.35} />
            ) : null}
            <rect x="5" y="5" width="240" height="490" rx="44" fill="#2B2B31" stroke={B} strokeWidth="9" />
            <rect x="26" y="24" width="150" height="70" rx="35" fill={P} />
            <circle cx="60" cy="58" r="22" fill={acesa ? "#FFFBE6" : "#55555C"} />
            <circle cx="136" cy="58" r="22" fill="#33333A" stroke="#55555C" strokeWidth="6" />
          </svg>
        </div>
      ) : null}
    </Moldura>
  );
};

// ---------- Cena 3: por dentro da TV ----------
const Dentro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const abre = spring({ frame: frame - 4, fps, config: { damping: 16, stiffness: 80 } });
  const conserto = frame >= 60;
  const Camada: React.FC<{ i: number; cor: string; nome: string; children?: React.ReactNode }> = ({
    i,
    cor,
    nome,
    children,
  }) => (
    <g transform={`translate(${395 + (i * 205 - 307) * abre} ${i === 1 ? -28 * abre : 0})`}>
      <path
        d="M0 130L210 40V470L0 560z"
        fill={cor}
        stroke={P}
        strokeWidth="14"
        strokeLinejoin="round"
      />
      {children}
      <text
        x="100"
        y="650"
        textAnchor="middle"
        fontFamily="Lexend"
        fontWeight="700"
        fontSize="46"
        fill={P}
        opacity={abre * (i === 1 ? 1 : 0.75)}
      >
        {nome}
      </text>
    </g>
  );
  return (
    <Moldura moldura={P} tela={L} botao={L} canal="CANAL 2 · DEFEITOS">
      {conserto ? (
        <Sequence from={60} layout="none">
          <Titulo escuro={false} linhas={["Muitas vezes", "*tem conserto!"]} tam={112} />
        </Sequence>
      ) : (
        <Titulo escuro={false} linhas={["Pode ser", "a luz de trás", "*da tela"]} />
      )}
      <svg
        viewBox="0 0 1000 720"
        width="1000"
        height="720"
        style={{ position: "absolute", left: 0, top: 690, overflow: "visible" }}
      >
        <Camada i={0} cor="#3E8E5A" nome="placas">
          <g fill={P}>
            <path d="M45 190l65-28v95l-65 28zM45 350l120-51v65L45 415z" />
          </g>
        </Camada>
        <Camada i={1} cor={P} nome="luz">
          {[0, 1, 2, 3, 4].map((r) =>
            [0, 1, 2].map((c) => {
              const on = conserto && frame >= 60 + r * 3;
              // antes do conserto, algumas piscam sem firmar
              const pisca = random(`${r}${c}${Math.floor(frame / 3)}`) > 0.82;
              return (
                <circle
                  key={`${r}${c}`}
                  cx={48 + c * 56}
                  cy={175 + r * 78 - c * 24}
                  r={on ? 19 : 15}
                  fill={on ? "#FFE27A" : pisca ? "#9A8240" : "#4A4A50"}
                  style={on ? { filter: "drop-shadow(0 0 14px #FFD75E)" } : undefined}
                />
              );
            }),
          )}
        </Camada>
        <Camada i={2} cor={B} nome="difusor" />
        <Camada i={3} cor={conserto ? "#8FD3EE" : "#26262B"} nome="tela">
          {conserto ? (
            <>
              <path d="M7 430L95 270 203 345V466L7 550z" fill="#2F7D5B" />
              <circle cx="150" cy="150" r="26" fill="#FFD75E" />
            </>
          ) : null}
        </Camada>
      </svg>
    </Moldura>
  );
};

// ---------- Mascote ----------
const Braco: React.FC<{ d: string; x: number; y: number }> = ({ d, x, y }) => (
  <>
    <path d={d} fill="none" stroke={B} strokeWidth="62" strokeLinecap="round" />
    <path d={d} fill="none" stroke={P} strokeWidth="40" strokeLinecap="round" />
    <g transform={`translate(${x} ${y})`}>
      <path
        d="M-44 18C-58-10-46-44-16-50C8-58 44-46 48-14C52 18 34 46 2 48C-20 50-36 40-44 18Z"
        fill={B}
        stroke={P}
        strokeWidth="8"
      />
      <path
        d="M-22-46C-26-30-24-18-18-8M6-52C2-36 4-22 8-10M30-40C26-28 28-16 32-8M-40 10C-20 4 0 8 6 22"
        fill="none"
        stroke={P}
        strokeWidth="7"
        strokeLinecap="round"
      />
    </g>
  </>
);

const Mascote: React.FC = () => {
  const frame = useCurrentFrame();
  const pisca = frame % 48 > 43 ? 0.12 : 1;
  const boca = 0.72 + 0.28 * Math.abs(Math.sin(frame / 4.2));
  const aceno = Math.sin(frame / 4.5) * 9;
  const liga = interpolate(frame, [2, 12], [0, 1], clamp);
  return (
    <svg viewBox="-50 0 710 500" width="860" style={{ overflow: "visible" }}>
      <g transform={`rotate(${-aceno * 0.6} 120 330)`}>
        <Braco d="M120 330C70 350 30 320 20 250" x={18} y={196} />
      </g>
      <g transform={`rotate(${aceno} 480 330)`}>
        <Braco d="M480 330C530 350 570 320 580 250" x={582} y={196} />
      </g>
      <g transform={`rotate(${aceno * 0.25} 300 130)`}>
        <g fill="none" strokeLinecap="round">
          <path d="M275 130L215 40M325 130L385 40" stroke={B} strokeWidth="34" />
          <path d="M275 130L215 40M325 130L385 40" stroke={P} strokeWidth="14" />
        </g>
        <circle cx="212" cy="36" r="22" fill={P} stroke={B} strokeWidth="10" />
        <circle cx="388" cy="36" r="22" fill={P} stroke={B} strokeWidth="10" />
      </g>
      <g fill={P} stroke={B} strokeWidth="10">
        <path d="M235 440h40v40H175c0-26 26-40 60-40zM365 440h-40v40h100c0-26-26-40-60-40z" />
        <rect x="105" y="105" width="390" height="345" rx="66" />
      </g>
      <rect x="142" y="140" width="316" height="222" rx="50" fill="#050506" stroke={B} strokeWidth="8" />
      {/* a tela do mascote abre como TV antiga */}
      <g transform={`translate(300 251) scale(${Math.min(1, 0.2 + liga * 1.2)} ${Math.max(0.02, liga)}) translate(-300 -251)`}>
        <rect x="146" y="144" width="308" height="214" rx="46" fill={L} />
        {[245, 355].map((x) => (
          <g key={x} transform={`translate(${x} 215) scale(1 ${pisca})`}>
            <ellipse rx="19" ry="30" fill={P} />
            <ellipse cx="6" cy="-11" rx="6" ry="9" fill={B} />
          </g>
        ))}
        <g transform={`translate(0 262) scale(1 ${boca}) translate(0 -262)`}>
          <path d="M212 262C260 282 340 282 388 262C384 318 346 344 300 344C254 344 216 318 212 262Z" fill={P} />
          <path d="M256 326C270 306 330 306 344 326C332 338 318 344 300 344C282 344 268 338 256 326Z" fill="#E2452B" />
        </g>
      </g>
      <circle cx="172" cy="406" r="19" fill={L} />
      <circle cx="428" cy="406" r="19" fill={L} />
      <path d="M215 406H385" stroke={L} strokeWidth="11" strokeLinecap="round" />
    </svg>
  );
};

// ---------- Cena 4: chamada ----------
const Chamada: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sobe = (d: number) => spring({ frame: frame - d, fps, config: { damping: 14, stiffness: 130 } });
  const pulo = Math.abs(Math.sin((frame / 15) * Math.PI)) * 16;
  return (
    <Moldura moldura={L} tela={P} botao={P} canal="CANAL 1 · A LOJA">
      <Titulo linhas={["Chama", "*o Mestre!"]} tam={156} />
      <div
        style={{
          position: "absolute",
          left: 70,
          top: 622 + (1 - sobe(2)) * 500 - pulo,
        }}
      >
        <Mascote />
      </div>
      <div
        style={{
          position: "absolute",
          left: 70,
          right: 70,
          top: 1262,
          transform: `translateY(${(1 - sobe(16)) * 300}px)`,
          opacity: Math.min(1, sobe(16) * 1.5),
          background: L,
          color: P,
          borderRadius: 40,
          padding: "26px 0 30px",
          textAlign: "center",
          font: "700 84px/1.1 Lexend",
        }}
      >
        <div style={{ font: "700 46px/1.25 Lexend" }}>Orçamento grátis no WhatsApp</div>
        (24) 98154-9445
      </div>
    </Moldura>
  );
};

// Chiado de troca de canal entre as cenas
const Chiado: React.FC = () => {
  const frame = useCurrentFrame();
  const corte = [T1, T2, T3].find((c) => frame >= c - 3 && frame < c + 4);
  if (corte === undefined || corte === T1) return null;
  return (
    <div
      style={{
        position: "absolute",
        inset: "40px 40px 250px",
        borderRadius: 120,
        overflow: "hidden",
        background: "#2B2B30",
      }}
    >
      {new Array(46).fill(0).map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: i * 36,
            left: -200 + random(`x${i}-${frame}`) * 260,
            width: 1400,
            height: 8 + random(`h${i}-${frame}`) * 26,
            background: `repeating-linear-gradient(90deg, ${B} 0 ${6 + random(`a${i}${frame}`) * 26}px, ${P} 0 ${30 + random(`b${i}${frame}`) * 44}px)`,
            opacity: 0.35 + random(`o${i}-${frame}`) * 0.5,
          }}
        />
      ))}
    </div>
  );
};

export const MestreLanterna: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: P }}>
    <Audio src={staticFile("mestre/lanterna.wav")} />
    <Sequence durationInFrames={T2}>
      <Sala />
    </Sequence>
    <Sequence from={T2} durationInFrames={T3 - T2}>
      <Dentro />
    </Sequence>
    <Sequence from={T3} durationInFrames={FIM - T3}>
      <Chamada />
    </Sequence>
    <Chiado />
  </AbsoluteFill>
);
