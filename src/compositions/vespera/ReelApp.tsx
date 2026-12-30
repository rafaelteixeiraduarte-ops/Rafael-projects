import React from "react";
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { AZUL, Entra, Figura, Logo, Tela, h1, lim, sai } from "./ReelResende";

// Telas reais do aplicativo (360 x 720). E é a escala da tela dentro do vídeo.
const LARG = 812;
const E = LARG / 360;
const CENAS = [105, 90, 90, 105, 105, 90, 105, 135];
export const DURACAO_APP = CENAS.reduce((a, b) => a + b, 0);
const inicio = (i: number) => CENAS.slice(0, i).reduce((a, b) => a + b, 0);
const suave = { ...lim, easing: Easing.inOut(Easing.cubic) };
const titulo: React.CSSProperties = { ...h1, fontSize: 104 };

type Troca = [de: number, tela: string];

const Celular: React.FC<{ telas: Troca[]; toque?: [quadro: number, x: number, y: number]; entra?: boolean; rola?: [number, number, number]; topo?: number; de?: number }> = ({ telas, toque, entra = true, rola, topo = 600, de = 0 }) => {
  const f = useCurrentFrame();
  const atual = [...telas].reverse().find(([de]) => f >= de) ?? telas[0];
  const y = rola ? interpolate(f, [rola[0], rola[1]], [-de * E, -rola[2] * E], suave) : 0;
  const dedo = toque ? interpolate(f, [toque[0] - 16, toque[0]], [260, 0], { ...lim, easing: sai }) : 0;
  const aperta = toque ? interpolate(f, [toque[0], toque[0] + 4, toque[0] + 10], [1, 0.78, 1], lim) : 1;
  return (
    <div
      style={{
        position: "absolute",
        left: 70,
        top: topo,
        width: LARG + 36,
        height: 720 * E + 36,
        padding: 18,
        borderRadius: 76,
        background: "#0b1122",
        translate: `0px ${entra ? interpolate(f, [2, 22], [1300, 0], { ...lim, easing: sai }) : 0}px`,
      }}
    >
      <div style={{ position: "relative", width: LARG, height: 720 * E, borderRadius: 60, overflow: "hidden", background: "#fff" }}>
        {telas.map(([, t]) => (
          <Img key={t} src={staticFile(`vespera/app/${t}.png`)} style={{ position: "absolute", width: LARG, translate: `0px ${y}px`, visibility: t === atual[1] ? "visible" : "hidden" }} />
        ))}
        {toque && f < toque[0] + 16 ? (
          <div
            style={{
              position: "absolute",
              left: toque[1] * E - 50,
              top: toque[2] * E - 50 + dedo,
              width: 100,
              height: 100,
              borderRadius: "50%",
              background: "rgba(200,50,31,.55)",
              border: "7px solid #fff",
              opacity: interpolate(f, [toque[0] - 16, toque[0] - 10, toque[0] + 10, toque[0] + 16], [0, 1, 1, 0], lim),
              scale: String(aperta),
            }}
          />
        ) : null}
      </div>
    </div>
  );
};

// Sem abertura em círculo: a primeira imagem já aparece inteira, e a segunda continua a mesma tela.
const Fixa: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: "#ffd45c", color: AZUL, fontFamily: "GabaritoVespera", padding: "270px 150px 430px 88px" }}>{children}</AbsoluteFill>
);

const Cena: React.FC<{ i: number; children: React.ReactNode }> = ({ i, children }) => (
  <Sequence from={inicio(i)} durationInFrames={CENAS[i] + (i > 0 && i < CENAS.length - 1 ? 15 : 0)}>
    {children}
  </Sequence>
);

const ITENS: [string, string][] = [
  ["writing-hand", "432 questões comentadas"],
  ["open-book", "17 aulas curtas"],
  ["card-index-dividers", "96 cartões de memória"],
  ["world-map", "19 mapas mentais"],
];

const Palavra: React.FC = () => {
  const f = useCurrentFrame();
  const pulso = f > 30 ? interpolate((f - 30) % 15, [0, 4, 14], [1, 1.06, 1], lim) : 1;
  return (
    <div style={{ background: "#fff", color: "#c8321f", borderRadius: 40, padding: "14px 60px 26px", fontSize: 250, lineHeight: 1, fontWeight: 900, marginTop: 24, scale: String(pulso), transformOrigin: "0 50%" }}>
      APP
    </div>
  );
};

