import {
  AbsoluteFill,
  Audio,
  Easing,
  Sequence,
  interpolate,
  random,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { cores } from "../tachis/marca";
import {
  Divisor,
  FundoBolas,
  INFO,
  Logo,
  clamp,
  creme,
  dourado,
  fonte,
  serif,
  useEntradaSaida,
  usePop,
} from "./CafeNatalino";

// Vídeo para divulgar a Brincadeira do Chocolate do Café Natalino (9:16).
// Regras: cada um traz 1 chocolate + R$ 20; os nomes vão para o sorteio;
// quem é sorteado pega um chocolate e sai; o último leva o último chocolate e todo o dinheiro.

const VALOR = 20;
const PESSOAS_EXEMPLO = 12;

const T_ABERTURA = 120;
const T_COMO_TITULO = 30;
const T_PASSO = 110;
const PASSOS = 4;
const T_COMO = T_COMO_TITULO + T_PASSO * PASSOS;
const T_EXEMPLO = 210;
const T_INFO = 150;
const T_FINAL = 90;

const INICIO = {
  como: T_ABERTURA,
  exemplo: T_ABERTURA + T_COMO,
  info: T_ABERTURA + T_COMO + T_EXEMPLO,
  final: T_ABERTURA + T_COMO + T_EXEMPLO + T_INFO,
};
export const DURACAO_BRINCADEIRA = INICIO.final + T_FINAL;

// ---------- Peças ----------

const Cartao: React.FC<{
  emoji: string;
  tamanho?: number;
  giro?: number;
  style?: React.CSSProperties;
}> = ({ emoji, tamanho = 300, giro = 0, style }) => (
  <div
    style={{
      width: tamanho,
      height: tamanho,
      borderRadius: tamanho * 0.09,
      background: creme,
      boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: tamanho * 0.6,
      transform: `rotate(${giro}deg)`,
      ...style,
    }}
  >
    {emoji}
  </div>
);

// ---------- Cena 1: abertura ----------

const CenaAbertura: React.FC = () => {
  const frame = useCurrentFrame();
  const opacidade = useEntradaSaida(T_ABERTURA);
  const logo = usePop(0);
  const vaiTer = usePop(10);
  const titulo = usePop(18, 10);
  const cartoes = usePop(40, 11);
  const balanco = Math.sin(frame / 10) * 3;
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 230, opacity: opacidade }}>
      <Logo
        largura={340}
        style={{ transform: `scale(${0.6 + logo * 0.4})`, opacity: Math.min(1, logo * 1.5) }}
      />
      <div
        style={{
          marginTop: 30,
          fontFamily: serif,
          fontStyle: "italic",
          fontSize: 56,
          color: dourado,
          opacity: vaiTer,
        }}
      >
        no Café Natalino vai ter
      </div>
      <div
        style={{
          fontFamily: serif,
          textAlign: "center",
          color: "white",
          lineHeight: 1,
          marginTop: 10,
          transform: `scale(${0.4 + titulo * 0.6})`,
          opacity: Math.min(1, titulo * 1.5),
        }}
      >
        <div style={{ fontSize: 110 }}>Brincadeira do</div>
        <div
          style={{
            fontSize: 175,
            color: dourado,
            textShadow: "0 8px 30px rgba(0,0,0,0.5)",
          }}
        >
          Chocolate!
        </div>
      </div>
      <div
        style={{
          display: "flex",
          gap: 60,
          marginTop: 90,
          opacity: cartoes,
          transform: `translateY(${(1 - cartoes) * 200}px)`,
        }}
      >
        <Cartao emoji="🍫" giro={-7 + balanco} />
        <Cartao emoji="💵" giro={7 - balanco} />
      </div>
    </AbsoluteFill>
  );
};

// ---------- Cena 2: como funciona (4 passos) ----------

