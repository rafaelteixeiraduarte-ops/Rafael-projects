import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// Vídeo de Natal com as fotos da caixa Bauducco (9:16, 25 s).
// A trilha tem 160 bpm: 1 compasso = 45 quadros. As cenas cortam nos compassos.

const cores = {
  amarelo: "#F4AC1C",
  amareloClaro: "#FFC93C",
  creme: "#FBEFD0",
  marrom: "#3A1E12",
  vermelho: "#D6182C",
  dourado: "#F7D774",
};
const fonteTitulo = "'DejaVu Serif', Georgia, serif";
const fonteTexto = "Inter, 'Helvetica Neue', Arial, sans-serif";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const foto = (n: number) => staticFile(`bauducco/foto${n}.jpg`);

// ---------- Peças ----------

// Fundo amarelo com a "onda" creme da embalagem.
const FundoAmarelo: React.FC = () => {
  const frame = useCurrentFrame();
  const giro = interpolate(frame, [0, 750], [-8, 8]);
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 35%, ${cores.amareloClaro} 0%, ${cores.amarelo} 65%)`,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          width: 1500,
          height: 2600,
          left: 380,
          top: -300,
          borderRadius: "50%",
          border: `90px solid ${cores.creme}`,
          opacity: 0.55,
          transform: `rotate(${18 + giro}deg)`,
        }}
      />
    </AbsoluteFill>
  );
};

// Brilhos dourados caindo, como neve.
const Brilhos: React.FC<{ quantidade?: number; cor?: string }> = ({
  quantidade = 40,
  cor = "#FFFFFF",
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {new Array(quantidade).fill(0).map((_, i) => {
        const x0 = ((i * 397) % 1000) / 1000;
        const vel = 1.5 + ((i * 53) % 30) / 10;
        const tam = 6 + ((i * 31) % 14);
        const y = ((i * 173 + frame * vel) % (height + 100)) - 50;
        const x = x0 * width + Math.sin((frame + i * 20) / 25) * 25;
        const pisca = 0.4 + 0.6 * Math.abs(Math.sin((frame + i * 13) / 12));
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: tam,
              height: tam,
              borderRadius: "50%",
              background: cor,
              opacity: pisca * 0.8,
              boxShadow: `0 0 ${tam * 2}px ${cor}`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// Foto dentro de um cartão com borda branca, entrando com mola e zoom lento.
const CartaoFoto: React.FC<{
  src: string;
  largura: number;
  altura: number;
  top: number;
  giro?: number;
  posicao?: string;
  zoomDe?: number;
  zoomAte?: number;
  atraso?: number;
  duracao: number;
  vemDe?: "baixo" | "esquerda" | "direita";
}> = ({
  src,
  largura,
  altura,
  top,
  giro = 0,
  posicao = "50% 50%",
  zoomDe = 1,
  zoomAte = 1.12,
  atraso = 0,
  duracao,
  vemDe = "baixo",
}) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const entrada = spring({
    frame: frame - atraso,
    fps,
    config: { damping: 14, stiffness: 90 },
  });
  const desloca = (1 - entrada) * 1400;
  const dx = vemDe === "esquerda" ? -desloca : vemDe === "direita" ? desloca : 0;
  const dy = vemDe === "baixo" ? desloca : 0;
  const zoom = interpolate(frame, [0, duracao], [zoomDe, zoomAte], clamp);
  const flutua = Math.sin(frame / 18) * 6;
  return (
    <div
      style={{
        position: "absolute",
        left: (width - largura) / 2,
        top,
        width: largura,
        height: altura,
        padding: 18,
        background: "#FFFFFF",
        borderRadius: 34,
        boxShadow: "0 40px 80px rgba(58,30,18,0.35)",
        transform: `translate(${dx}px, ${dy + flutua}px) rotate(${
          giro * entrada
        }deg)`,
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: 20,
          overflow: "hidden",
        }}
      >
        <Img
          src={src}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: posicao,
            transform: `scale(${zoom})`,
            transformOrigin: posicao,
          }}
        />
      </div>
    </div>
  );
};

// Texto que entra palavra por palavra.
const Palavras: React.FC<{
  texto: string;
  top: number;
  tamanho: number;
  cor?: string;
  fonte?: string;
  atraso?: number;
  peso?: number;
  sombra?: boolean;
}> = ({
  texto,
  top,
  tamanho,
  cor = cores.marrom,
  fonte = fonteTitulo,
  atraso = 0,
  peso = 800,
  sombra = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const linhas = texto.split("\n");
  let indice = 0;
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 80,
        right: 80,
        textAlign: "center",
        fontFamily: fonte,
        fontWeight: peso,
        fontSize: tamanho,
        lineHeight: 1.05,
        color: cor,
        textShadow: sombra ? "0 6px 24px rgba(0,0,0,0.55)" : undefined,
      }}
    >
      {linhas.map((linha, l) => (
        <div key={l}>
          {linha.split(" ").map((p, i) => {
            const k = indice++;
            const s = spring({
              frame: frame - atraso - k * 4,
              fps,
              config: { damping: 11, stiffness: 140 },
            });
            return (
              <span
                key={i}
                style={{
                  display: "inline-block",
                  margin: `0 ${tamanho * 0.12}px`,
                  opacity: interpolate(s, [0, 0.4], [0, 1], clamp),
                  transform: `translateY(${(1 - s) * 70}px) scale(${
                    0.6 + 0.4 * s
                  })`,
                }}
              >
                {p}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

// Faixa marrom com texto claro (como a da embalagem).
const Faixa: React.FC<{ texto: string; top: number; atraso?: number }> = ({
  texto,
  top,
  atraso = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - atraso, fps, config: { damping: 16 } });
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 70,
        right: 70,
        display: "flex",
        justifyContent: "center",
        transform: `scaleX(${s})`,
      }}
    >
      <div
        style={{
          background: cores.marrom,
          color: cores.creme,
          border: `5px solid ${cores.creme}`,
          borderRadius: 30,
          padding: "22px 44px",
          fontFamily: fonteTexto,
          fontWeight: 800,
          fontSize: 50,
          letterSpacing: 1,
          textAlign: "center",
          opacity: interpolate(s, [0.5, 1], [0, 1], clamp),
        }}
      >
        {texto}
      </div>
    </div>
  );
};

const Logo: React.FC<{ largura: number; top: number; atraso?: number }> = ({
  largura,
  top,
  atraso = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const s = spring({
    frame: frame - atraso,
    fps,
    config: { damping: 12, stiffness: 80 },
  });
  // A logo "se escreve" da esquerda para a direita.
  const revela = interpolate(frame - atraso, [0, 22], [0, 100], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  return (
    <Img
      src={staticFile("bauducco/logo.png")}
      style={{
        position: "absolute",
        width: largura,
        left: (width - largura) / 2,
        top,
        clipPath: `inset(-10% ${100 - revela}% -10% -10%)`,
        transform: `scale(${0.8 + 0.2 * s}) rotate(${(1 - s) * -6}deg)`,
        filter: "drop-shadow(0 10px 18px rgba(120,20,10,0.25))",
      }}
    />
  );
};

// Cortina de transição: faixas vermelha, creme e amarela atravessando a tela.
const Cortina: React.FC = () => {
  const frame = useCurrentFrame();
  const camadas = [cores.vermelho, cores.creme, cores.amarelo];
  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      {camadas.map((cor, i) => {
        const x = interpolate(frame, [i * 2, i * 2 + 16], [-1800, 1800], {
          ...clamp,
          easing: Easing.inOut(Easing.cubic),
        });
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              top: -400,
              left: x - 300,
              width: 1500,
              height: 2800,
              background: cor,
              transform: "rotate(14deg)",
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// Some no fim da cena, para trocar sem tranco por trás da cortina.
const Saida: React.FC<{ duracao: number; children: React.ReactNode }> = ({
  duracao,
  children,
}) => {
  const frame = useCurrentFrame();
  const escala = interpolate(frame, [duracao - 10, duracao], [1, 1.06], clamp);
  return (
    <AbsoluteFill style={{ transform: `scale(${escala})` }}>{children}</AbsoluteFill>
  );
};

// ---------- Cenas ----------

const CenaAbertura: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const estrela = spring({ frame: frame - 50, fps, config: { damping: 8 } });
  return (
    <Saida duracao={135}>
      <FundoAmarelo />
      <Brilhos cor="#FFF6D8" />
      <Logo largura={880} top={600} atraso={6} />
      <Palavras
        texto={"Feliz\nNatal!"}
        top={950}
        tamanho={190}
        atraso={40}
      />
      <div
        style={{
          position: "absolute",
          top: 430,
          width: "100%",
          textAlign: "center",
          fontSize: 110,
          transform: `scale(${estrela}) rotate(${frame * 2}deg)`,
          color: cores.vermelho,
        }}
      >
        ✦
      </div>
    </Saida>
  );
};

const CenaCaixa: React.FC = () => (
  <Saida duracao={135}>
    <FundoAmarelo />
    <Palavras
      texto={"Chegou o Natal\nmais gostoso"}
      top={230}
      tamanho={104}
      atraso={8}
    />
    <CartaoFoto
      src={foto(5)}
      largura={960}
      altura={1020}
      top={560}
      giro={-3}
      posicao="45% 50%"
      zoomDe={1.0}
      zoomAte={1.15}
      duracao={135}
    />
    <Faixa texto="20 itens numa caixa só" top={1640} atraso={30} />
    <Brilhos quantidade={18} cor="#FFF6D8" />
  </Saida>
);

const CenaEnfeite: React.FC = () => (
  <Saida duracao={135}>
    <FundoAmarelo />
    <Palavras
      texto={"E ainda vem\num presente"}
      top={230}
      tamanho={104}
      atraso={8}
    />
    <CartaoFoto
      src={foto(7)}
      largura={960}
      altura={900}
      top={580}
      giro={3}
      posicao="62% 50%"
      zoomDe={1.05}
      zoomAte={1.3}
      duracao={135}
      vemDe="direita"
    />
    <Faixa texto="1 enfeite natalino colecionável" top={1560} atraso={30} />
    <Brilhos quantidade={18} cor="#FFF6D8" />
  </Saida>
);

const CenaPaoDeMel: React.FC = () => (
  <Saida duracao={90}>
    <FundoAmarelo />
    <CartaoFoto
      src={foto(8)}
      largura={880}
      altura={1200}
      top={250}
      giro={-4}
      posicao="50% 55%"
      zoomDe={1.0}
      zoomAte={1.12}
      duracao={90}
      vemDe="esquerda"
    />
    <Palavras
      texto={"Pão de mel com\nchocolate ao leite"}
      top={1530}
      tamanho={88}
      atraso={14}
    />
  </Saida>
);

const CenaArvore: React.FC = () => {
  const frame = useCurrentFrame();
  const brilho = 0.5 + 0.5 * Math.sin(frame / 6);
  return (
    <Saida duracao={90}>
      <AbsoluteFill style={{ background: "#0E0A08" }}>
        <Img
          src={foto(2)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "50% 40%",
            transform: `scale(${interpolate(frame, [0, 90], [1.25, 1.05], clamp)})`,
          }}
        />
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(180deg, rgba(14,10,8,0.75) 0%, rgba(14,10,8,0) 30%, rgba(14,10,8,0) 65%, rgba(14,10,8,0.85) 100%)",
          }}
        />
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 50% 45%, rgba(255,220,120,${
              0.12 * brilho
            }) 0%, transparent 50%)`,
          }}
        />
      </AbsoluteFill>
      <Brilhos quantidade={30} cor={cores.dourado} />
      <Palavras
        texto={"Direto pra árvore!"}
        top={180}
        tamanho={100}
        cor="#FFFFFF"
        sombra
        atraso={8}
      />
      <Palavras
        texto="O enfeite já ganhou o seu lugar"
        top={1620}
        tamanho={54}
        cor={cores.dourado}
        fonte={fonteTexto}
        sombra
        atraso={12}
      />
    </Saida>
  );
};

