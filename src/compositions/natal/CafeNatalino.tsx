import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  Loop,
  OffthreadVideo,
  Sequence,
  interpolate,
  random,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ARQUIVO_LOGO, cores } from "../tachis/marca";

// Convite do Café Natalino da Tachi-S (9:16).
// Abre com o Papai Noel pendurando a bola (com a logo da Tachi-S animada dentro),
// depois as fotos e frases do ano, o convite, a brincadeira do chocolate e Boas Festas.

export const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

export const fonte = "Inter, 'Helvetica Neue', Arial, sans-serif";
export const serif = "'Liberation Serif', 'DejaVu Serif', Georgia, serif";
export const dourado = "#F3C969";
export const creme = "#FBF5EA";

// ---- Informações do café (mude aqui se precisar) ----
export const INFO = {
  dia: "16 de dezembro",
  semana: "quarta-feira",
  hora: "07:30",
  periodo: "da manhã",
  local: "2º andar",
  localDetalhe: "na nossa sala",
};

// Fotos do ano, com a frase de cada uma (tiradas do vídeo do Café Natalino).
const FOTOS = [
  { arquivo: "foto1.jpg", w: 738, h: 942, frase: "Celebramos juntos" },
  { arquivo: "foto2.jpg", w: 738, h: 872, frase: "Vestimos a camisa" },
  { arquivo: "foto3.jpg", w: 863, h: 647, frase: "Adoçamos o ano" },
  { arquivo: "foto4.jpg", w: 863, h: 648, frase: "Lado a lado" },
  { arquivo: "foto5.jpg", w: 738, h: 982, frase: "Rimos juntos" },
  { arquivo: "foto6.jpg", w: 738, h: 982, frase: "Criamos memórias" },
  { arquivo: "foto7.jpg", w: 796, h: 983, frase: "Cada conquista" },
];
const foto = (nome: string) => staticFile(`cafe-fotos/${nome}`);

// ---- Duração das cenas (30 quadros por segundo) ----
const T_BOLA = 355; // Papai Noel pendura a bola (11,8 s)
const T_TITULO = 90;
const T_POR_FOTO = 48;
const T_FOTOS = T_POR_FOTO * FOTOS.length + 20;
const T_GRADE = 120;
const T_INFO = 180;
const T_CHOCOLATE = 180;
const T_FESTAS = 105;

const INICIO = {
  titulo: T_BOLA,
  fotos: T_BOLA + T_TITULO,
  grade: T_BOLA + T_TITULO + T_FOTOS,
  info: T_BOLA + T_TITULO + T_FOTOS + T_GRADE,
  chocolate: T_BOLA + T_TITULO + T_FOTOS + T_GRADE + T_INFO,
  festas: T_BOLA + T_TITULO + T_FOTOS + T_GRADE + T_INFO + T_CHOCOLATE,
};
export const DURACAO_CAFE = INICIO.festas + T_FESTAS;

// Posição do miolo verde da bola, já na escala 1080x1920
const BOLA = { x: 539, y: 929, raio: 262 };
const BOLA_APARECE = 125;

// ---------- Peças reutilizáveis ----------

export const useEntradaSaida = (duracao: number, fade = 10) => {
  const frame = useCurrentFrame();
  return interpolate(frame, [0, fade, duracao - fade, duracao], [0, 1, 1, 0], clamp);
};

export const usePop = (inicio: number, damping = 13) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - inicio, fps, config: { damping } });
};

