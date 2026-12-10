import React from "react";
import { Composition, Folder } from "remotion";
import { FORMATOS } from "./kit";
import { Kepler452b, DURACAO_S as KEPLER_S } from "./videos/video-1-kepler-452b/Kepler452b";
import { EscalaKardashev, DURACAO_S as KARDASHEV_S } from "./videos/video-2-escala-kardashev/EscalaKardashev";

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
      <Composition id="EscalaKardashev-16x9" component={EscalaKardashev} durationInFrames={KARDASHEV_S * 30} fps={30} {...FORMATOS.horizontal} />
    </Folder>
  );
};