const CenaFinal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sobe = spring({ frame: frame - 4, fps, config: { damping: 18 } });
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "#0E0A08" }}>
        <Img
          src={foto(3)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "45% 40%",
            transform: `scale(${interpolate(frame, [0, 165], [1.0, 1.15], clamp)})`,
          }}
        />
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(180deg, rgba(14,10,8,0) 40%, rgba(14,10,8,0.6) 60%)",
          }}
        />
      </AbsoluteFill>
      <Brilhos quantidade={35} cor={cores.dourado} />
      {/* Painel amarelo que sobe com a logo */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 760,
          transform: `translateY(${(1 - sobe) * 800}px)`,
          background: `linear-gradient(180deg, ${cores.amareloClaro}, ${cores.amarelo})`,
          borderTopLeftRadius: 80,
          borderTopRightRadius: 80,
          boxShadow: "0 -20px 60px rgba(0,0,0,0.4)",
        }}
      />
      <Sequence from={14} layout="none">
        <Logo largura={780} top={1270} />
      </Sequence>
      <Palavras
        texto="Feliz Natal!"
        top={1580}
        tamanho={120}
        atraso={34}
      />
      <Palavras
        texto="Natal é Bauducco"
        top={1740}
        tamanho={48}
        fonte={fonteTexto}
        cor={cores.vermelho}
        atraso={52}
      />
    </AbsoluteFill>
  );
};