const Brilhos: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {new Array(50).fill(0).map((_, i) => {
        const tamanho = 3 + random(`t${i}`) * 9;
        const velocidade = 1 + random(`v${i}`) * 2.2;
        const y =
          ((random(`y${i}`) * (height + 60) + frame * velocidade) % (height + 60)) - 30;
        const x = random(`x${i}`) * width + Math.sin(frame / 30 + i) * 20;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: tamanho,
              height: tamanho,
              borderRadius: "50%",
              background: i % 3 === 0 ? dourado : "white",
              opacity: 0.3 + random(`o${i}`) * 0.5,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

export const Logo: React.FC<{ largura: number; style?: React.CSSProperties }> = ({
  largura,
  style,
}) => (
  <div
    style={{
      background: creme,
      borderRadius: largura * 0.06,
      padding: `${largura * 0.05}px ${largura * 0.09}px`,
      boxShadow: "0 14px 40px rgba(0,0,0,0.35)",
      ...style,
    }}
  >
    <Img src={staticFile(ARQUIVO_LOGO)} style={{ width: largura, display: "block" }} />
  </div>
);

export const Divisor: React.FC<{ largura: number; progresso: number }> = ({
  largura,
  progresso,
}) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: 14,
      width: largura * progresso,
      overflow: "hidden",
      justifyContent: "center",
    }}
  >
    <div style={{ flex: 1, height: 2, background: dourado }} />
    <div style={{ width: 12, height: 12, background: dourado, transform: "rotate(45deg)" }} />
    <div style={{ flex: 1, height: 2, background: dourado }} />
  </div>
);

// Fundo de bolas de Natal (clipe do Pinterest), repetido e escurecido
export const FundoBolas: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "black" }}>
    <Loop durationInFrames={300}>
      <OffthreadVideo
        src={staticFile("cafe-1.mp4")}
        muted
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    </Loop>
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, rgba(40,0,4,0.55) 0%, rgba(40,0,4,0.72) 40%, rgba(25,0,3,0.88) 100%)",
      }}
    />
    <Brilhos />
  </AbsoluteFill>
);

// ---------- Cena 1: a bola com a logo da Tachi-S ----------

