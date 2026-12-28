import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { AZUL, Entra, Figura, Logo, Tela, h1, lim, sai } from "./ReelResende";

const CENAS = [90, 120, 120, 135, 105, 135];
export const DURACAO_ANUNCIO = CENAS.reduce((a, b) => a + b, 0);
const inicio = (i: number) => CENAS.slice(0, i).reduce((a, b) => a + b, 0);
const texto: React.CSSProperties = { fontSize: 66, fontWeight: 600, lineHeight: 1.22, marginTop: 40 };

const Pagina: React.FC<{ src: string; de: number; giro: number; style: React.CSSProperties }> = ({ src, de, giro, style }) => {
  const f = useCurrentFrame();
  return (
    <Img
      src={staticFile(`vespera/${src}.png`)}
      style={{
        position: "absolute",
        borderRadius: 26,
        boxShadow: `0 0 0 5px ${AZUL}`,
        rotate: `${interpolate(f, [de, de + 20], [giro * 5, giro], { ...lim, easing: sai })}deg`,
        translate: `0px ${interpolate(f, [de, de + 20], [1100, 0], { ...lim, easing: sai })}px`,
        scale: String(interpolate(f, [de, 135], [1, 1.05], lim)),
        ...style,
      }}
    />
  );
};

const ITENS: [string, string][] = [
  ["open-book", "11 módulos: Português, Matemática, Direito e leis"],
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
        <Figura nome="police-car" de={-16} tam={470} style={{ position: "absolute", right: 170, top: 1040 }} />
      </AbsoluteFill>
    </Cena>
    <Cena i={1}>
      <Tela fundo="#d5e2f3">
        <Entra style={{ ...h1, fontSize: 112 }}>As leis da cidade em 12 páginas</Entra>
        <Pagina src="pagina-prefeito" de={14} giro={5} style={{ width: 590, left: 370, top: 690 }} />
        <Pagina src="pagina-leis" de={6} giro={-4} style={{ width: 590, left: 80, top: 640 }} />
      </Tela>
    </Cena>
    <Cena i={2}>
      <Tela fundo="#ffd45c">
        <Entra style={{ ...h1, fontSize: 112 }}>Mapas mentais com figuras</Entra>
        <Pagina src="mapa-lei" de={6} giro={-2} style={{ width: 960, left: 50, top: 640 }} />
      </Tela>
    </Cena>
    <Cena i={3}>
      <Tela fundo="#cfe6da">
        <Entra style={{ ...h1, fontSize: 112 }}>E tem mais no kit</Entra>
        <div style={{ display: "grid", gap: 44, marginTop: 70 }}>
          {ITENS.map(([n, t], i) => (
            <Entra key={n} de={12 + i * 15} style={{ display: "grid", gridTemplateColumns: "150px 1fr", gap: 36, alignItems: "center", fontSize: 58, fontWeight: 700, lineHeight: 1.14 }}>
              <Figura nome={n} de={12 + i * 15} tam={150} />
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
        <Figura nome="hourglass-not-done" de={8} tam={420} style={{ position: "absolute", right: 200, top: 960 }} />
      </Tela>
    </Cena>
    <Cena i={5}>
      <Tela fundo="#c8321f" cor="#fff">
        <Entra de={2} style={{ ...h1, fontSize: 112 }}>
          Comente
        </Entra>
        <Entra de={8} style={{ background: "#fff", color: "#c8321f", borderRadius: 36, padding: "26px 48px 34px", fontSize: 168, lineHeight: 1, fontWeight: 900, width: "fit-content", marginTop: 30 }}>
          RESENDE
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
