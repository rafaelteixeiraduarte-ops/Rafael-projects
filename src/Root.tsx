import { Composition } from "remotion";
import { Intro, introSchemaDefaults } from "./compositions/Intro";
import { TachisVideo } from "./compositions/tachis/TachisVideo";
import { LogoMotion } from "./compositions/tachis/LogoMotion";
import { LogoGlitch } from "./compositions/tachis/LogoGlitch";
import { LogoCostura } from "./compositions/tachis/LogoCostura";
import { LogoBlocos } from "./compositions/tachis/LogoBlocos";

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
        id="TachisLogo"
        component={LogoMotion}
        durationInFrames={240}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="TachisLogoVertical"
        component={LogoMotion}
        durationInFrames={240}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TachisLogoGlitch"
        component={LogoGlitch}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="TachisLogoGlitchVertical"
        component={LogoGlitch}
        durationInFrames={180}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TachisLogoCostura"
        component={LogoCostura}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="TachisLogoCosturaVertical"
        component={LogoCostura}
        durationInFrames={180}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TachisLogoBlocos"
        component={LogoBlocos}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="TachisLogoBlocosVertical"
        component={LogoBlocos}
        durationInFrames={180}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
