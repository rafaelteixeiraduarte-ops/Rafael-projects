import React, { useLayoutEffect, useMemo } from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";

// Vídeo explicativo 3D: trocar ventilador de teto por plafon + interruptor + tomada.

type V3 = [number, number, number];

const Z = 0.12; // fios ficam um pouco à frente da parede
const CEIL = 4.88; // altura dos fios no teto

const COR = {
  fase: "#e02424",
  neutro: "#1b1b1b",
  cinza: "#8d8d8d",
  fita: "#ffd400",
};

// Linha do tempo (frames, 30 fps)
export const T = {
  titulo: 0,
  disjuntor: 120,
  fios: 270,
  ponte: 420,
  neutroTeto: 600,
  retorno: 780,
  cinza: 990,
  plafon: 1140,
  teste: 1290,
  fim: 1500,
  total: 1680,
};

const ease = Easing.inOut(Easing.cubic);

const prog = (frame: number, start: number, dur: number) =>
  interpolate(frame, [start, start + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });

// ---------- Câmera ----------
type Shot = { f: number; pos: V3; look: V3 };

const SHOTS: Shot[] = [
  { f: 0, pos: [2.2, 3.0, 8.0], look: [-0.5, 2.2, 0.6] },
  { f: 110, pos: [1.4, 2.8, 7.4], look: [-0.5, 2.2, 0.6] },
  { f: 160, pos: [-1.0, 2.3, 3.4], look: [-1.95, 2.1, 0] },
  { f: 250, pos: [-1.0, 2.3, 3.4], look: [-1.95, 2.1, 0] },
  { f: 310, pos: [0.6, 1.9, 6.6], look: [-0.6, 1.3, 0] },
  { f: 400, pos: [0.6, 1.9, 6.6], look: [-0.6, 1.3, 0] },
  { f: 450, pos: [0.9, 1.4, 3.8], look: [0, 1.05, 0] },
  { f: 590, pos: [0.9, 1.4, 3.8], look: [0, 1.05, 0] },
  { f: 650, pos: [2.2, 2.2, 7.4], look: [0.3, 2.3, 0.6] },
  { f: 770, pos: [2.2, 2.2, 7.4], look: [0.3, 2.3, 0.6] },
  { f: 820, pos: [1.2, 1.6, 4.0], look: [0.15, 1.3, 0] },
  { f: 900, pos: [1.2, 1.6, 4.0], look: [0.15, 1.3, 0] },
  { f: 960, pos: [2.0, 2.4, 7.4], look: [0.3, 2.4, 0.6] },
  { f: 1010, pos: [1.0, 1.2, 4.0], look: [0.1, 0.9, 0] },
  { f: 1130, pos: [1.0, 1.2, 4.0], look: [0.1, 0.9, 0] },
  { f: 1190, pos: [1.4, 2.2, 5.0], look: [0.2, 4.2, 1.4] },
  { f: 1280, pos: [1.4, 2.2, 5.0], look: [0.2, 4.2, 1.4] },
  { f: 1340, pos: [1.8, 2.4, 8.8], look: [-0.4, 2.3, 0.6] },
  { f: 1680, pos: [0.6, 2.5, 9.2], look: [-0.4, 2.3, 0.6] },
];

const sampleShot = (frame: number) => {
  let i = 0;
  while (i < SHOTS.length - 2 && frame > SHOTS[i + 1].f) i++;
  const a = SHOTS[i];
  const b = SHOTS[i + 1];
  const t = interpolate(frame, [a.f, b.f], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });
  const mix = (p: V3, q: V3): V3 => [
    p[0] + (q[0] - p[0]) * t,
    p[1] + (q[1] - p[1]) * t,
    p[2] + (q[2] - p[2]) * t,
  ];
  return { pos: mix(a.pos, b.pos), look: mix(a.look, b.look) };
};

const CameraRig: React.FC<{ frame: number }> = ({ frame }) => {
  const { camera, invalidate } = useThree();
  const { pos, look } = sampleShot(frame);
  useLayoutEffect(() => {
    camera.position.set(...pos);
    camera.lookAt(...look);
    camera.updateProjectionMatrix();
    invalidate();
  });
  return null;
};