// Animação da logo da Tachi-S dentro da bola:
// o símbolo gira e aparece, sobe, o nome é revelado, um brilho passa,
// e depois tudo flutua com estrelinhas piscando e um anel dourado pulsando.
const LogoNaBola: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame - BOLA_APARECE;

  const fundo = interpolate(t, [0, 12], [0, 1], clamp);
  const raios = t * 0.6; // giro lento dos raios dourados

  // 1) símbolo aparece girando no centro
  const simbolo = spring({ frame: t - 8, fps, config: { damping: 11, mass: 0.9 } });
  const giro = interpolate(simbolo, [0, 1], [-200, 0]);
  // 2) símbolo sobe para dar lugar ao nome
  const sobe = spring({ frame: t - 42, fps, config: { damping: 16 } });
  const simboloY = interpolate(sobe, [0, 1], [0, -70]);
  const simboloEscala = interpolate(sobe, [0, 1], [1.35, 1]);
  // 3) nome revelado da esquerda para a direita
  const nome = interpolate(t, [52, 74], [0, 100], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const nomeY = interpolate(sobe, [0, 1], [30, 0]);
  // 4) brilho passando por cima
  const brilho = interpolate(t, [80, 108], [-60, 160], clamp);
  // 5) depois: flutua e dá uma virada no símbolo
  const flutua = t > 74 ? Math.sin((t - 74) / 14) * 6 : 0;
  const virada = interpolate(t, [150, 175], [0, 360], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  // anel dourado que pulsa quando o nome termina de aparecer
  const pulso = interpolate(t, [70, 100], [0, 1], clamp);
  const pulso2 = interpolate(t, [175, 205], [0, 1], clamp);

  const estrelas = new Array(10).fill(0).map((_, i) => {
    const ang = random(`a${i}`) * Math.PI * 2;
    const dist = 150 + random(`d${i}`) * 80;
    const fase = random(`f${i}`) * 40;
    const pisca = Math.max(0, Math.sin((t - 60 + fase) / 9));
    return {
      x: BOLA.raio + Math.cos(ang) * dist,
      y: BOLA.raio + Math.sin(ang) * dist,
      tamanho: 14 + random(`s${i}`) * 16,
      opacidade: t > 60 ? pisca : 0,
    };
  });

  return (
    <div
      style={{
        position: "absolute",
        left: BOLA.x - BOLA.raio,
        top: BOLA.y - BOLA.raio,
        width: BOLA.raio * 2,
        height: BOLA.raio * 2,
        borderRadius: "50%",
        overflow: "hidden",
        opacity: fundo,
        background: `radial-gradient(circle at 50% 45%, #FFFFFF 0%, ${creme} 55%, #EBD9B4 100%)`,
      }}
    >
      {/* raios dourados girando devagar */}
      <div
        style={{
          position: "absolute",
          inset: -120,
          background: `repeating-conic-gradient(from ${raios}deg, rgba(243,201,105,0.18) 0deg 10deg, rgba(243,201,105,0) 10deg 20deg)`,
        }}
      />
      {/* anéis que pulsam */}
      {[pulso, pulso2].map((p, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: BOLA.raio - 60 - p * 200,
            top: BOLA.raio - 60 - p * 200,
            width: 120 + p * 400,
            height: 120 + p * 400,
            borderRadius: "50%",
            border: `6px solid ${dourado}`,
            opacity: p > 0 && p < 1 ? 1 - p : 0,
          }}
        />
      ))}
      {/* estrelinhas */}
      {estrelas.map((e, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: e.x - e.tamanho / 2,
            top: e.y - e.tamanho / 2,
            width: e.tamanho,
            height: e.tamanho,
            background: "#E3B341",
            clipPath:
              "polygon(50% 0%, 61% 39%, 100% 50%, 61% 61%, 50% 100%, 39% 61%, 0% 50%, 39% 39%)",
            opacity: e.opacidade,
            transform: `scale(${0.5 + e.opacidade * 0.5})`,
          }}
        />
      ))}
      {/* logo */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          transform: `translateY(${flutua}px)`,
        }}
      >
        <Img
          src={staticFile("tachis-simbolo.png")}
          style={{
            height: 150,
            transform: `translateY(${simboloY + 55}px) scale(${simbolo * simboloEscala}) rotate(${giro}deg) scaleX(${Math.cos((virada * Math.PI) / 180)})`,
            opacity: Math.min(1, simbolo * 1.5),
          }}
        />
        <div
          style={{
            marginTop: 26,
            position: "relative",
            transform: `translateY(${nomeY - 20}px)`,
            clipPath: `inset(0 ${100 - nome}% 0 0)`,
          }}
        >
          <Img src={staticFile("tachis-nome.png")} style={{ width: 360, display: "block" }} />
        </div>
      </div>
      {/* brilho passando */}
      <div
        style={{
          position: "absolute",
          top: -40,
          bottom: -40,
          left: `${brilho}%`,
          width: 110,
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.85), transparent)",
          transform: "skewX(-20deg)",
        }}
      />
      {/* reflexo do vidro */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 30% 26%, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0) 32%)",
        }}
      />
    </div>
  );
};

const CenaBola: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [T_BOLA - 45, T_BOLA], [1, 2.8], {
    ...clamp,
    easing: Easing.in(Easing.cubic),
  });
  const flash = interpolate(frame, [T_BOLA - 12, T_BOLA], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <AbsoluteFill
        style={{ transform: `scale(${zoom})`, transformOrigin: `${BOLA.x}px ${BOLA.y}px` }}
      >
        <LogoNaBola />
        <OffthreadVideo
          src={staticFile("cafe-2-alpha.webm")}
          transparent
          muted
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: "white", opacity: flash }} />
    </AbsoluteFill>
  );
};

// ---------- Cena 2: Tachi-S apresenta Café Natalino ----------

