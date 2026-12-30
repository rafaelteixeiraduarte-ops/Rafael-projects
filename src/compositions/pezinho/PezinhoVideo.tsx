import React from "react";
import { AbsoluteFill, Audio, Easing, Series, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Braco, COLUNAS, CONTORNO_FRENTE, CONTORNO_ORELHA, COR, Maquina, Nuca, Pelinhos, Rosto, clamp, noCaminho } from "./Desenhos";

const FONTE = "'Inter Display', Inter, sans-serif";
const suave = { ...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1) };
const vai = { ...clamp, easing: Easing.inOut(Easing.ease) };

type Legenda = { de: number; texto: string };

// Título em cima, desenho no meio, instrução embaixo.
const Cena: React.FC<{
  titulo: string;
  erro?: boolean;
  legendas: Legenda[];
  children: React.ReactNode;
}> = ({ titulo, erro, legendas, children }) => {
  const frame = useCurrentFrame();
  const atual = [...legendas].reverse().find((l) => frame >= l.de) ?? legendas[0];
  return (
    <AbsoluteFill style={{ fontFamily: FONTE, color: COR.tinta }}>
      <svg viewBox="0 0 1000 1100" style={{ position: "absolute", left: 0, top: 330, width: 1080, height: 1188, overflow: "hidden" }}>
        {children}
      </svg>
      <div
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          top: 130,
          fontSize: 100,
          lineHeight: 1.02,
          fontWeight: 800,
          letterSpacing: "-0.03em",
          textWrap: "balance",
          color: erro ? COR.vermelho : COR.tinta,
          translate: `0px ${interpolate(frame, [0, 14], [40, 0], suave)}px`,
          opacity: interpolate(frame, [0, 8], [0, 1], clamp),
        }}
      >
        {titulo}
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1518,
          bottom: 0,
          background: erro ? COR.vermelho : COR.tinta,
          color: "#fff",
          padding: "56px 80px",
          fontSize: 66,
          lineHeight: 1.18,
          fontWeight: 600,
          letterSpacing: "-0.015em",
        }}
      >
        <div
          style={{
            textWrap: "balance",
            opacity: interpolate(frame - atual.de, [0, 8], [0, 1], clamp),
            translate: `0px ${interpolate(frame - atual.de, [0, 12], [24, 0], suave)}px`,
          }}
        >
          {atual.texto}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Abertura = () => {
  const f = useCurrentFrame();
  return (
    <Cena titulo="Como manter o corte em casa" legendas={[{ de: 0, texto: "Retoque o degradê e o pezinho a cada 2 semanas, mais ou menos." }]}>
      <Rosto />
      <Maquina frame={f} x={interpolate(f, [5, 40], [1100, 640], suave)} y={600} giro={-50} />
    </Cena>
  );
};

const Oleo = () => {
  const f = useCurrentFrame();
  const gota = (ini: number) => ({
    y: interpolate(f, [ini, ini + 16], [270, 425], { ...clamp, easing: Easing.in(Easing.quad) }),
    o: f >= ini && f < ini + 16 ? 1 : 0,
  });
  const ligada = f >= 120 && f < 180;
  const pano = interpolate(f, [190, 235], [-420, 420], vai);
  return (
    <Cena
      titulo="1. Óleo na lâmina"
      legendas={[
        { de: 0, texto: "Máquina desligada: pingue 1 ou 2 gotas de óleo próprio." },
        { de: 115, texto: "Ligue por 10 segundos para espalhar." },
        { de: 185, texto: "Desligue e limpe o excesso com papel." },
      ]}
    >
      <Maquina frame={f} x={500} y={430} escala={1.9} ligada={ligada} />
      <g transform={`translate(${interpolate(f, [100, 118], [0, 700], vai)} ${interpolate(f, [0, 18], [-300, 0], suave)})`}>
        <path d="M 440 -40 H 560 V 130 L 520 170 L 507 250 H 493 L 480 170 L 440 130 Z" fill="#fff" />
        <rect x={440} y={20} width={120} height={80} fill={COR.vermelho} />
        <text x={500} y={74} textAnchor="middle" fontSize={38} fontWeight={800} fill="#fff" fontFamily={FONTE}>ÓLEO</text>
      </g>
      {[35, 68].map((i) => {
        const g = gota(i);
        return <path key={i} d={`M 500 ${g.y - 28} C 520 ${g.y} 518 ${g.y + 18} 500 ${g.y + 18} C 482 ${g.y + 18} 480 ${g.y} 500 ${g.y - 28} Z`} fill="#D99A12" opacity={g.o} />;
      })}
      {f >= 188 && (
        <path d={`M ${330 + pano} 400 l 330 -30 l 20 190 l -330 30 Z`} fill="#fff" stroke={COR.rejunte} strokeWidth={6} />
      )}
    </Cena>
  );
};

