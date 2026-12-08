/**
 * DEMO — ESTILO C (contemplativo)
 * Dissolves longos, planos lentos, uma palavra por vez sincronizada com a fala,
 * uma única palavra de impacto e SFX discretos.
 */
import React from "react";
import { AbsoluteFill, Sequence, useVideoConfig } from "remotion";
import type { Caption } from "@remotion/captions";
import { FilmLook, Legendas, Montagem, Narracao, PalavraImpacto, Sfx, Trilha } from "../../kit";
import legendas from "../../../public/demo/legendas.json";

const L = legendas as Caption[];
const s = (seg: number, fps: number) => Math.round(seg * fps);

export const DemoC: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <FilmLook grade={1} vinheta={0.65} grao={0.05}>
        <Montagem
          cenas={[
            { ate: 5.0, shot: { src: "demo/terra.jpg", movimento: "aproximar", intensidade: 0.06 }, transicao: "dissolveLongo" },
            { ate: 8.58, shot: { src: "demo/nebulosa.jpg", movimento: "deriva-dir", intensidade: 0.05 }, transicao: "dissolveLongo" },
            { ate: 12.94, shot: { src: "demo/estrela.jpg", movimento: "aproximar", intensidade: 0.06 }, transicao: "dissolveLongo" },
            { ate: 18.62, shot: { src: "demo/saturno.jpg", movimento: "afastar", intensidade: 0.06 }, transicao: "dissolveLongo" },
            { ate: 21.5, shot: { src: "demo/estrelas-voo.mp4", movimento: "aproximar", intensidade: 0.03 } },
          ]}
        />
      </FilmLook>
      <Legendas legendas={L} modo="palavra" ocultar={[{ inicio: 11.4, fim: 12.94 }]} />
      <Sequence from={s(11.42, fps)} durationInFrames={s(1.5, fps)} name="impacto ENERGIA">
        <PalavraImpacto palavra="Energia" cor="#F2F2F2" escala={0.8} />
      </Sequence>
      <Narracao src="demo/narracao.wav" />
      <Trilha legendas={L} volumeAlto={0.22} volumeSobVoz={0.08} />
      <Sfx nome="whoosh-longo" em={5.0} volume={0.18} />
      <Sfx nome="whoosh-longo" em={8.58} volume={0.18} />
      <Sfx nome="subdrop" em={11.42} volume={0.35} />
      <Sfx nome="whoosh-longo" em={18.62} volume={0.18} />
    </AbsoluteFill>
  );
};