const CenaTitulo: React.FC = () => {
  const frame = useCurrentFrame();
  const opacidade = useEntradaSaida(T_TITULO);
  const flash = interpolate(frame, [0, 14], [1, 0], clamp);
  const logo = usePop(4);
  const apresenta = usePop(18);
  const titulo = usePop(26, 11);
  const linha = interpolate(frame, [45, 70], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const sub = usePop(55);
  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{ alignItems: "center", justifyContent: "center", opacity: opacidade }}
      >
        <Logo
          largura={440}
          style={{ transform: `scale(${0.6 + logo * 0.4})`, opacity: Math.min(1, logo * 1.5) }}
        />
        <div
          style={{
            marginTop: 40,
            fontFamily: serif,
            fontStyle: "italic",
            fontSize: 50,
            color: dourado,
            opacity: apresenta,
          }}
        >
          apresenta
        </div>
        <div
          style={{
            fontFamily: serif,
            fontSize: 190,
            lineHeight: 1,
            color: "white",
            textAlign: "center",
            textShadow: "0 8px 40px rgba(0,0,0,0.5)",
            transform: `scale(${0.5 + titulo * 0.5})`,
            opacity: Math.min(1, titulo * 1.5),
          }}
        >
          Café
          <br />
          Natalino
        </div>
        <div style={{ marginTop: 40 }}>
          <Divisor largura={520} progresso={linha} />
        </div>
        <div
          style={{
            marginTop: 24,
            fontFamily: serif,
            fontStyle: "italic",
            fontSize: 56,
            color: dourado,
            opacity: sub,
            transform: `translateY(${(1 - sub) * 20}px)`,
          }}
        >
          um ano de união
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: "white", opacity: flash }} />
    </AbsoluteFill>
  );
};

// ---------- Cena 3: fotos do ano com as frases ----------

const Polaroid: React.FC<{
  indice: number;
  style?: React.CSSProperties;
}> = ({ indice, style }) => {
  const f = FOTOS[indice];
  const deitada = f.w > f.h;
  const largura = deitada ? 880 : 700;
  const altura = (largura * f.h) / f.w;
  return (
    <div
      style={{
        position: "absolute",
        left: 540 - largura / 2 - 20,
        top: 860 - altura / 2 - 20,
        padding: "20px 20px 70px 20px",
        background: creme,
        borderRadius: 6,
        boxShadow: "0 24px 60px rgba(0,0,0,0.5)",
        ...style,
      }}
    >
      <Img
        src={foto(f.arquivo)}
        style={{ width: largura, height: altura, objectFit: "cover", display: "block" }}
      />
    </div>
  );
};