// ---------- Fio animado ----------
const Wire: React.FC<{
  points: V3[];
  color: string;
  progress: number;
  radius?: number;
  glow?: number;
}> = ({ points, color, progress, radius = 0.035, glow = 0 }) => {
  const geom = useMemo(() => {
    const path = new THREE.CurvePath<THREE.Vector3>();
    for (let i = 0; i < points.length - 1; i++) {
      path.add(
        new THREE.LineCurve3(
          new THREE.Vector3(...points[i]),
          new THREE.Vector3(...points[i + 1]),
        ),
      );
    }
    return new THREE.TubeGeometry(path, 60 * (points.length - 1), radius, 10, false);
  }, [points, radius]);

  const count = geom.index ? geom.index.count : 0;
  const visible = Math.floor((count * progress) / 6) * 6;
  geom.setDrawRange(0, visible);
  if (progress <= 0) return null;
  return (
    <mesh geometry={geom}>
      <meshStandardMaterial
        color={color}
        emissive={color === COR.neutro ? "#ffffff" : color}
        emissiveIntensity={glow * (color === COR.neutro ? 0.25 : 0.9)}
        roughness={0.35}
        metalness={0.05}
      />
    </mesh>
  );
};

// ---------- Rotas dos fios ----------
const w = (x: number, y: number, z = Z): V3 => [x, y, z];

const ROTA = {
  fase: [w(-1.6, 2.6), w(-1.0, 2.6), w(-1.0, 1.25), w(-0.18, 1.25)],
  neutro: [w(-1.6, 2.32), w(-1.15, 2.32), w(-1.15, 0.92), w(0.18, 0.92), w(0.18, 1.25)],
  ponte: [w(-0.18, 1.25, Z + 0.02), w(-0.36, 1.25, Z + 0.02), w(-0.36, 1.95, Z + 0.02), w(-0.18, 1.95, Z + 0.02)],
  neutroTeto: [w(0.18, 0.92), w(0.72, 0.92), w(0.72, CEIL), [0.72, CEIL, 1.75] as V3, [0.32, CEIL, 1.75] as V3],
  retorno: [w(0.18, 1.95), w(0.46, 1.95), w(0.46, CEIL), [0.46, CEIL, 1.45] as V3, [0.12, CEIL, 1.45] as V3],
  cinza: [w(0.0, 1.62), w(0.0, 1.5, 0.2), w(0.05, 1.2, 0.3), w(0.08, 0.75, 0.32)],
};

// ---------- Objetos da cena ----------
const Terminal: React.FC<{ p: V3 }> = ({ p }) => (
  <mesh position={p}>
    <boxGeometry args={[0.09, 0.09, 0.06]} />
    <meshStandardMaterial color="#c9a227" metalness={0.7} roughness={0.3} />
  </mesh>
);

