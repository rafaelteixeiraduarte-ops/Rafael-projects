import { Composition } from "remotion";
import { Intro, introSchemaDefaults } from "./compositions/Intro";
import { AnuncioResende, DURACAO_ANUNCIO } from "./compositions/vespera/AnuncioResende";
import { DURACAO_APP, ReelApp } from "./compositions/vespera/ReelApp";
import { DURACAO, ReelResende } from "./compositions/vespera/ReelResende";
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
        id="AnuncioResende"
        component={AnuncioResende}
        durationInFrames={DURACAO_ANUNCIO}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ReelApp"
        component={ReelApp}
        durationInFrames={DURACAO_APP}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ReelResende"
        component={ReelResende}
        durationInFrames={DURACAO}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
