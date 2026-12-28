import React from "react";
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { AZUL, Entra, Figura, Logo, Tela, Viatura, h1, lim, sai } from "./ReelResende";

const CENAS = [90, 120, 120, 135, 105, 135];
export const DURACAO_ANUNCIO = CENAS.reduce((a, b) => a + b, 0);
const inicio = (i: number) => CENAS.slice(0, i).reduce((a, b) => a + b, 0);
const texto: React.CSSProperties = { fontSize: 66, fontWeight: 600, lineHeight: 1.22, marginTop: 40 };

const Folha: React.FC<{ src: string; style: React.CSSProperties }> = ({ src, style }) => (
  <Img
    src={staticFile(`vespera/${src}.png`)}
    style={{ position: "absolute", width: 620, borderRadius: 26, boxShadow: `0 0 0 5px ${AZUL}`, ...style }}
  />
);

// Duas folhas sobem; na metade da cena, a de trás passa para a frente.
const Paginas: React.FC = () => {
  const f = useCurrentFrame();
  const sobe = (de: number) => interpolate(f, [de, de + 18], [1150, 0], { ...lim, easing: sai });
  const troca = interpolate(f, [56, 66, 80], [0, 1, 0], { ...lim, easing: Easing.inOut(Easing.quad) });
  const frente = f >= 66;
  return (
    <>
      <Folha
        src="pagina-prefeito"
        style={{ left: frente ? 300 : 350, top: 660, zIndex: frente ? 2 : 0, translate: `${troca * 330}px ${sobe(8)}px`, rotate: `${5 - (frente ? 3 : 0) + troca * 6}deg` }}
      />
      <Folha src="pagina-leis" style={{ left: 70, top: 640, zIndex: 1, translate: `${troca * -110}px ${sobe(1)}px`, rotate: `${-4 - troca * 3}deg` }} />
    </>
  );
};

// Câmera: mostra o mapa inteiro e depois aproxima de dois ramos para dar para ler.
const Mapa: React.FC = () => {
  const f = useCurrentFrame();
  const mov = { ...lim, easing: Easing.inOut(Easing.cubic) };
  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        top: 620,
        width: 960,
        height: 680,
        overflow: "hidden",
        borderRadius: 32,
        background: "#fff",
        boxShadow: `0 0 0 5px ${AZUL}`,
        translate: `0px ${interpolate(f, [1, 18], [1200, 0], { ...lim, easing: sai })}px`,
      }}
    >
      <Img
        src={staticFile("vespera/mapa-lei.png")}
        style={{
          width: 960,
          transformOrigin: "0 0",
          transform: `translate(${interpolate(f, [32, 50, 74, 92], [0, -20, -20, -1090], mov)}px, ${interpolate(f, [32, 50, 74, 92], [0, -330, -330, -350], mov)}px) scale(${interpolate(f, [32, 50], [1, 2.12], mov)})`,
        }}
      />
    </div>
  );
};

const Ampulheta: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", right: 200, top: 950, rotate: `${interpolate(f, [40, 58], [0, 180], { ...lim, easing: Easing.bezier(0.34, 1.4, 0.64, 1) })}deg` }}>
      <Figura nome="hourglass-not-done" de={4} tam={440} />
    </div>
  );
};

// Pulsa junto com a batida da música (15 quadros).
const Palavra: React.FC = () => {
  const f = useCurrentFrame();
  const pulso = f > 30 && f < 90 ? interpolate((f - 30) % 15, [0, 4, 14], [1, 1.07, 1], lim) : 1;
  return (
    <div style={{ background: "#fff", color: "#c8321f", borderRadius: 36, padding: "26px 48px 34px", fontSize: 168, lineHeight: 1, fontWeight: 900, marginTop: 30, scale: String(pulso) }}>
      RESENDE
    </div>
  );
};

const ITENS: [string, string][] = [
  ["open-book", "11 módulos, de Português às leis"],
  ["writing-hand", "120 questões comentadas"],
  ["card-index-dividers", "9 mapas e 48 flashcards"],
  ["spiral-calendar", "Plano de estudo de 8 semanas"],
];

const Cena: React.FC<{ i: number; children: React.ReactNode }> = ({ i, children }) => (
  <Sequence from={inicio(i)} durationInFrames={CENAS[i] + (i < CENAS.length - 1 ? 15 : 0)}>
    {children}
  </Sequence>
);

export const AnuncioResende: React.FC = () => (
  <AbsoluteFill style={{ background: AZUL }}>
    <Audio src={staticFile("vespera/anuncio-trilha.wav")} />
    <Cena i={0}>
      <AbsoluteFill style={{ background: AZUL, color: "#fff", fontFamily: "GabaritoVespera", padding: "300px 150px 430px 88px" }}>
        <div style={{ ...h1, fontSize: 122 }}>Vai fazer a Guarda Municipal de Resende?</div>
        <Entra de={18} style={texto}>
          Tem material feito para esse concurso.
        </Entra>
        <Viatura />
      </AbsoluteFill>
    </Cena>
    <Cena i={1}>
      <Tela fundo="#d5e2f3">
        <Entra style={{ ...h1, fontSize: 112 }}>As leis da cidade em 12 páginas</Entra>
        <Paginas />
      </Tela>
    </Cena>
    <Cena i={2}>
      <Tela fundo="#ffd45c">
        <Entra style={{ ...h1, fontSize: 112 }}>Mapas mentais com figuras</Entra>
        <Mapa />
      </Tela>
    </Cena>
    <Cena i={3}>
      <Tela fundo="#cfe6da">
        <Entra style={{ ...h1, fontSize: 112 }}>E tem mais no kit</Entra>
        <div style={{ display: "grid", gap: 44, marginTop: 70 }}>
          {ITENS.map(([n, t], i) => (
            <Entra key={n} de={3 + i * 14} style={{ display: "grid", gridTemplateColumns: "150px 1fr", gap: 36, alignItems: "center", fontSize: 58, fontWeight: 700, lineHeight: 1.14 }}>
              <Figura nome={n} de={3 + i * 14} tam={150} />
              <span>{t}</span>
            </Entra>
          ))}
        </div>
      </Tela>
    </Cena>
    <Cena i={4}>
      <Tela fundo={AZUL} cor="#fff">
        <Entra style={{ ...h1, fontSize: 140 }}>O edital ainda não saiu.</Entra>
        <Entra de={18} style={{ ...texto, fontSize: 78 }}>
          Dá tempo de começar antes.
        </Entra>
        <Ampulheta />
      </Tela>
    </Cena>
    <Cena i={5}>
      <Tela fundo="#c8321f" cor="#fff">
        <Entra de={2} style={{ ...h1, fontSize: 112 }}>
          Comente
        </Entra>
        <Entra de={6} style={{ width: "fit-content" }}>
          <Palavra />
        </Entra>
        <Entra de={18} style={{ ...texto, fontSize: 76 }}>
          e receba um módulo grátis.
        </Entra>
        <Figura nome="wrapped-gift" de={22} tam={330} style={{ position: "absolute", right: 170, top: 960 }} />
        <Entra de={28} style={{ position: "absolute", left: 88, top: 1180 }}>
          <Logo acento="#ffd45c" tam={110} />
        </Entra>
        <Entra de={32} style={{ position: "absolute", left: 88, right: 150, top: 1365, fontSize: 38, fontWeight: 500, lineHeight: 1.25 }}>
          Material independente, sem ligação com a Prefeitura nem com a banca.
        </Entra>
      </Tela>
    </Cena>
  </AbsoluteFill>
);