const Cena: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // disjuntor: desliga no passo 1, liga no teste
  const desliga = spring({ frame: frame - (T.disjuntor + 40), fps, config: { damping: 14 } });
  const religa = spring({ frame: frame - (T.teste + 20), fps, config: { damping: 14 } });
  const alavanca = interpolate(desliga - religa, [0, 1], [0.5, -0.5]);

  // interruptor: liga no teste
  const tecla = spring({ frame: frame - (T.teste + 70), fps, config: { damping: 12 } });
  const luz = interpolate(frame, [T.teste + 75, T.teste + 90], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const energia = interpolate(frame, [T.teste + 25, T.teste + 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pulso = energia * (0.6 + 0.4 * Math.sin(frame / 4));

  // destaque do vermelho do teto: pisca quando é apresentado
  const pisca =
    frame > T.retorno + 10 && frame < T.retorno + 70 ? 0.5 + 0.5 * Math.sin(frame / 3) : 0;

  const pFase = prog(frame, T.fios + 20, 60);
  const pNeutro = prog(frame, T.fios + 60, 60);
  const pPonte = prog(frame, T.ponte + 50, 50);
  const pNeutroTeto = prog(frame, T.neutroTeto + 40, 80);
  const pRetorno = prog(frame, T.retorno + 80, 80);
  const pCinza = prog(frame, T.cinza + 20, 40);
  const pWago = spring({ frame: frame - (T.cinza + 70), fps, config: { damping: 12 } });
  const pFita = spring({ frame: frame - (T.retorno + 150), fps, config: { damping: 12 } });

  return (
    <>
      <ambientLight intensity={0.8} />
      <directionalLight position={[4, 6, 6]} intensity={1.1} />
      <directionalLight position={[-5, 2, 4]} intensity={0.35} />
      <pointLight position={[0, CEIL - 0.4, 1.6]} intensity={luz * 6} distance={6} color="#fff3c4" />

      {/* parede */}
      <mesh position={[-0.6, 2.5, -0.05]}>
        <boxGeometry args={[7, 5.2, 0.1]} />
        <meshStandardMaterial color="#efece6" roughness={0.95} />
      </mesh>
      {/* teto */}
      <mesh position={[-0.6, 5.05, 1.5]}>
        <boxGeometry args={[7, 0.1, 3.2]} />
        <meshStandardMaterial color="#f7f5f0" roughness={0.95} />
      </mesh>
      {/* chão */}
      <mesh position={[-0.6, -0.05, 1.5]}>
        <boxGeometry args={[7, 0.1, 3.2]} />
        <meshStandardMaterial color="#b9a68d" roughness={0.9} />
      </mesh>

      {/* quadro */}
      <group position={[-1.95, 2.45, 0]}>
        <mesh position={[0, 0, 0.06]}>
          <boxGeometry args={[0.7, 0.9, 0.12]} />
          <meshStandardMaterial color="#3a3d42" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0, 0.13]}>
          <boxGeometry args={[0.22, 0.4, 0.06]} />
          <meshStandardMaterial color="#e9e9e9" />
        </mesh>
        <mesh position={[0, 0, 0.17]} rotation={[alavanca, 0, 0]}>
          <boxGeometry args={[0.1, 0.18, 0.08]} />
          <meshStandardMaterial
            color={desliga - religa > 0.5 ? "#c62828" : "#2e7d32"}
            emissive={desliga - religa > 0.5 ? "#c62828" : "#2e7d32"}
            emissiveIntensity={0.4}
          />
        </mesh>
      </group>

      {/* caixa 4x2 */}
      <mesh position={[0, 1.6, 0.02]}>
        <boxGeometry args={[0.95, 1.55, 0.06]} />
        <meshStandardMaterial color="#f2b705" roughness={0.6} />
      </mesh>
      {/* espelho (placa) */}
      <mesh position={[0, 1.6, 0.06]}>
        <boxGeometry args={[0.82, 1.4, 0.04]} />
        <meshStandardMaterial color="#ffffff" roughness={0.4} />
      </mesh>
      {/* interruptor (em cima) */}
      <mesh position={[0, 1.95, 0.1]} rotation={[interpolate(tecla, [0, 1], [0.25, -0.25]), 0, 0]}>
        <boxGeometry args={[0.24, 0.42, 0.06]} />
        <meshStandardMaterial color="#f4f4f4" roughness={0.3} />
      </mesh>
      {/* tomada (embaixo) */}
      <mesh position={[0, 1.25, 0.09]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.04, 40]} />
        <meshStandardMaterial color="#f4f4f4" roughness={0.3} />
      </mesh>
      {[
        [-0.07, 1.28],
        [0.07, 1.28],
        [0, 1.18],
      ].map(([x, y], i) => (
        <mesh key={i} position={[x, y, 0.112]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.025, 0.025, 0.01, 16]} />
          <meshStandardMaterial color="#222" />
        </mesh>
      ))}

      <Terminal p={[-0.18, 1.95, Z]} />
      <Terminal p={[0.18, 1.95, Z]} />
      <Terminal p={[-0.18, 1.25, Z]} />
      <Terminal p={[0.18, 1.25, Z]} />

      {/* fios */}
      <Wire points={ROTA.fase} color={COR.fase} progress={pFase} glow={pulso} />
      <Wire points={ROTA.neutro} color={COR.neutro} progress={pNeutro} />
      <Wire points={ROTA.ponte} color={COR.fase} progress={pPonte} glow={pulso} radius={0.03} />
      <Wire points={ROTA.neutroTeto} color={COR.neutro} progress={pNeutroTeto} />
      <Wire points={ROTA.retorno} color={COR.fase} progress={Math.max(pRetorno, 0)} glow={Math.max(luz, pisca * (pRetorno > 0 ? 1 : 0))} />
      <Wire points={ROTA.cinza} color={COR.cinza} progress={pCinza} radius={0.03} />

      {/* fita amarela no retorno */}
      {pFita > 0.01 ? (
        <mesh position={[0.32, 1.95, Z]} rotation={[0, 0, Math.PI / 2]} scale={[pFita, pFita, pFita]}>
          <cylinderGeometry args={[0.055, 0.055, 0.16, 20]} />
          <meshStandardMaterial color={COR.fita} emissive={COR.fita} emissiveIntensity={0.3} />
        </mesh>
      ) : null}

      {/* conector Wago na ponta do cinza */}
      {pWago > 0.01 ? (
        <mesh position={[0.08, 0.7, 0.32]} scale={[pWago, pWago, pWago]}>
          <boxGeometry args={[0.14, 0.12, 0.1]} />
          <meshStandardMaterial color="#ff8a00" />
        </mesh>
      ) : null}

      {/* plafon */}
      <group position={[0, CEIL - 0.04, 1.6]}>
        <mesh>
          <cylinderGeometry args={[0.5, 0.42, 0.12, 48]} />
          <meshStandardMaterial
            color={luz > 0 ? "#fffbe6" : "#ffffff"}
            emissive="#fff1b0"
            emissiveIntensity={luz * 1.6}
            roughness={0.3}
          />
        </mesh>
      </group>
    </>
  );
};

