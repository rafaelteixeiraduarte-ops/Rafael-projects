import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  Sequence,
  continueRender,
  delayRender,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";

export const AZUL = "#18233f";
const espera = delayRender("fonte Gabarito");
new FontFace("GabaritoVespera", `url(${staticFile("vespera/gabarito.woff2")})`, { weight: "400 900" })
  .load()
  .then((f) => {
    (document.fonts as unknown as { add: (x: FontFace) => void }).add(f);
    continueRender(espera);
  });

export const lim = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const sai = Easing.bezier(0.16, 1, 0.3, 1);
const pula = Easing.bezier(0.34, 1.5, 0.64, 1);

export const ABERTURA = 90;
export const PERGUNTA = 195;
export const FIM = 120;
export const DURACAO = ABERTURA + PERGUNTA * 3 + FIM;
const REVELA = 135;

export const Entra: React.FC<{ de?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ de = 0, children, style }) => {
  const f = useCurrentFrame();
  return (
    <div
      style={{
        textWrap: "balance",
        opacity: interpolate(f, [de, de + 8], [0, 1], lim),
        translate: `0px ${interpolate(f, [de, de + 16], [70, 0], { ...lim, easing: sai })}px`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const Figura: React.FC<{ nome: string; de?: number; tam?: number; style?: React.CSSProperties }> = ({ nome, de = 6, tam = 400, style }) => {
  const f = useCurrentFrame();
  return (
    <Img
      src={staticFile(`vespera/${nome}.svg`)}
      style={{
        width: tam,
        height: tam,
        scale: String(interpolate(f, [de, de + 16], [0, 1], { ...lim, easing: pula })),
        rotate: `${Math.sin(f / 14) * 3}deg`,
        ...style,
      }}
    />
  );
};

// A viatura aponta para a esquerda: entra pela direita e atravessa a tela.
export const Viatura: React.FC = () => {
  const f = useCurrentFrame();
  const x = interpolate(f, [0, 22, 74, 100], [560, 440, 250, -620], { ...lim, easing: Easing.bezier(0.45, 0, 0.55, 1) });
  const luz = Math.floor(f / 8) % 2;
  return (
    <div style={{ position: "absolute", left: 0, top: 1010, translate: `${x}px ${Math.abs(Math.sin(f / 3)) * -8}px` }}>
      <div
        style={{
          position: "absolute",
          left: 159,
          top: 30,
          width: 200,
          height: 200,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${luz ? "rgba(255,70,80,.75)" : "rgba(80,150,255,.75)"}, transparent 68%)`,
        }}
      />
      <Img src={staticFile("vespera/police-car.svg")} style={{ width: 480, height: 480, position: "relative" }} />
    </div>
  );
};

export const Logo: React.FC<{ acento: string; tam?: number }> = ({ acento, tam = 76 }) => (
  <span style={{ fontSize: tam, fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1 }}>
    v
    <span style={{ position: "relative", display: "inline-block" }}>
      <span
        style={{
          position: "absolute",
          left: "0.13em",
          top: "0.02em",
          width: "0.34em",
          height: "0.115em",
          background: acento,
          rotate: "-38deg",
          borderRadius: "0.03em",
        }}
      />
      e
    </span>
    spera
  </span>
);

// Margens: o Instagram cobre o topo, a base e a lateral direita do Reel.
export const Tela: React.FC<{ fundo: string; cor?: string; children: React.ReactNode }> = ({ fundo, cor = AZUL, children }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        background: fundo,
        color: cor,
        fontFamily: "GabaritoVespera",
        padding: "270px 150px 430px 88px",
        clipPath: `circle(${interpolate(f, [0, 14], [0, 130], { ...lim, easing: sai })}% at 50% 50%)`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export const h1: React.CSSProperties = { fontSize: 128, lineHeight: 1, fontWeight: 800, letterSpacing: "-0.03em", textWrap: "balance" };

type P = { n: number; fundo: string; figura: string; pergunta: string; opcoes: string[]; certa: number; porque: string };

const Pergunta: React.FC<P> = ({ n, fundo, figura, pergunta, opcoes, certa, porque }) => {
  const f = useCurrentFrame();
  const abriu = f >= REVELA;
  const resta = 3 - Math.floor((f - 45) / 30);
  return (
    <Tela fundo={fundo}>
      <Entra de={4} style={{ ...h1, fontSize: 100, minHeight: 310 }}>
        {pergunta}
      </Entra>
      <div style={{ display: "grid", gap: 26, marginTop: 40 }}>
        {opcoes.map((o, i) => {
          const ok = abriu && i === certa;
          return (
            <Entra key={o} de={14 + i * 5}>
              <div
                style={{
                  background: ok ? "#1f7a45" : "#fff",
                  color: ok ? "#fff" : AZUL,
                  borderRadius: 32,
                  padding: "34px 40px",
                  fontSize: 62,
                  fontWeight: 700,
                  lineHeight: 1.1,
                  display: "flex",
                  gap: 30,
                  opacity: abriu && !ok ? 0.45 : 1,
                  scale: String(ok ? interpolate(f, [REVELA, REVELA + 6, REVELA + 16], [1, 1.06, 1.02], lim) : 1),
                }}
              >
                <span style={{ color: ok ? "#fff" : "#c8321f" }}>{"ABC"[i]}</span>
                {o}
              </div>
            </Entra>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 88, right: 150, top: 1115, height: 290 }}>
        {abriu ? (
          <div style={{ display: "flex", alignItems: "center", gap: 36 }}>
            <Entra de={REVELA + 4} style={{ fontSize: 54, lineHeight: 1.2, fontWeight: 600, flex: 1 }}>
              {porque}
            </Entra>
            <Figura nome={figura} de={REVELA + 2} tam={250} />
          </div>
        ) : f >= 45 ? (
          <div
            style={{
              fontSize: 240,
              lineHeight: 1.1,
              fontWeight: 900,
              textAlign: "center",
              scale: String(interpolate((f - 45) % 30, [0, 8], [1.35, 1], { ...lim, easing: sai })),
            }}
          >
            {resta}
          </div>
        ) : null}
      </div>
      <div style={{ position: "absolute", left: 88, right: 150, top: 1420, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Logo acento="#c8321f" tam={64} />
        <span style={{ fontSize: 46, fontWeight: 700 }}>{n} de 3</span>
      </div>
    </Tela>
  );
};

const PERGUNTAS: P[] = [
  {
    n: 1,
    fundo: "#ffd45c",
    figura: "classical-building",
    pergunta: "Pela Lei Orgânica, quantos vereadores?",
    opcoes: ["15", "17", "21"],
    certa: 1,
    porque: "São 17. Está no artigo 38.",
  },
  {
    n: 2,
    fundo: "#cfe6da",
    figura: "world-map",
    pergunta: "Qual cidade não saiu de Resende?",
    opcoes: ["Itatiaia", "Porto Real", "Quatis"],
    certa: 2,
    porque: "Quatis saiu de Barra Mansa.",
  },
  {
    n: 3,
    fundo: "#d5e2f3",
    figura: "airplane-departure",
    pergunta: "Prefeito fora: licença só acima de…",
    opcoes: ["10 dias", "15 dias", "30 dias"],
    certa: 1,
    porque: "Mais de 15 dias, só com licença da Câmara. Artigo 73.",
  },
];

export const ReelResende: React.FC = () => (
  <AbsoluteFill style={{ background: AZUL }}>
    <Audio src={staticFile("vespera/resende-trilha.wav")} />
    <Sequence durationInFrames={ABERTURA + 15}>
      <AbsoluteFill style={{ background: AZUL, color: "#fff", fontFamily: "GabaritoVespera", padding: "300px 150px 430px 88px" }}>
        <div style={{ ...h1, fontSize: 122 }}>Você passa na Guarda Municipal de Resende?</div>
        <Entra de={18} style={{ fontSize: 66, fontWeight: 600, marginTop: 44, lineHeight: 1.2 }}>
          3 perguntas.
          <br />3 segundos cada.
        </Entra>
        <Viatura />
      </AbsoluteFill>
    </Sequence>
    {PERGUNTAS.map((p, i) => (
      <Sequence key={p.n} from={ABERTURA + i * PERGUNTA} durationInFrames={PERGUNTA + 15}>
        <Pergunta {...p} />
      </Sequence>
    ))}
    <Sequence from={ABERTURA + 3 * PERGUNTA}>
      <Tela fundo="#c8321f" cor="#fff">
        <Entra de={2} style={{ ...h1, fontSize: 150 }}>
          Acertou quantas?
        </Entra>
        <Entra de={14} style={{ fontSize: 68, fontWeight: 600, marginTop: 44, lineHeight: 1.22 }}>
          Comente aqui embaixo e siga para treinar mais.
        </Entra>
        <Figura nome="trophy" de={20} tam={380} style={{ position: "absolute", right: 170, top: 960 }} />
        <Entra de={28} style={{ position: "absolute", left: 88, top: 1370 }}>
          <Logo acento="#ffd45c" tam={110} />
        </Entra>
      </Tela>
    </Sequence>
  </AbsoluteFill>
);