const Lamina: React.FC<{ x: number; certa: boolean; frame: number }> = ({ x, certa, frame }) => {
  const cor = certa ? COR.verde : COR.vermelho;
  const topo = certa ? 372 : 296;
  const mexe = Math.sin(frame / 2.2) * 9;
  return (
    <g transform={`translate(${x} 0)`}>
      {Array.from({ length: 8 }).map((_, i) => (
        <path key={i} d={`M ${i * 50 + 4} 560 V 330 Q ${i * 50 + 19} 300 ${i * 50 + 34} 330 V 560 Z`} fill={COR.latao} />
      ))}
      <rect y={500} width={388} height={190} fill={COR.latao} />
      <g transform={`translate(${mexe} 0)`}>
        {Array.from({ length: 6 }).map((_, i) => (
          <path key={i} d={`M ${i * 56 + 32} 600 L ${i * 56 + 42} ${topo} H ${i * 56 + 64} L ${i * 56 + 74} 600 Z`} fill={COR.aco} />
        ))}
        <rect x={32} y={570} width={322} height={80} fill={COR.aco} />
      </g>
      <path d={`M -14 316 H 402 M -14 ${topo} H 402`} stroke={cor} strokeWidth={6} strokeDasharray="16 11" />
      <circle cx={194} cy={800} r={62} fill={cor} />
      <path d={certa ? "M 164 802 l 22 24 l 42 -50" : "M 170 776 l 48 48 M 218 776 l -48 48"} stroke="#fff" strokeWidth={15} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <text x={194} y={935} textAnchor="middle" fontSize={50} fontWeight={800} fill={cor} fontFamily={FONTE}>{certa ? "Recuada" : "Passando"}</text>
    </g>
  );
};

const Conferir = () => {
  const f = useCurrentFrame();
  return (
    <Cena
      titulo="2. Confira a lâmina"
      legendas={[
        { de: 0, texto: "A lâmina que se mexe (cinza) deve ficar um pouco recuada." },
        { de: 115, texto: "Se estiver igual ou passando da outra, não use: ela corta a pele." },
      ]}
    >
      <Lamina x={70} certa frame={f} />
      <g opacity={interpolate(f, [100, 115], [0.25, 1], clamp)}>
        <Lamina x={545} certa={false} frame={f} />
      </g>
    </Cena>
  );
};

const Teste = () => {
  const f = useCurrentFrame();
  return (
    <Cena
      titulo="3. Teste no antebraço"
      legendas={[
        { de: 0, texto: "Encoste de leve e deslize." },
        { de: 75, texto: "Arranhou ou beliscou? Não use no rosto nem na nuca." },
      ]}
    >
      <Braco />
      <Maquina frame={f} ligada={f > 20} x={interpolate(f, [20, 70, 120], [560, 220, 480], vai)} y={interpolate(f, [0, 20], [400, 610], suave)} giro={150} />
    </Cena>
  );
};

// [início, x, y inicial, y final, pente em mm]
const PASSADAS: [number, number, number, number, number][] = [
  [40, 330, 800, 645, 4],
  [90, 546, 645, 480, 4],
  [140, 330, 800, 645, 4],
  [235, 330, 800, 712, 3],
  [285, 546, 645, 548, 3],
];
const Degrade = () => {
  const f = useCurrentFrame();
  const n = Math.max(0, PASSADAS.filter((p) => f >= p[0] - 14).length - 1);
  const [ini, x, y0, y1, mm] = PASSADAS[n];
  const ant = PASSADAS[Math.max(0, n - 1)];
  const t = interpolate(f, [ini - 14, ini], [0, 1], vai);
  const sobe = interpolate(f, [ini, ini + 28], [0, 1], vai);
  const solta = interpolate(f, [ini + 18, ini + 34], [0, 1], vai);
  const xAtual = n === 0 ? x : ant[1] + (x - ant[1]) * t;
  const deOnde = n === 0 ? y0 + 250 : ant[3];
  const y = sobe > 0 ? y0 + (y1 - y0) * sobe : deOnde + (y0 - deOnde) * t;
  const afasta = sobe > 0 ? solta : n === 0 ? 0 : 1 - t;
  const fim = interpolate(f, [322, 342], [0, 600], vai);
  const h = mm === 4 ? 130 : 65;
  return (
    <Cena
      titulo="4. Degradê"
      legendas={[
        { de: 0, texto: "Pente de 4 mm: só na faixa amarela, 2 dedos de altura." },
        { de: 125, texto: "Vá afastando a máquina da cabeça enquanto sobe." },
        { de: 218, texto: "Pente de 3 mm: repita só no primeiro dedo de altura." },
      ]}
    >
      <g transform="translate(500 40) scale(1.2) translate(-510 -105)">
        <Rosto crescido={interpolate(f, [40, 170, 235, 315], [0.7, 0.3, 0.3, 0], clamp)} />
        <g clipPath="url(#cCabelo)" fill="#F2C230" opacity={interpolate(f, [8, 22, 322, 340], [0, 0.55, 0.55, 0], clamp)}>
          <rect x={150} y={776 - h} width={246} height={h} />
          <rect x={505} y={600 - h} width={110} height={h} />
        </g>
        <Maquina frame={f} ligada={f > 30 && f < 322} pente={`${mm} mm`} x={xAtual} y={y + fim} giro={-4 + afasta * 14} escala={0.6 + afasta * 0.1} />
      </g>
    </Cena>
  );
};