// ---------- Textos por cima ----------
type Passo = { f: number; fim: number; n?: string; titulo: string; texto: string; cores?: [string, string][] };

const PASSOS: Passo[] = [
  { f: T.disjuntor, fim: T.fios, n: "1", titulo: "Desligue o disjuntor", texto: "Confira com a chave de teste que não tem energia." },
  { f: T.fios, fim: T.ponte, n: "2", titulo: "Os fios do quadro", texto: "Vermelho é a fase. Preto é o neutro.", cores: [[COR.fase, "Fase"], [COR.neutro, "Neutro"]] },
  { f: T.ponte, fim: T.neutroTeto, n: "3", titulo: "Fase na tomada", texto: "Faça uma ponte de fio vermelho da tomada até o interruptor." },
  { f: T.neutroTeto, fim: T.retorno, n: "4", titulo: "Preto na tomada", texto: "Emende com o preto que sobe pro teto." },
  { f: T.retorno, fim: T.cinza, n: "5", titulo: "Vermelho do teto", texto: "Solte da fase e ligue na saída do interruptor. Agora ele é o retorno. Marque com fita amarela.", cores: [[COR.fita, "Retorno"]] },
  { f: T.cinza, fim: T.plafon, n: "6", titulo: "Fio cinza", texto: "Era do ventilador. Isole a ponta com um Wago e guarde na caixa." },
  { f: T.plafon, fim: T.teste, n: "7", titulo: "No teto", texto: "Ligue o vermelho e o preto no plafon." },
  { f: T.teste, fim: T.fim, titulo: "Teste", texto: "Ligue o disjuntor e o interruptor. A luz acende!" },
];

