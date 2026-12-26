import { Composition } from "remotion";
import { Intro, introSchemaDefaults } from "./compositions/Intro";
import { AnuncioMestre, DURACAO_ANUNCIO } from "./compositions/mestre/AnuncioMestre";
import { ChamadaFinal } from "./compositions/mestre/ChamadaFinal";
import { TachisVideo } from "./compositions/tachis/TachisVideo";

// Cada <Composition> é um vídeo que pode ser renderizado.
// 16:9 para YouTube, 9:16 para Reels / Shorts / TikTok.
export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Intro"
        component={Intro}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={introSchemaDefaults}
      />
      <Composition
        id="IntroVertical"
        component={Intro}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={introSchemaDefaults}
      />
      <Composition
        id="Tachis"
        component={TachisVideo}
        durationInFrames={900}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="MestreChamadaFinal"
        component={ChamadaFinal}
        durationInFrames={210}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AnuncioMestre"
        component={AnuncioMestre}
        durationInFrames={DURACAO_ANUNCIO}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