const Orelha = () => {
  const f = useCurrentFrame();
  const u1 = interpolate(f, [55, 125], [0, 1], clamp);
  const u2 = interpolate(f, [175, 262], [0, 1], clamp);
  const dobra = interpolate(f, [135, 160], [0, 1], vai);
  const a = noCaminho(CONTORNO_FRENTE, u1);
  const b = noCaminho(CONTORNO_ORELHA, u2);
  const troca = interpolate(f, [130, 172], [0, 1], vai);
  const sai = interpolate(f, [268, 290], [0, 1], vai);
  const chega = interpolate(f, [15, 50], [1, 0], suave);
  const arco = Math.sin(troca * Math.PI);
  const x = a.x + (b.x - a.x) * troca + arco * 130 + chega * 500 - sai * 500;
  const y = a.y + (b.y - a.y) * troca + arco * 160 + chega * 200 + sai * 300;
  const giro = a.giro + (b.giro - a.giro) * troca;
  const zoom = "translate(500 40) scale(1.2) translate(-510 -105)";
  return (
    <Cena
      titulo="5. Costeleta e orelha"
      legendas={[
        { de: 0, texto: "Sem pente, use só o cantinho da lâmina. Toques curtos e leves." },
        { de: 130, texto: "Dobre a orelha para baixo e siga a linha que já existe." },
        { de: 265, texto: "Compare os dois lados no espelho." },
      ]}
    >
      <g transform={zoom}>
        <Rosto orelha={dobra * (1 - sai)} />
        <Pelinhos pts={CONTORNO_FRENTE} u={u1} dx={30} dy={22} n={16} />
        <Pelinhos pts={CONTORNO_ORELHA} u={u2} dx={14} dy={32} n={18} />
        <path
          d="M 600 462 L 582 596 L 520 604 L 512 540 C 500 486 428 478 398 530 C 380 570 385 650 394 700"
          fill="none"
          stroke={COR.vermelho}
          strokeWidth={5}
          strokeDasharray="12 9"
          opacity={interpolate(f, [10, 25, 265, 280], [0, 1, 1, 0], clamp)}
        />
        <Maquina frame={f} ligada={f > 45 && f < 268} x={x} y={y} giro={giro} escala={0.75} ancora={interpolate(troca, [0, 1], [70, 0])} />
      </g>
    </Cena>
  );
};

const NucaCena = () => {
  const f = useCurrentFrame();
  const ini = [45, 100, 155];
  const prog = ini.map((i) => interpolate(f, [i, i + 38], [0, 1], vai));
  const x = interpolate(f, [83, 98, 138, 153], [COLUNAS[0], COLUNAS[1], COLUNAS[1], COLUNAS[2]], vai);
  const c = f < 90 ? 0 : f < 145 ? 1 : 2;
  const volta = c === 0 ? interpolate(f, [83, 90], [0, 1], clamp) : c === 1 ? interpolate(f, [138, 145], [0, 1], clamp) : 0;
  const yCorte = interpolate(prog[c], [0, 1], [1010, 795]);
  const y = yCorte + volta * 215 + interpolate(f, [15, 42], [300, 0], suave) + interpolate(f, [200, 220], [0, 500], vai);
  return (
    <Cena
      titulo="6. Nuca"
      legendas={[
        { de: 0, texto: "Limpe só os pelos do pescoço, de baixo para cima." },
        { de: 105, texto: "Pare antes de chegar no cabelo." },
        { de: 200, texto: "Não faça linha reta. De preferência, peça ajuda." },
      ]}
    >
      <g transform="translate(500 20) scale(1.12) translate(-500 -118)">
        <Nuca progresso={prog} />
        <path d="M 325 788 H 675" stroke={COR.vermelho} strokeWidth={6} strokeDasharray="14 10" opacity={interpolate(f, [10, 25, 200, 215], [0, 1, 1, 0], clamp)} />
        <Maquina frame={f} ligada={f > 35 && f < 200} x={x} y={y} escala={0.8} />
      </g>
    </Cena>
  );
};