export const ReelApp: React.FC = () => (
  <AbsoluteFill style={{ background: AZUL }}>
    <Audio src={staticFile("vespera/app-trilha.wav")} />
    <Cena i={0}>
      <Fixa>
        <div style={{ ...h1, fontSize: 124 }}>Furto ou roubo?</div>
        <div style={{ fontSize: 58, fontWeight: 650, lineHeight: 1.2, marginTop: 18 }}>Responda antes do dedo.</div>
        <Celular entra={false} telas={[[0, "questao"], [82, "questao-marcada"]]} toque={[80, 60, 200]} rola={[-2, -1, 54]} />
      </Fixa>
    </Cena>
    <Cena i={1}>
      <Fixa>
        <Entra style={titulo}>Errou? Ele explica na hora.</Entra>
        <Celular entra={false} de={54} telas={[[0, "questao-errada"]]} rola={[14, 34, 232]} />
      </Fixa>
    </Cena>
    <Cena i={2}>
      <Tela fundo="#d5e2f3">
        <Entra style={titulo}>E a questão volta amanhã.</Entra>
        <Celular telas={[[0, "erros"]]} rola={[34, 80, 70]} />
      </Tela>
    </Cena>
    <Cena i={3}>
      <Tela fundo="#cfe6da">
        <Entra style={titulo}>Ele monta seu estudo do dia.</Entra>
        <Celular telas={[[0, "hoje"]]} toque={[70, 180, 376]} />
      </Tela>
    </Cena>
    <Cena i={4}>
      <Tela fundo="#ffd45c">
        <Entra style={titulo}>Mapas que testam a memória.</Entra>
        <Celular telas={[[0, "mapa-aberto"], [32, "mapa-0"], [54, "mapa-1"], [69, "mapa-2"], [84, "mapa-3"]]} toque={[53, 216, 220]} rola={[14, 30, 123]} />
      </Tela>
    </Cena>
    <Cena i={5}>
      <Tela fundo="#d5e2f3">
        <Entra style={titulo}>Simulado de 3 horas, com relógio.</Entra>
        <Celular telas={[[0, "folha"]]} rola={[34, 80, 90]} />
      </Tela>
    </Cena>
    <Cena i={6}>
      <Tela fundo={AZUL} cor="#fff">
        <Entra style={{ ...h1, fontSize: 116 }}>Tudo para a Guarda Municipal de Resende.</Entra>
        <div style={{ display: "grid", gap: 34, marginTop: 64 }}>
          {ITENS.map(([n, t], i) => (
            <Entra key={n} de={8 + i * 12} style={{ display: "grid", gridTemplateColumns: "130px 1fr", gap: 34, alignItems: "center", fontSize: 58, fontWeight: 700, lineHeight: 1.14 }}>
              <Figura nome={n} de={8 + i * 12} tam={130} />
              <span>{t}</span>
            </Entra>
          ))}
        </div>
      </Tela>
    </Cena>
    <Cena i={7}>
      <Tela fundo="#c8321f" cor="#fff">
        <Entra style={{ ...h1, fontSize: 104 }}>O app está chegando. Comente</Entra>
        <Entra de={5} style={{ width: "fit-content" }}>
          <Palavra />
        </Entra>
        <Entra de={16} style={{ fontSize: 66, fontWeight: 650, lineHeight: 1.2, marginTop: 40 }}>
          e receba um módulo grátis enquanto espera.
        </Entra>
        <Entra de={26} style={{ position: "absolute", left: 88, top: 1180 }}>
          <Logo acento="#ffd45c" tam={110} />
        </Entra>
        <Entra de={30} style={{ position: "absolute", left: 88, right: 150, top: 1335, fontSize: 38, fontWeight: 500, lineHeight: 1.25 }}>
          O edital ainda não saiu. Material independente, sem ligação com a Prefeitura nem com a banca.
        </Entra>
      </Tela>
    </Cena>
  </AbsoluteFill>
);
