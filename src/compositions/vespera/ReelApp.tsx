import React from "react";
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { AZUL, Entra, Figura, Logo, Tela, h1, lim, sai } from "./ReelResende";

// Telas reais do aplicativo (360 x 720). E é a escala da tela dentro do vídeo.
const LARG = 812;
const E = LARG / 360;
// dor, desejo, objeção, solução (4 cenas), urgência verdadeira, chamada
const CENAS = [90, 105, 90, 90, 90, 75, 90, 75, 135];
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

const Cena: React.FC<{ i: number; children: React.ReactNode }> = ({ i, children }) => (
  <Sequence from={inicio(i)} durationInFrames={CENAS[i] + (i < CENAS.length - 1 ? 15 : 0)}>
    {children}
  </Sequence>
);

// Dor: a barra do salário esvazia enquanto os dias passam.
const Dor: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [12, 72], [0, 1], suave);
  const dia = Math.round(5 + p * 15);
  const resta = 1 - p;
  return (
    <AbsoluteFill style={{ background: AZUL, color: "#fff", fontFamily: "GabaritoVespera" }}>
      <Img src={staticFile("vespera/foto-salario.jpg")} style={{ position: "absolute", left: 0, top: 790, width: 1080, height: 1130, objectFit: "cover", objectPosition: "56% 50%", transformOrigin: "50% 60%", scale: String(interpolate(f, [0, 105], [1, 1.09], lim)) }} />
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 800, background: AZUL }} />
      <div style={{ ...h1, position: "absolute", left: 88, top: 275, width: 880, fontSize: 148 }}>
        Seu salário acaba <span style={{ color: "#ffd45c" }}>antes do mês?</span>
      </div>
      <div style={{ position: "absolute", left: 88, top: 850, width: 842, background: "#fff", color: AZUL, borderRadius: 36, padding: "30px 40px 40px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 62, fontWeight: 800, fontVariantNumeric: "tabular-nums" }}>
          <span>Dia {dia}</span>
          <span style={{ color: resta < 0.35 ? "#c8321f" : AZUL }}>{resta < 0.03 ? "Acabou" : "Salário"}</span>
        </div>
        <div style={{ height: 54, borderRadius: 27, background: "#e3e8f1", marginTop: 18, overflow: "hidden" }}>
          <div style={{ height: 54, width: `${resta * 92}%`, borderRadius: 27, background: resta < 0.35 ? "#c8321f" : "#1f7a45" }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const FATOS = ["30 vagas previstas", "Nível médio completo", "40 horas por semana"];

// Desejo: o número em destaque, sempre com a palavra "previsto".
const Salario: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Tela fundo="#ffd45c">
      <Entra style={{ ...h1, fontSize: 92 }}>Guarda Municipal de Resende</Entra>
      <div style={{ marginTop: 70, fontSize: 56, fontWeight: 650 }}>Salário inicial previsto</div>
      <div style={{ color: "#b52a18", fontSize: 166, fontWeight: 900, letterSpacing: "-0.045em", lineHeight: 1.08, whiteSpace: "nowrap", transformOrigin: "0 50%", scale: String(interpolate(f, [6, 14, 20], [0.7, 1.04, 1], lim)) }}>R$ 2.459,60</div>
      <div style={{ display: "grid", gap: 22, marginTop: 60 }}>
        {FATOS.map((t, i) => (
          <Entra key={t} de={22 + i * 11} style={{ background: AZUL, color: "#fff", borderRadius: 28, padding: "26px 38px 30px", fontSize: 62, fontWeight: 750, lineHeight: 1.1 }}>
            {t}
          </Entra>
        ))}
      </div>
    </Tela>
  );
};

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
      <Dor />
    </Cena>
    <Cena i={1}>
      <Salario />
    </Cena>
    <Cena i={2}>
      <Tela fundo="#c8321f" cor="#fff">
        <Entra style={{ ...h1, fontSize: 128 }}>Mas você chega cansado do trabalho</Entra>
        <Entra de={24} style={{ fontSize: 80, fontWeight: 700, lineHeight: 1.15, marginTop: 44 }}>
          e nem sabe por onde começar.
        </Entra>
        <Figura nome="hourglass-not-done" de={8} tam={420} style={{ position: "absolute", right: 170, top: 1040 }} />
      </Tela>
    </Cena>
    <Cena i={3}>
      <Tela fundo="#cfe6da">
        <Entra style={titulo}>Abra o app. O estudo de hoje já está pronto.</Entra>
        <Celular topo={640} telas={[[0, "hoje"]]} toque={[62, 180, 376]} />
      </Tela>
    </Cena>
    <Cena i={4}>
      <Tela fundo="#d5e2f3">
        <Entra style={titulo}>Errou? Ele explica na hora.</Entra>
        <Celular telas={[[0, "questao"], [31, "questao-marcada"], [42, "questao-errada"]]} toque={[30, 60, 200]} de={54} rola={[52, 68, 232]} />
      </Tela>
    </Cena>
    <Cena i={5}>
      <Tela fundo="#ffd45c">
        <Entra style={titulo}>E a questão volta amanhã.</Entra>
        <Celular telas={[[0, "erros"]]} rola={[26, 66, 70]} />
      </Tela>
    </Cena>
    <Cena i={6}>
      <Tela fundo="#cfe6da">
        <Entra style={titulo}>Mapas que testam a memória.</Entra>
        <Celular telas={[[0, "mapa-aberto"], [26, "mapa-0"], [42, "mapa-1"], [56, "mapa-2"], [70, "mapa-3"]]} toque={[41, 216, 220]} rola={[10, 24, 123]} />
      </Tela>
    </Cena>
    <Cena i={7}>
      <Tela fundo={AZUL} cor="#fff">
        <Entra style={{ ...h1, fontSize: 148 }}>O edital ainda não saiu.</Entra>
        <Entra de={16} style={{ fontSize: 88, fontWeight: 700, lineHeight: 1.12, marginTop: 44, color: "#ffd45c" }}>
          Dá tempo de começar antes.
        </Entra>
        <Figura nome="spiral-calendar" de={8} tam={420} style={{ position: "absolute", right: 170, top: 1020 }} />
      </Tela>
    </Cena>
    <Cena i={8}>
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
          Salário e vagas previstos, confira no edital. Material independente, sem ligação com a Prefeitura nem com a banca.
        </Entra>
      </Tela>
    </Cena>
  </AbsoluteFill>
);
