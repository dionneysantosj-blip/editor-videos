import React from "react";
import { Composition, Folder } from "remotion";
import { FORMATOS } from "./kit";
import { Kepler452b, DURACAO_S as KEPLER_S } from "./videos/video-1-kepler-452b/Kepler452b";
import { EscalaKardashev, DURACAO_S as KARDASHEV_S } from "./videos/video-2-escala-kardashev/EscalaKardashev";
import { Trappist1e, DURACAO_S as TRAPPIST_S } from "./videos/video-3-trappist-1e/Trappist1e";
import { VoceNuncaViuOAgora, DURACAO_S as AGORA_S } from "./videos/video-6-voce-nunca-viu-o-agora/VoceNuncaViuOAgora";
import { EstrangeirosNaPropriaCasa, DURACAO_S as ESTR_S } from "./videos/video-7-estrangeiros-na-propria-casa/EstrangeirosNaPropriaCasa";
import { VoltarNoTempo, DURACAO_S as VOLTAR_S } from "./videos/video-5-voltar-no-tempo/VoltarNoTempo";
import { FossilEmMarte, DURACAO_S as FOSSIL_S } from "./videos/video-4-fossil-em-marte/FossilEmMarte";

/**
 * Registro dos vídeos. Cada vídeo novo:
 *  - componente em src/videos/<slug>/
 *  - <Composition id="<Nome>-16x9" ... {...FORMATOS.horizontal} /> e/ou "<Nome>-9x16" ({...FORMATOS.vertical}), 30 fps
 * Ver CLAUDE.md.
 */
export const RemotionRoot: React.FC = () => {
  return (
    <Folder name="Videos">
      <Composition id="Kepler452b-16x9" component={Kepler452b} durationInFrames={KEPLER_S * 30} fps={30} {...FORMATOS.horizontal} />
      <Composition id="VoceNuncaViuOAgora-16x9" component={VoceNuncaViuOAgora} durationInFrames={Math.round(AGORA_S * 30)} fps={30} {...FORMATOS.horizontal} />
      <Composition id="EstrangeirosNaPropriaCasa-16x9" component={EstrangeirosNaPropriaCasa} durationInFrames={Math.round(ESTR_S * 30)} fps={30} {...FORMATOS.horizontal} />
      <Composition id="VoltarNoTempo-16x9" component={VoltarNoTempo} durationInFrames={Math.round(VOLTAR_S * 30)} fps={30} {...FORMATOS.horizontal} />
      <Composition id="FossilEmMarte-16x9" component={FossilEmMarte} durationInFrames={Math.round(FOSSIL_S * 30)} fps={30} {...FORMATOS.horizontal} />
      <Composition id="Trappist1e-16x9" component={Trappist1e} durationInFrames={Math.round(TRAPPIST_S * 30)} fps={30} {...FORMATOS.horizontal} />
      <Composition id="EscalaKardashev-16x9" component={EscalaKardashev} durationInFrames={KARDASHEV_S * 30} fps={30} {...FORMATOS.horizontal} />
    </Folder>
  );
};
