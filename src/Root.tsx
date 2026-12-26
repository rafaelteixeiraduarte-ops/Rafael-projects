import { Composition } from "remotion";
import { Intro, introSchemaDefaults } from "./compositions/Intro";
import { PalavraAmanha } from "./compositions/PalavraAmanha";
import { PalavraGratidao } from "./compositions/PalavraGratidao";
import { PalavraLampada } from "./compositions/PalavraLampada";
import { PalavraSemente } from "./compositions/PalavraSemente";
import { PalavraPerdao } from "./compositions/PalavraPerdao";
import { PalavraMedo } from "./compositions/PalavraMedo";
import { PalavraCalma } from "./compositions/PalavraCalma";
import { PalavraAmigo } from "./compositions/PalavraAmigo";
import { PalavraRocha } from "./compositions/PalavraRocha";
import { PalavraForca } from "./compositions/PalavraForca";
import { PalavraPipa } from "./compositions/PalavraPipa";
import { PalavraOvelha } from "./compositions/PalavraOvelha";
import { PalavraEspelho } from "./compositions/PalavraEspelho";
import { PalavraIpe } from "./compositions/PalavraIpe";
import { PalavraPao } from "./compositions/PalavraPao";
import { PalavraVaso } from "./compositions/PalavraVaso";
import { PalavraNatal } from "./compositions/PalavraNatal";
import { PalavraNovo } from "./compositions/PalavraNovo";
import { PalavraPasso } from "./compositions/PalavraPasso";
import { PalavraMochila } from "./compositions/PalavraMochila";
import { PalavraGirassol } from "./compositions/PalavraGirassol";
import { PalavraPasseio } from "./compositions/PalavraPasseio";
import { PalavraPorta } from "./compositions/PalavraPorta";
import { PalavraBarco } from "./compositions/PalavraBarco";
import { PalavraMesa } from "./compositions/PalavraMesa";
import { PalavraGigante } from "./compositions/PalavraGigante";
import { PalavraMel } from "./compositions/PalavraMel";
import { PalavraTesouro } from "./compositions/PalavraTesouro";
import { PalavraMontanha } from "./compositions/PalavraMontanha";
import { PalavraCaminho } from "./compositions/PalavraCaminho";
import { PalavraSono } from "./compositions/PalavraSono";
import { PalavraPalco } from "./compositions/PalavraPalco";
import { PalavraCachorro } from "./compositions/PalavraCachorro";
import { PalavraPassaros } from "./compositions/PalavraPassaros";
import { PalavraPecas } from "./compositions/PalavraPecas";
import { PalavraOuvir } from "./compositions/PalavraOuvir";
import { PalavraVela } from "./compositions/PalavraVela";
import { PalavraAcima } from "./compositions/PalavraAcima";
import { PalavraAnjos } from "./compositions/PalavraAnjos";
import { PalavraSorte } from "./compositions/PalavraSorte";
import { PalavraPais } from "./compositions/PalavraPais";
import { PalavraRapaz } from "./compositions/PalavraRapaz";
import { PalavraSeguro } from "./compositions/PalavraSeguro";
import { PalavraCadeira } from "./compositions/PalavraCadeira";
import { PalavraTrem } from "./compositions/PalavraTrem";
import { PalavraSaudade } from "./compositions/PalavraSaudade";
import { PalavraParaiso } from "./compositions/PalavraParaiso";
import { PalavraSol } from "./compositions/PalavraSol";
import { PalavraLuta } from "./compositions/PalavraLuta";
import { PalavraTrabalho } from "./compositions/PalavraTrabalho";
import { PalavraInveja } from "./compositions/PalavraInveja";
import { PalavraBriga } from "./compositions/PalavraBriga";
import { PalavraTransito } from "./compositions/PalavraTransito";
import { PalavraSacolas } from "./compositions/PalavraSacolas";
import { PalavraFio } from "./compositions/PalavraFio";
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
        id="PalavraAmanha"
        component={PalavraAmanha}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraLampada"
        component={PalavraLampada}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraSemente"
        component={PalavraSemente}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraGratidao"
        component={PalavraGratidao}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraPerdao"
        component={PalavraPerdao}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraMedo"
        component={PalavraMedo}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraCalma"
        component={PalavraCalma}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraAmigo"
        component={PalavraAmigo}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraRocha"
        component={PalavraRocha}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraForca"
        component={PalavraForca}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraPipa"
        component={PalavraPipa}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraOvelha"
        component={PalavraOvelha}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraEspelho"
        component={PalavraEspelho}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraIpe"
        component={PalavraIpe}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraPao"
        component={PalavraPao}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraVaso"
        component={PalavraVaso}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraNatal"
        component={PalavraNatal}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraNovo"
        component={PalavraNovo}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraPasso"
        component={PalavraPasso}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraMochila"
        component={PalavraMochila}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraGirassol"
        component={PalavraGirassol}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraPasseio"
        component={PalavraPasseio}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraPorta"
        component={PalavraPorta}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraBarco"
        component={PalavraBarco}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraMesa"
        component={PalavraMesa}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraGigante"
        component={PalavraGigante}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraMel"
        component={PalavraMel}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraTesouro"
        component={PalavraTesouro}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraMontanha"
        component={PalavraMontanha}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraCaminho"
        component={PalavraCaminho}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraSono"
        component={PalavraSono}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraPalco"
        component={PalavraPalco}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraCachorro"
        component={PalavraCachorro}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraPassaros"
        component={PalavraPassaros}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraPecas"
        component={PalavraPecas}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraOuvir"
        component={PalavraOuvir}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraVela"
        component={PalavraVela}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraAcima"
        component={PalavraAcima}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraAnjos"
        component={PalavraAnjos}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraSorte"
        component={PalavraSorte}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraPais"
        component={PalavraPais}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraRapaz"
        component={PalavraRapaz}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraSeguro"
        component={PalavraSeguro}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraCadeira"
        component={PalavraCadeira}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraTrem"
        component={PalavraTrem}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraSaudade"
        component={PalavraSaudade}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraParaiso"
        component={PalavraParaiso}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraSol"
        component={PalavraSol}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraLuta"
        component={PalavraLuta}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraTrabalho"
        component={PalavraTrabalho}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraInveja"
        component={PalavraInveja}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraBriga"
        component={PalavraBriga}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraTransito"
        component={PalavraTransito}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraSacolas"
        component={PalavraSacolas}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalavraFio"
        component={PalavraFio}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
