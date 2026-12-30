import { Composition } from "remotion";
import { Intro, introSchemaDefaults } from "./compositions/Intro";
import { MestreLanterna } from "./compositions/MestreLanterna";
import { SrCargoAnoNovo } from "./compositions/SrCargoAnoNovo";
import { SrCargoNatal } from "./compositions/SrCargoNatal";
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
        id="MestreLanterna"
        component={MestreLanterna}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SrCargoAnoNovo"
        component={SrCargoAnoNovo}
        durationInFrames={1050}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SrCargoNatal"
        component={SrCargoNatal}
        durationInFrames={885}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Tachis"
        component={TachisVideo}
        durationInFrames={900}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