// ---------- Montagem ----------

const cenas: { de: number; dur: number; C: React.FC }[] = [
  { de: 0, dur: 135, C: CenaAbertura },
  { de: 135, dur: 135, C: CenaCaixa },
  { de: 270, dur: 135, C: CenaEnfeite },
  { de: 405, dur: 90, C: CenaPaoDeMel },
  { de: 495, dur: 90, C: CenaArvore },
  { de: 585, dur: 165, C: CenaFinal },
];

export const BauduccoNatal: React.FC = () => {
  const frame = useCurrentFrame();
  const fimFade = interpolate(frame, [725, 750], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: cores.amarelo }}>
      {cenas.map(({ de, dur, C }, i) => (
        <Sequence key={i} from={de} durationInFrames={dur}>
          <C />
        </Sequence>
      ))}
      {/* Cortinas centradas em cada corte (a cena troca com a tela coberta) */}
      {cenas.slice(1).map(({ de }, i) => (
        <Sequence key={`c${i}`} from={de - 10} durationInFrames={22}>
          <Cortina />
        </Sequence>
      ))}
      <AbsoluteFill style={{ background: "#000", opacity: fimFade }} />
      <Audio src={staticFile("bauducco/trilha.wav")} volume={0.9} />
    </AbsoluteFill>
  );
};