const CenaFotos: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacidade = useEntradaSaida(T_FOTOS);
  const atual = Math.min(FOTOS.length - 1, Math.floor(frame / T_POR_FOTO));
  return (
    <AbsoluteFill style={{ opacity: opacidade }}>
      {FOTOS.map((_, i) => {
        if (i > atual) return null;
        const inicio = i * T_POR_FOTO;
        const s = spring({ frame: frame - inicio, fps, config: { damping: 14, mass: 0.8 } });
        const giroFinal = (random(`g${i}`) - 0.5) * 9;
        const giro = interpolate(s, [0, 1], [giroFinal * 3 + (i % 2 ? 18 : -18), giroFinal]);
        const y = interpolate(s, [0, 1], [1300, 0]);
        // as fotos antigas ficam um pouco menores e mais escuras, como uma pilha
        const idade = atual - i;
        const escala = 1 - Math.min(idade, 3) * 0.04;
        const escurece = Math.min(idade, 3) * 0.12;
        return (
          <Polaroid
            key={i}
            indice={i}
            style={{
              transform: `translateY(${y}px) rotate(${giro}deg) scale(${escala})`,
              filter: `brightness(${1 - escurece})`,
              opacity: idade > 3 ? 0 : 1,
            }}
          />
        );
      })}
      {/* frase da foto atual */}
      {FOTOS.map((f, i) => {
        const local = frame - i * T_POR_FOTO;
        if (local < 0 || local >= T_POR_FOTO + (i === FOTOS.length - 1 ? 20 : 0)) return null;
        const s = spring({ frame: local - 8, fps, config: { damping: 15 } });
        const sai = i === FOTOS.length - 1 ? 1 : interpolate(local, [T_POR_FOTO - 6, T_POR_FOTO], [1, 0], clamp);
        return (
          <div
            key={`f${i}`}
            style={{
              position: "absolute",
              top: 1470,
              width: "100%",
              textAlign: "center",
              fontFamily: serif,
              fontSize: 92,
              color: "white",
              textShadow: "0 6px 24px rgba(0,0,0,0.6)",
              opacity: s * sai,
              transform: `translateY(${(1 - s) * 30}px)`,
            }}
          >
            {f.frase}
          </div>
        );
      })}
      {/* bolinhas de progresso */}
      <div
        style={{
          position: "absolute",
          top: 1610,
          width: "100%",
          display: "flex",
          justifyContent: "center",
          gap: 16,
        }}
      >
        {FOTOS.map((_, i) => (
          <div
            key={i}
            style={{
              width: 14,
              height: 14,
              borderRadius: 7,
              background: i <= atual ? dourado : "rgba(255,255,255,0.3)",
            }}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ---------- Cena 4: Uma sala. Uma família. ----------

const CenaGrade: React.FC = () => {
  const opacidade = useEntradaSaida(T_GRADE);
  const sala = usePop(2);
  const familia = usePop(52, 11);
  const celulas = [...FOTOS.map((f) => f.arquivo), "logo"];
  return (
    <AbsoluteFill style={{ alignItems: "center", opacity: opacidade }}>
      <div
        style={{
          marginTop: 210,
          fontFamily: serif,
          fontSize: 100,
          color: "white",
          opacity: sala,
          transform: `translateY(${(1 - sala) * -30}px)`,
        }}
      >
        Uma sala.
      </div>
      <div
        style={{
          marginTop: 40,
          display: "grid",
          gridTemplateColumns: "440px 440px",
          gridAutoRows: "300px",
          gap: 22,
        }}
      >
        {celulas.map((c, i) => (
          <CelulaGrade key={c} conteudo={c} inicio={8 + i * 5} />
        ))}
      </div>
      <div
        style={{
          marginTop: 40,
          fontFamily: serif,
          fontSize: 110,
          fontStyle: "italic",
          color: dourado,
          textShadow: "0 6px 30px rgba(0,0,0,0.5)",
          transform: `scale(${0.5 + familia * 0.5})`,
          opacity: Math.min(1, familia * 1.5),
        }}
      >
        Uma família.
      </div>
    </AbsoluteFill>
  );
};

const CelulaGrade: React.FC<{ conteudo: string; inicio: number }> = ({ conteudo, inicio }) => {
  const s = usePop(inicio, 14);
  return (
    <div
      style={{
        borderRadius: 14,
        overflow: "hidden",
        background: creme,
        border: `5px solid ${creme}`,
        boxShadow: "0 10px 30px rgba(0,0,0,0.45)",
        transform: `scale(${0.5 + s * 0.5})`,
        opacity: Math.min(1, s * 1.5),
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {conteudo === "logo" ? (
        <Img src={staticFile(ARQUIVO_LOGO)} style={{ width: 340 }} />
      ) : (
        <Img
          src={foto(conteudo)}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      )}
    </div>
  );
};

// ---------- Cena 5: quando, horário e onde ----------

const Item: React.FC<{ inicio: number; rotulo: string; valor: string; detalhe: string }> = ({
  inicio,
  rotulo,
  valor,
  detalhe,
}) => {
  const s = usePop(inicio, 15);
  return (
    <div style={{ opacity: s, transform: `translateX(${(1 - s) * -60}px)`, marginTop: 46 }}>
      <div style={{ fontFamily: fonte, fontSize: 34, fontWeight: 700, letterSpacing: 6, color: dourado }}>
        {rotulo}
      </div>
      <div style={{ fontFamily: serif, fontSize: 104, fontWeight: 700, lineHeight: 1.05, color: "white" }}>
        {valor}
      </div>
      <div style={{ fontFamily: fonte, fontSize: 40, color: "rgba(255,255,255,0.85)" }}>
        {detalhe}
      </div>
    </div>
  );
};

const CenaInfo: React.FC = () => {
  const opacidade = useEntradaSaida(T_INFO);
  const logo = usePop(4);
  const titulo = usePop(14, 11);
  const final = usePop(120, 9);
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 230, opacity: opacidade }}>
      <Logo
        largura={380}
        style={{ transform: `scale(${0.6 + logo * 0.4})`, opacity: Math.min(1, logo * 1.5) }}
      />
      <div
        style={{
          marginTop: 30,
          fontFamily: serif,
          fontStyle: "italic",
          fontWeight: 700,
          fontSize: 112,
          color: dourado,
          textShadow: "0 6px 30px rgba(0,0,0,0.5)",
          transform: `scale(${0.5 + titulo * 0.5})`,
          opacity: Math.min(1, titulo * 1.5),
        }}
      >
        Café Natalino
      </div>
      <div style={{ width: 760, borderLeft: `6px solid ${dourado}`, paddingLeft: 44, marginTop: 10 }}>
        <Item inicio={34} rotulo="QUANDO" valor={INFO.dia} detalhe={INFO.semana} />
        <Item inicio={62} rotulo="HORÁRIO" valor={INFO.hora} detalhe={INFO.periodo} />
        <Item inicio={90} rotulo="ONDE" valor={INFO.local} detalhe={INFO.localDetalhe} />
      </div>
      <div
        style={{
          marginTop: 90,
          fontFamily: serif,
          fontStyle: "italic",
          fontSize: 76,
          color: "white",
          transform: `scale(${0.5 + final * 0.5})`,
          opacity: Math.min(1, final * 1.5),
        }}
      >
        Contamos com você!
      </div>
    </AbsoluteFill>
  );
};

// ---------- Cena 6: Brincadeira do Chocolate ----------

const CenaChocolate: React.FC = () => {
  const frame = useCurrentFrame();
  const opacidade = useEntradaSaida(T_CHOCOLATE);
  const vaiTer = usePop(2);
  const titulo = usePop(10, 10);
  const imagem = usePop(34, 12);
  const traga = usePop(64);
  const mais = usePop(76);
  const ultimo = usePop(100, 11);
  const sorte = usePop(130);
  const balanco = Math.sin(frame / 12) * 2;
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 180, opacity: opacidade }}>
      <div style={{ fontFamily: serif, fontStyle: "italic", fontSize: 52, color: dourado, opacity: vaiTer }}>
        vai ter
      </div>
      <div
        style={{
          fontFamily: serif,
          textAlign: "center",
          color: "white",
          lineHeight: 1.0,
          transform: `scale(${0.5 + titulo * 0.5})`,
          opacity: Math.min(1, titulo * 1.5),
        }}
      >
        <div style={{ fontSize: 96 }}>Brincadeira do</div>
        <div style={{ fontSize: 150, color: dourado, textShadow: "0 6px 30px rgba(0,0,0,0.5)" }}>
          Chocolate!
        </div>
      </div>
      {/* chocolate + dinheiro */}
      <div
        style={{
          marginTop: 40,
          height: 420,
          width: 900,
          position: "relative",
          opacity: imagem,
          transform: `scale(${0.6 + imagem * 0.4})`,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 40,
            top: 10,
            width: 380,
            height: 380,
            borderRadius: 30,
            background: creme,
            boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
            transform: `rotate(${-6 + balanco}deg)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 230,
          }}
        >
          🍫
        </div>
        <div
          style={{
            position: "absolute",
            right: 40,
            top: 10,
            width: 380,
            height: 380,
            borderRadius: 30,
            background: creme,
            boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
            transform: `rotate(${6 - balanco}deg)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 230,
          }}
        >
          💵
        </div>
      </div>
      <div style={{ display: "flex", gap: 36, marginTop: 50 }}>
        <div
          style={{
            background: creme,
            borderRadius: 26,
            padding: "22px 40px",
            fontFamily: fonte,
            fontSize: 44,
            fontWeight: 700,
            color: "#3B2418",
            textAlign: "center",
            lineHeight: 1.2,
            opacity: traga,
            transform: `scale(${0.6 + traga * 0.4})`,
          }}
        >
          Traga 1 barra
          <br />
          de chocolate
        </div>
        <div
          style={{
            background: creme,
            borderRadius: 26,
            padding: "22px 40px",
            fontFamily: serif,
            fontSize: 84,
            fontWeight: 700,
            color: "#1E6B3A",
            display: "flex",
            alignItems: "center",
            opacity: mais,
            transform: `scale(${0.6 + mais * 0.4})`,
          }}
        >
          + R$ 20
        </div>
      </div>
      <div
        style={{
          marginTop: 50,
          width: 900,
          background: cores.principal,
          border: `3px solid ${dourado}`,
          borderRadius: 30,
          padding: "30px 30px",
          fontFamily: serif,
          fontSize: 72,
          lineHeight: 1.15,
          color: "white",
          textAlign: "center",
          boxShadow: "0 16px 40px rgba(0,0,0,0.45)",
          transform: `scale(${0.5 + ultimo * 0.5})`,
          opacity: Math.min(1, ultimo * 1.5),
        }}
      >
        O último que sair
        <br />
        leva todo o dinheiro!
      </div>
      <div
        style={{
          marginTop: 40,
          fontFamily: serif,
          fontStyle: "italic",
          fontSize: 56,
          color: dourado,
          opacity: sorte,
        }}
      >
        Boa sorte a todos!
      </div>
    </AbsoluteFill>
  );
};

