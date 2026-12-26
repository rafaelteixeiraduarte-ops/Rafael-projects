import { ComponentProps, ReactNode } from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile } from "remotion";
import { Boneco, mix, passos } from "./BonecoPalavra";
import { Texto, Versiculo, trava } from "./PalavraAmanha";

// Base dos stories de 20 s feitos para uma música conhecida: gancho, versículo,
// aplicação e frase final sobre um cenário. O tamanho da letra se ajusta sozinho
// para a linha mais longa caber com folga na direita.

const cabe = (linhas: string[], max: number) => Math.min(max, Math.floor(870 / (0.565 * Math.max(...linhas.map((l) => l.length)))));

export const Moldura: React.FC<{
  som: string;
  fundo: string;
  gancho: string[];
  verso: string[];
  fonte: string;
  aplica: string[];
  final: string[];
  children: ReactNode;
}> = ({ som, fundo, gancho, verso, fonte, aplica, final, children }) => (
  <AbsoluteFill style={{ backgroundColor: fundo }}>
    <Audio src={staticFile(`${som}.wav`)} />
    {children}
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}>
      <Texto linhas={gancho} dura={94} tamanho={cabe(gancho, 150)} claro modo="peso" />
    </Sequence>
    <Sequence from={96} durationInFrames={240}>
      <Versiculo dura={240} tamanho={cabe(verso, 122)} grande={verso} resto={[]} fonte={fonte} quandoFonte={20 + verso.join(" ").split(" ").length * 8} />
    </Sequence>
    <Sequence from={346} durationInFrames={108}>
      <Texto linhas={aplica} dura={108} tamanho={cabe(aplica, 136)} passo={6} claro />
    </Sequence>
    <Sequence from={462}>
      <Texto linhas={final} dura={138} tamanho={cabe(final, 156)} passo={7} claro fica />
    </Sequence>
  </AbsoluteFill>
);

type B = ComponentProps<typeof Boneco>;
type Tinta = B["roupa"];

// O personagem com o jeito de andar e de comemorar já resolvido.
// anda: 0 parado, 1 andando. vence: 0 braços soltos, 1 braços abertos no alto.
export const Ele: React.FC<
  Partial<Omit<B, "cabeca">> & { f: number; x: number; y: number; andado?: number; anda?: number; vence?: number; humor: number; roupa: Tinta; cabeca?: Partial<B["cabeca"]> }
> = ({ f, andado = 0, anda = 0, vence = 0, humor, esc = 1.4, cabeca, pes, mao, maoFundo, ...resto }) => {
  const b = Math.sin((andado / (4 * 28 * esc)) * 2 * Math.PI) * 26 * anda;
  return (
    <Boneco
      esc={esc}
      pes={pes ?? passos(andado, esc, 9 + 17 * anda)}
      mao={mao ?? mix(vence, { x: 12 + b, y: 13 - Math.abs(b) * 0.3 }, { x: -64, y: -92 })}
      maoFundo={maoFundo ?? mix(vence, { x: 20 - b, y: 12 - Math.abs(b) * 0.3 }, { x: 72, y: -96 })}
      dobra={1 - 1.5 * vence}
      dobraFundo={1 - 0.5 * vence}
      calca={["#33405e", "#4a5c84"]}
      sapato={["#d9d2c4", "#ffffff"]}
      cabeca={{ f, humor, noite: 0, ...cabeca }}
      {...resto}
    />
  );
};

export const Ceu: React.FC<{ id: string; cores: string[]; em?: number[] }> = ({ id, cores, em = [0, 0.5, 0.85] }) => (
  <>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        {cores.map((c, i) => <stop key={i} offset={em[i]} stopColor={c} />)}
      </linearGradient>
    </defs>
    <rect width={1080} height={1920} fill={`url(#${id})`} />
  </>
);

export const Brilho: React.FC<{ id: string; cor: string; x: number; y: number; r: number; o?: number }> = ({ id, cor, x, y, r, o = 1 }) => (
  <>
    <defs>
      <radialGradient id={id}>
        <stop offset="0" stopColor={cor} stopOpacity={0.85} />
        <stop offset="1" stopColor={cor} stopOpacity={0} />
      </radialGradient>
    </defs>
    <circle cx={x} cy={y} r={r} fill={`url(#${id})`} opacity={o} />
  </>
);

export const Estrelas: React.FC<{ f: number; o?: number }> = ({ f, o = 1 }) => (
  <>
    {Array.from({ length: 34 }, (_, i) => (
      <circle key={i} cx={(i * 211) % 1080} cy={50 + ((i * 137) % 980)} r={2 + (i % 3)} fill="#fff3d0" opacity={o * (0.4 + 0.3 * Math.sin(f / 13 + i * 2))} />
    ))}
  </>
);

export const Fagulhas: React.FC<{ f: number; x: number; y: number; o: number; cor?: string; largo?: number }> = ({ f, x, y, o, cor = "#ffe9a8", largo = 700 }) => (
  <>
    {o > 0 ? Array.from({ length: 24 }, (_, i) => {
      const t = ((f + i * 23) % 110) / 110;
      return <circle key={i} cx={x - largo / 2 + ((i * 137) % largo)} cy={y - 600 * t} r={3 + (i % 3) * 1.6} fill={cor} opacity={o * Math.sin(t * Math.PI) * 0.9} />;
    }) : null}
  </>
);

export const vai = (f: number, a: number[], b: number[], o: object = trava) => interpolate(f, a, b, o);