const Xis: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${interpolate(f, [22, 34], [0.6, 1], suave)})`} opacity={interpolate(f, [22, 27], [0, 1], clamp)}>
      <circle r={82} fill={COR.vermelho} />
      <path d="M -32 -32 L 32 32 M 32 -32 L -32 32" stroke="#fff" strokeWidth={20} strokeLinecap="round" />
    </g>
  );
};

const Erro1 = () => {
  const f = useCurrentFrame();
  const y = interpolate(f, [10, 70], [780, 600], vai);
  return (
    <Cena erro titulo="Erro: subir a linha" legendas={[{ de: 0, texto: "Tentar igualar os lados só faz a linha subir. Na dúvida, pare." }]}>
      <Nuca progresso={[1, 1, 1]} semPelos />
      <path d={`M 250 ${y} H 750`} stroke={COR.vermelho} strokeWidth={14} />
      <path d={`M 500 ${y - 30} v -110 m -38 42 l 38 -42 l 38 42`} stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Xis x={860} y={250} />
    </Cena>
  );
};
const Erro2 = () => {
  const f = useCurrentFrame();
  return (
    <Cena erro titulo="Erro: apertar a máquina" legendas={[{ de: 0, texto: "Força irrita a pele e pode cortar. Só encoste." }]}>
      <Braco marca={interpolate(f, [25, 45], [0, 1], clamp)} />
      <Maquina frame={f} ligada x={interpolate(f, [20, 50], [400, 590], vai)} y={interpolate(f, [0, 15], [420, 625], suave)} giro={165} />
      <Xis x={860} y={250} />
    </Cena>
  );
};
const Erro3 = () => {
  const f = useCurrentFrame();
  return (
    <Cena erro titulo="Erro: subir demais" legendas={[{ de: 0, texto: "Área vermelha é do barbeiro. Até o maior pente é curto demais ali." }]}>
      <Rosto zonaDegrade={interpolate(f, [10, 25], [0, 1], clamp)} />
      <Xis x={880} y={250} />
    </Cena>
  );
};

const Final = () => {
  const f = useCurrentFrame();
  return (
    <Cena titulo="Para terminar" legendas={[{ de: 0, texto: "Na dúvida, tire menos. Dá para cortar mais depois." }]}>
      {["Lave com água fria", "Passe hidratante sem álcool", "Limpe a lâmina com escovinha"].map((t, i) => {
        const p = interpolate(f, [10 + i * 22, 26 + i * 22], [0, 1], suave);
        return (
          <g key={t} opacity={p} transform={`translate(0 ${250 + i * 210 + (1 - p) * 30})`}>
            <circle cx={124} cy={0} r={50} fill={COR.verde} />
            <path d="M 100 2 l 17 19 l 33 -40" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <text x={205} y={19} fontSize={50} fontWeight={700} letterSpacing="-0.02em" fill={COR.tinta} fontFamily={FONTE}>{t}</text>
          </g>
        );
      })}
    </Cena>
  );
};

const CENAS: [React.FC, number][] = [
  [Abertura, 120],
  [Oleo, 240],
  [Conferir, 210],
  [Teste, 150],
  [Degrade, 345],
  [Orelha, 315],
  [NucaCena, 270],
  [Erro1, 100],
  [Erro2, 85],
  [Erro3, 95],
  [Final, 150],
];
export const PEZINHO_DURACAO = CENAS.reduce((s, c) => s + c[1], 0);

export const PezinhoVideo: React.FC = () => (
  <AbsoluteFill
    style={{
      backgroundColor: COR.fundo,
      backgroundImage: `linear-gradient(${COR.rejunte} 5px, transparent 5px), linear-gradient(90deg, ${COR.rejunte} 5px, transparent 5px)`,
      backgroundSize: "360px 360px",
    }}
  >
    <Audio src={staticFile("pezinho-trilha.wav")} />
    <Series>
      {CENAS.map(([C, d], i) => (
        <Series.Sequence key={i} durationInFrames={d}>
          <C />
        </Series.Sequence>
      ))}
    </Series>
  </AbsoluteFill>
);