// ---------- Cena 7: Boas Festas ----------

const CenaFestas: React.FC = () => {
  const frame = useCurrentFrame();
  const titulo = usePop(4, 10);
  const linha = interpolate(frame, [20, 45], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const sub = usePop(30);
  const logo = usePop(50, 12);
  const fim = interpolate(frame, [T_FESTAS - 20, T_FESTAS], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div
          style={{
            fontFamily: serif,
            fontSize: 170,
            color: "white",
            textShadow: "0 8px 40px rgba(0,0,0,0.5)",
            transform: `scale(${0.5 + titulo * 0.5})`,
            opacity: Math.min(1, titulo * 1.5),
          }}
        >
          Boas Festas!
        </div>
        <div style={{ marginTop: 30 }}>
          <Divisor largura={560} progresso={linha} />
        </div>
        <div
          style={{
            marginTop: 26,
            fontFamily: serif,
            fontStyle: "italic",
            fontSize: 64,
            color: dourado,
            opacity: sub,
          }}
        >
          e um próspero 2027
        </div>
        <Logo
          largura={380}
          style={{
            marginTop: 90,
            transform: `scale(${0.6 + logo * 0.4})`,
            opacity: Math.min(1, logo * 1.5),
          }}
        />
      </AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: "black", opacity: fim }} />
    </AbsoluteFill>
  );
};