const Legenda: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const atual = PASSOS.find((p) => frame >= p.f && frame < p.fim);
  if (!atual) return null;
  const entra = spring({ frame: frame - atual.f, fps, config: { damping: 16 } });
  const sai = interpolate(frame, [atual.fim - 10, atual.fim], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 170 }}>
      <div
        style={{
          width: 920,
          background: "rgba(18,20,24,0.88)",
          borderRadius: 36,
          padding: "40px 48px",
          color: "#fff",
          opacity: sai,
          transform: `translateY(${interpolate(entra, [0, 1], [80, 0])}px)`,
          boxShadow: "0 20px 60px rgba(0,0,0,0.35)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22, marginBottom: 18 }}>
          {atual.n ? (
            <div
              style={{
                width: 76,
                height: 76,
                borderRadius: 38,
                background: "#ffd400",
                color: "#111",
                fontSize: 46,
                fontWeight: 800,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {atual.n}
            </div>
          ) : null}
          <div style={{ fontSize: 60, fontWeight: 800, lineHeight: 1.1 }}>{atual.titulo}</div>
        </div>
        <div style={{ fontSize: 44, lineHeight: 1.3, color: "#e8e8e8" }}>{atual.texto}</div>
        {atual.cores ? (
          <div style={{ display: "flex", gap: 30, marginTop: 24 }}>
            {atual.cores.map(([c, nome]) => (
              <div key={nome} style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 38, fontWeight: 700 }}>
                <div style={{ width: 70, height: 18, borderRadius: 9, background: c, border: "3px solid #fff" }} />
                {nome}
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

const Titulo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entra = spring({ frame, fps, config: { damping: 16 } });
  const sai = interpolate(frame, [T.disjuntor - 15, T.disjuntor], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  if (frame >= T.disjuntor) return null;
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 200, opacity: sai }}>
      <div
        style={{
          width: 920,
          textAlign: "center",
          color: "#111",
          transform: `scale(${interpolate(entra, [0, 1], [0.85, 1])})`,
          opacity: entra,
        }}
      >
        <div style={{ fontSize: 44, fontWeight: 700, color: "#b07d00", letterSpacing: 1 }}>PASSO A PASSO</div>
        <div style={{ fontSize: 86, fontWeight: 900, lineHeight: 1.05, marginTop: 16 }}>
          Plafon + interruptor + tomada
        </div>
        <div style={{ fontSize: 44, marginTop: 24, color: "#444" }}>no lugar do ventilador de teto</div>
      </div>
    </AbsoluteFill>
  );
};

const Final: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < T.fim) return null;
  const entra = spring({ frame: frame - T.fim, fps, config: { damping: 16 } });
  const itens: [string, string][] = [
    ["Interruptor", "fase + retorno"],
    ["Tomada", "fase + neutro"],
    ["Plafon", "retorno + neutro"],
    ["Cinza", "isolado"],
  ];
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", background: `rgba(15,17,20,${0.85 * entra})` }}>
      <div style={{ width: 920, color: "#fff", opacity: entra, transform: `translateY(${interpolate(entra, [0, 1], [60, 0])}px)` }}>
        <div style={{ fontSize: 72, fontWeight: 900, marginBottom: 50 }}>Resumo</div>
        {itens.map(([a, b], i) => {
          const s = spring({ frame: frame - T.fim - 10 - i * 8, fps, config: { damping: 16 } });
          return (
            <div
              key={a}
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 50,
                padding: "30px 0",
                borderBottom: "2px solid rgba(255,255,255,0.15)",
                opacity: s,
                transform: `translateX(${interpolate(s, [0, 1], [60, 0])}px)`,
              }}
            >
              <span style={{ fontWeight: 800 }}>{a}</span>
              <span style={{ color: "#ffd400" }}>{b}</span>
            </div>
          );
        })}
        <div style={{ fontSize: 40, marginTop: 50, color: "#ff8a80", lineHeight: 1.3 }}>
          Sempre com o disjuntor desligado. Na dúvida, chame um eletricista.
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Plafon3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(#dfe6ee, #f4f1ea)", fontFamily: "DejaVu Sans, Arial, sans-serif" }}>
      <ThreeCanvas width={width} height={height} camera={{ fov: 42, near: 0.1, far: 100 }}>
        <CameraRig frame={frame} />
        <Cena />
      </ThreeCanvas>
      <Titulo />
      <Legenda />
      <Final />
    </AbsoluteFill>
  );
};