const Passo: React.FC<{
  numero: number;
  icone: React.ReactNode;
  texto: React.ReactNode;
  detalhe?: string;
}> = ({ numero, icone, texto, detalhe }) => {
  const opacidade = useEntradaSaida(T_PASSO, 8);
  const num = usePop(0, 10);
  const ic = usePop(6, 11);
  const tx = usePop(14, 15);
  const dt = usePop(30, 15);
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 430, opacity: opacidade }}>
      <div
        style={{
          width: 150,
          height: 150,
          borderRadius: 75,
          background: dourado,
          color: cores.destaque,
          fontFamily: serif,
          fontWeight: 700,
          fontSize: 100,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
          transform: `scale(${num}) rotate(${(1 - num) * -90}deg)`,
        }}
      >
        {numero}
      </div>
      <div
        style={{
          marginTop: 50,
          height: 380,
          display: "flex",
          alignItems: "center",
          gap: 40,
          transform: `scale(${0.5 + ic * 0.5})`,
          opacity: Math.min(1, ic * 1.5),
        }}
      >
        {icone}
      </div>
      <div
        style={{
          marginTop: 50,
          padding: "0 90px",
          textAlign: "center",
          fontFamily: fonte,
          fontWeight: 800,
          fontSize: 70,
          lineHeight: 1.2,
          color: "white",
          textShadow: "0 4px 20px rgba(0,0,0,0.5)",
          opacity: tx,
          transform: `translateY(${(1 - tx) * 40}px)`,
        }}
      >
        {texto}
      </div>
      {detalhe ? (
        <div
          style={{
            marginTop: 30,
            padding: "0 100px",
            textAlign: "center",
            fontFamily: serif,
            fontStyle: "italic",
            fontSize: 52,
            color: dourado,
            opacity: dt,
          }}
        >
          {detalhe}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

const Dourado: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span style={{ color: dourado }}>{children}</span>
);

// Passo 3: um papelzinho sai da cestinha e um chocolate vai embora
const IconeSorteio: React.FC = () => {
  const frame = useCurrentFrame();
  const papel = interpolate(frame, [20, 45], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.back(1.6)),
  });
  const choc = interpolate(frame, [55, 80], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  return (
    <>
      <div style={{ position: "relative", width: 320, height: 340 }}>
        <div
          style={{
            position: "absolute",
            left: 70,
            top: 140 - papel * 150,
            width: 180,
            height: 110,
            background: "white",
            borderRadius: 10,
            boxShadow: "0 8px 20px rgba(0,0,0,0.35)",
            transform: `rotate(${papel * -8}deg)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: serif,
            fontStyle: "italic",
            fontSize: 40,
            color: cores.principal,
          }}
        >
          Você?
        </div>
        <Cartao emoji="🧺" tamanho={260} style={{ position: "absolute", left: 30, top: 80 }} />
      </div>
      <div
        style={{
          transform: `translate(${choc * 500}px, ${choc * -200}px) rotate(${choc * 40}deg)`,
          opacity: 1 - choc * 0.8,
        }}
      >
        <Cartao emoji="🍫" tamanho={260} giro={6} />
      </div>
    </>
  );
};

const CenaComoFunciona: React.FC = () => {
  const opacidade = useEntradaSaida(T_COMO);
  const titulo = usePop(0, 12);
  const frame = useCurrentFrame();
  const linha = interpolate(frame, [8, 30], [0, 1], clamp);
  const atual = Math.min(PASSOS - 1, Math.max(0, Math.floor((frame - T_COMO_TITULO) / T_PASSO)));
  return (
    <AbsoluteFill style={{ opacity: opacidade }}>
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 200 }}>
        <div
          style={{
            fontFamily: serif,
            fontStyle: "italic",
            fontWeight: 700,
            fontSize: 110,
            color: dourado,
            textShadow: "0 6px 30px rgba(0,0,0,0.5)",
            transform: `scale(${0.5 + titulo * 0.5})`,
            opacity: Math.min(1, titulo * 1.5),
          }}
        >
          Como funciona?
        </div>
        <div style={{ marginTop: 16 }}>
          <Divisor largura={480} progresso={linha} />
        </div>
      </AbsoluteFill>
      <Sequence from={T_COMO_TITULO} durationInFrames={T_PASSO}>
        <Passo
          numero={1}
          icone={
            <>
              <Cartao emoji="🍫" tamanho={280} giro={-6} />
              <div style={{ fontFamily: serif, fontSize: 120, color: "white" }}>+</div>
              <Cartao emoji="💵" tamanho={280} giro={6} />
            </>
          }
          texto={
            <>
              Traga <Dourado>1 barra de chocolate</Dourado> e <Dourado>R$ {VALOR}</Dourado>
            </>
          }
          detalhe="Os chocolates vão para a mesa e o dinheiro vai para o pote"
        />
      </Sequence>
      <Sequence from={T_COMO_TITULO + T_PASSO} durationInFrames={T_PASSO}>
        <Passo
          numero={2}
          icone={<Cartao emoji="📝" tamanho={320} giro={-4} />}
          texto={
            <>
              O nome de todo mundo vai para o <Dourado>sorteio</Dourado>
            </>
          }
        />
      </Sequence>
      <Sequence from={T_COMO_TITULO + T_PASSO * 2} durationInFrames={T_PASSO}>
        <Passo
          numero={3}
          icone={<IconeSorteio />}
          texto={
            <>
              Quem for sorteado <Dourado>pega um chocolate</Dourado> e sai da brincadeira
            </>
          }
          detalhe="E o sorteio continua..."
        />
      </Sequence>
      <Sequence from={T_COMO_TITULO + T_PASSO * 3} durationInFrames={T_PASSO}>
        <Passo
          numero={4}
          icone={
            <>
              <Cartao emoji="🏆" tamanho={300} giro={-5} />
              <Cartao emoji="💰" tamanho={300} giro={5} />
            </>
          }
          texto={
            <>
              O <Dourado>último</Dourado> que sobrar leva o último chocolate e{" "}
              <Dourado>TODO o dinheiro!</Dourado>
            </>
          }
        />
      </Sequence>
      {/* bolinhas de progresso dos passos */}
      <div
        style={{
          position: "absolute",
          bottom: 230,
          width: "100%",
          display: "flex",
          justifyContent: "center",
          gap: 18,
          opacity: frame > T_COMO_TITULO ? 1 : 0,
        }}
      >
        {new Array(PASSOS).fill(0).map((_, i) => (
          <div
            key={i}
            style={{
              width: i === atual ? 44 : 16,
              height: 16,
              borderRadius: 8,
              background: i <= atual ? dourado : "rgba(255,255,255,0.3)",
            }}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ---------- Cena 3: exemplo animado ----------

// ordem em que as pessoas são sorteadas (a última que sobra é a vencedora)
const ORDEM = new Array(PESSOAS_EXEMPLO)
  .fill(0)
  .map((_, i) => ({ i, r: random(`ordem${i}`) }))
  .sort((a, b) => a.r - b.r)
  .map((o) => o.i);
const VENCEDOR = ORDEM[ORDEM.length - 1];
const ROSTOS = ["🧑", "👩", "👨", "🧔", "👱‍♀️", "👩‍🦱", "👨‍🦱", "🧑‍🦰", "👩‍🦰", "👨‍🦳"];

const CenaExemplo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacidade = useEntradaSaida(T_EXEMPLO);
  const titulo = usePop(0);
  const pote = usePop(10);
  const INICIO_SORTEIO = 30;
  const FIM_SORTEIO = 150;
  const passo = (FIM_SORTEIO - INICIO_SORTEIO) / (PESSOAS_EXEMPLO - 1);
  const saiu = (i: number) => {
    const pos = ORDEM.indexOf(i);
    if (pos === PESSOAS_EXEMPLO - 1) return 100000; // o vencedor nunca sai
    return INICIO_SORTEIO + pos * passo;
  };
  const restantes = ORDEM.filter((i) => frame < saiu(i)).length;
  const ganhou = spring({ frame: frame - FIM_SORTEIO - 5, fps, config: { damping: 9 } });
  const total = PESSOAS_EXEMPLO * VALOR;

  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 200, opacity: opacidade }}>
      <div
        style={{
          fontFamily: serif,
          fontStyle: "italic",
          fontSize: 90,
          color: dourado,
          opacity: titulo,
        }}
      >
        Somos {PESSOAS_EXEMPLO}!
      </div>
      <div
        style={{
          fontFamily: fonte,
          fontSize: 52,
          fontWeight: 600,
          color: "white",
          marginTop: 10,
          opacity: titulo,
        }}
      >
        {PESSOAS_EXEMPLO} pessoas × R$ {VALOR}
      </div>
      {/* pote */}
      <div
        style={{
          marginTop: 40,
          padding: "18px 50px",
          borderRadius: 30,
          background: creme,
          fontFamily: serif,
          fontWeight: 700,
          fontSize: 100,
          color: "#1E6B3A",
          boxShadow: "0 16px 40px rgba(0,0,0,0.45)",
          transform: `scale(${(0.5 + pote * 0.5) * (1 + ganhou * 0.15)})`,
          opacity: Math.min(1, pote * 1.5),
        }}
      >
        💰 R$ {total}
      </div>
      {/* pessoas */}
      <div
        style={{
          marginTop: 60,
          display: "grid",
          gridTemplateColumns: "repeat(4, 180px)",
          gridAutoRows: "180px",
          gap: 22,
        }}
      >
        {new Array(PESSOAS_EXEMPLO).fill(0).map((_, i) => {
          const t = saiu(i);
          const sai = interpolate(frame, [t, t + 10], [0, 1], clamp);
          const entra = spring({ frame: frame - 6 - i, fps, config: { damping: 14 } });
          const vencedor = i === VENCEDOR;
          const destaque = vencedor ? ganhou : 0;
          return (
            <div
              key={i}
              style={{
                borderRadius: 90,
                background: vencedor && destaque > 0.05 ? dourado : "rgba(255,255,255,0.14)",
                border: `3px solid ${vencedor && destaque > 0.05 ? "white" : "rgba(255,255,255,0.3)"}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 104,
                position: "relative",
                opacity: entra * (1 - sai * 0.8),
                transform: `scale(${entra * (1 - sai * 0.25) * (1 + destaque * 0.35)})`,
                filter: sai > 0.5 ? "grayscale(1)" : undefined,
                zIndex: vencedor ? 2 : 1,
              }}
            >
              {ROSTOS[i % ROSTOS.length]}
              {/* o chocolate que a pessoa pegou */}
              {sai > 0 ? (
                <div
                  style={{
                    position: "absolute",
                    right: -6,
                    bottom: -6,
                    fontSize: 54,
                    transform: `scale(${sai})`,
                  }}
                >
                  🍫
                </div>
              ) : null}
              {vencedor && destaque > 0.05 ? (
                <div
                  style={{
                    position: "absolute",
                    top: -60,
                    fontSize: 64,
                    transform: `scale(${destaque})`,
                  }}
                >
                  👑
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
      <div
        style={{
          marginTop: 50,
          fontFamily: fonte,
          fontSize: 54,
          fontWeight: 700,
          color: "white",
          opacity: frame < FIM_SORTEIO ? Math.min(1, (frame - INICIO_SORTEIO) / 10) : 0,
        }}
      >
        Restam {restantes}...
      </div>
      <div
        style={{
          position: "absolute",
          top: 1330,
          width: "100%",
          textAlign: "center",
          fontFamily: serif,
          fontWeight: 700,
          fontSize: 84,
          color: dourado,
          textShadow: "0 6px 30px rgba(0,0,0,0.6)",
          transform: `scale(${0.4 + ganhou * 0.6})`,
          opacity: Math.min(1, ganhou * 1.5),
        }}
      >
        R$ {total} para o último!
      </div>
    </AbsoluteFill>
  );
};

// ---------- Cena 4: data e lembrete ----------

const CenaInfo: React.FC = () => {
  const opacidade = useEntradaSaida(T_INFO);
  const a = usePop(0);
  const b = usePop(14, 11);
  const c = usePop(34);
  const d = usePop(60, 10);
  return (
    <AbsoluteFill
      style={{ alignItems: "center", justifyContent: "center", opacity: opacidade }}
    >
      <div style={{ fontFamily: serif, fontStyle: "italic", fontSize: 60, color: dourado, opacity: a }}>
        Te esperamos no
      </div>
      <div
        style={{
          fontFamily: serif,
          fontStyle: "italic",
          fontWeight: 700,
          fontSize: 130,
          color: "white",
          textShadow: "0 6px 30px rgba(0,0,0,0.5)",
          transform: `scale(${0.5 + b * 0.5})`,
          opacity: Math.min(1, b * 1.5),
        }}
      >
        Café Natalino
      </div>
      <div
        style={{
          marginTop: 30,
          fontFamily: fonte,
          fontSize: 58,
          fontWeight: 700,
          color: "white",
          textAlign: "center",
          lineHeight: 1.4,
          opacity: c,
          transform: `translateY(${(1 - c) * 30}px)`,
        }}
      >
        <span style={{ fontSize: 110, fontFamily: serif, color: dourado }}>Amanhã!</span>
        <br />
        <span style={{ color: dourado }}>{INFO.hora}</span> · {INFO.local}
      </div>
      <div
        style={{
          marginTop: 90,
          width: 900,
          background: cores.principal,
          border: `3px solid ${dourado}`,
          borderRadius: 30,
          padding: "34px 30px",
          textAlign: "center",
          boxShadow: "0 16px 40px rgba(0,0,0,0.45)",
          transform: `scale(${0.5 + d * 0.5})`,
          opacity: Math.min(1, d * 1.5),
        }}
      >
        <div style={{ fontFamily: fonte, fontSize: 46, fontWeight: 700, color: "white" }}>
          Não esqueça:
        </div>
        <div style={{ fontFamily: serif, fontSize: 92, fontWeight: 700, color: dourado }}>
          🍫 + R$ {VALOR}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Cena 5: boa sorte ----------

const CenaFinal: React.FC = () => {
  const frame = useCurrentFrame();
  const a = usePop(0, 10);
  const b = usePop(20, 12);
  const fim = interpolate(frame, [T_FINAL - 18, T_FINAL], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div
          style={{
            fontFamily: serif,
            fontSize: 150,
            color: "white",
            textAlign: "center",
            lineHeight: 1.05,
            textShadow: "0 8px 40px rgba(0,0,0,0.5)",
            transform: `scale(${0.5 + a * 0.5})`,
            opacity: Math.min(1, a * 1.5),
          }}
        >
          Boa sorte
          <br />
          <span style={{ color: dourado, fontStyle: "italic" }}>a todos!</span>
        </div>
        <Logo
          largura={360}
          style={{
            marginTop: 90,
            transform: `scale(${0.6 + b * 0.4})`,
            opacity: Math.min(1, b * 1.5),
          }}
        />
      </AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: "black", opacity: fim }} />
    </AbsoluteFill>
  );
};

// ---------- Vídeo completo ----------

export const BrincadeiraChocolate: React.FC = () => {
  const volume = (f: number) =>
    interpolate(f, [0, 10, DURACAO_BRINCADEIRA - 40, DURACAO_BRINCADEIRA], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <Audio src={staticFile("cafe-trilha.m4a")} volume={volume} />
      <FundoBolas />
      <Sequence durationInFrames={T_ABERTURA}>
        <CenaAbertura />
      </Sequence>
      <Sequence from={INICIO.como} durationInFrames={T_COMO}>
        <CenaComoFunciona />
      </Sequence>
      <Sequence from={INICIO.exemplo} durationInFrames={T_EXEMPLO}>
        <CenaExemplo />
      </Sequence>
      <Sequence from={INICIO.info} durationInFrames={T_INFO}>
        <CenaInfo />
      </Sequence>
      <Sequence from={INICIO.final} durationInFrames={T_FINAL}>
        <CenaFinal />
      </Sequence>
    </AbsoluteFill>
  );
};
