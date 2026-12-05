import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { cores, fonte } from "./marca";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const LARGURA = 800;
const ALTURA_FOTO = 450;

type CartaoProps = {
  inicio: number;
  lado: "esquerda" | "direita";
  local: string;
  modelo: string;
  foto: React.ReactNode;
  marca?: string;
};

const Cartao: React.FC<CartaoProps> = ({ inicio, lado, local, modelo, foto, marca }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sobe = spring({ frame: frame - inicio, fps, config: { damping: 16 } });
  const carro = interpolate(frame, [inicio + 4, inicio + 34], [lado === "esquerda" ? -260 : 260, 0], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const zoom = interpolate(frame, [inicio, inicio + 150], [1.06, 1.12], clamp);
  const brilho = interpolate(frame, [inicio + 30, inicio + 60], [-40, 140], clamp);
  const texto = spring({ frame: frame - inicio - 22, fps, config: { damping: 15 } });
  const logo = spring({ frame: frame - inicio - 34, fps, config: { damping: 11 } });

  return (
    <div
      style={{
        width: LARGURA,
        borderRadius: 26,
        overflow: "hidden",
        background: "#FFFFFF",
        boxShadow: "0 30px 70px rgba(60, 20, 20, 0.22)",
        transform: `translateY(${(1 - sobe) * 140}px)`,
        opacity: sobe,
      }}
    >
      <div
        style={{
          position: "relative",
          height: ALTURA_FOTO,
          overflow: "hidden",
          background: "radial-gradient(ellipse at 50% 85%, #3A3A3A 0%, #0B0B0B 65%)",
        }}
      >
        <AbsoluteFill style={{ transform: `translateX(${carro}px) scale(${zoom})` }}>{foto}</AbsoluteFill>
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: `${brilho}%`,
            width: 140,
            background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.18), transparent)",
            transform: "skewX(-20deg)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 8,
            background: cores.principal,
          }}
        />
      </div>
      <div
        style={{
          height: 130,
          padding: "0 36px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontFamily: fonte,
        }}
      >
        <div style={{ opacity: texto, transform: `translateY(${(1 - texto) * 20}px)` }}>
          <div style={{ color: cores.principal, fontSize: 26, fontWeight: 800, letterSpacing: 5 }}>
            {local}
          </div>
          <div style={{ color: cores.texto, fontSize: 54, fontWeight: 900, lineHeight: 1.1 }}>
            {modelo}
          </div>
        </div>
        {marca ? (
          <Img
            src={staticFile(marca)}
            style={{ height: 96, opacity: logo, transform: `scale(${0.6 + logo * 0.4})` }}
          />
        ) : null}
      </div>
    </div>
  );
};

export const CenaClientes: React.FC<{ duracao: number }> = ({ duracao }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entrada = interpolate(frame, [0, 8], [0, 1], clamp);
  const saida = interpolate(frame, [duracao - 10, duracao], [1, 0], clamp);
  const titulo = spring({ frame: frame - 2, fps, config: { damping: 16 } });

  return (
    <AbsoluteFill style={{ opacity: entrada * saida, fontFamily: fonte }}>
      <div
        style={{
          position: "absolute",
          top: 70,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: titulo,
          transform: `translateY(${(1 - titulo) * -30}px)`,
        }}
      >
        <div style={{ color: cores.principal, fontSize: 30, fontWeight: 700, letterSpacing: 8 }}>
          TACHI-S NO BRASIL
        </div>
        <div style={{ color: cores.texto, fontSize: 66, fontWeight: 900 }}>Bancos para grandes montadoras</div>
      </div>
      <AbsoluteFill
        style={{
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          gap: 70,
          paddingTop: 110,
        }}
      >
        <Cartao
          inicio={10}
          lado="esquerda"
          local="RESENDE · RJ"
          modelo="Nissan Kicks"
          marca="nissan-logo.png"
          foto={
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div
                style={{
                  position: "absolute",
                  bottom: 50,
                  width: 620,
                  height: 60,
                  borderRadius: "50%",
                  background: "radial-gradient(ellipse, rgba(255,255,255,0.35), transparent 70%)",
                }}
              />
              <Img src={staticFile("nissan-kicks.png")} style={{ width: 640, marginTop: 30 }} />
            </AbsoluteFill>
          }
        />
        <Cartao
          inicio={28}
          lado="direita"
          local="SÃO JOSÉ DOS PINHAIS · PR"
          modelo="Renault Duster"
          marca="renault-logo.png"
          foto={
            <Img
              src={staticFile("renault-duster.jpg")}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 60%" }}
            />
          }
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