// ---------- Vídeo completo ----------

export const CafeNatalino: React.FC = () => {
  const restante = DURACAO_CAFE - T_BOLA;
  // Música do clipe da bola na abertura; depois a trilha do vídeo do Café Natalino.
  const volume1 = (f: number) => interpolate(f, [T_BOLA - 20, T_BOLA + 10], [1, 0], clamp);
  const volume2 = (f: number) =>
    interpolate(f, [0, 15, restante - 45, restante], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <Sequence durationInFrames={T_BOLA + 10}>
        <Audio src={staticFile("cafe-2.mp4")} volume={volume1} />
      </Sequence>
      <Sequence from={T_BOLA}>
        <Audio src={staticFile("cafe-trilha.m4a")} volume={volume2} />
      </Sequence>

      <Sequence durationInFrames={T_BOLA}>
        <CenaBola />
      </Sequence>
      <Sequence from={T_BOLA}>
        <FundoBolas />
      </Sequence>
      <Sequence from={INICIO.titulo} durationInFrames={T_TITULO}>
        <CenaTitulo />
      </Sequence>
      <Sequence from={INICIO.fotos} durationInFrames={T_FOTOS}>
        <CenaFotos />
      </Sequence>
      <Sequence from={INICIO.grade} durationInFrames={T_GRADE}>
        <CenaGrade />
      </Sequence>
      <Sequence from={INICIO.info} durationInFrames={T_INFO}>
        <CenaInfo />
      </Sequence>
      <Sequence from={INICIO.chocolate} durationInFrames={T_CHOCOLATE}>
        <CenaChocolate />
      </Sequence>
      <Sequence from={INICIO.festas} durationInFrames={T_FESTAS}>
        <CenaFestas />
      </Sequence>
    </AbsoluteFill>
  );
};
