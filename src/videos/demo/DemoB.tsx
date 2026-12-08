/**
 * DEMO — ESTILO B (vídeo-ensaio com motion graphics)
 * Cortes rápidos, legenda em blocos, lower-thirds âmbar, círculo de destaque, contador,
 * mostrador e painel de telemetria gerado no HyperFrames (overlay transparente).
 */
import React from "react";
import { AbsoluteFill, Sequence, useVideoConfig } from "remotion";
import type { Caption } from "@remotion/captions";
import { CirculoDestaque, Contador, FilmLook, Legendas, Montagem, Mostrador, Narracao, Overlay, Rotulo, Sfx, TituloCapitulo, Trilha, useFormato } from "../../kit";
import legendas from "../../../public/demo/legendas.json";

const L = legendas as Caption[];
const s = (seg: number, fps: number) => Math.round(seg * fps);

export const DemoB: React.FC = () => {
  const { fps } = useVideoConfig();
  const { vertical } = useFormato();
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <FilmLook grade={0.8}>
        <Montagem
          cenas={[
            { ate: 2.62, shot: { src: "demo/terra.jpg", movimento: "aproximar" }, transicao: "corte" },
            { ate: 5.6, shot: { src: "demo/nebulosa.jpg", movimento: "deriva-dir" }, transicao: "glitch" },
            { ate: 8.58, shot: { src: "demo/estrelas-voo.mp4", movimento: "aproximar", intensidade: 0.04 }, transicao: "corte" },
            { ate: 11.04, shot: { src: "demo/saturno.jpg", movimento: "subir" }, transicao: "corte" },
            { ate: 12.94, shot: { src: "demo/estrela.jpg", movimento: "aproximar", foco: "62% 45%" }, transicao: "corte" },
            { ate: 18.62, shot: { src: "demo/terra.jpg", movimento: "deriva-esq" }, transicao: "dissolve" },
            { ate: 21.5, shot: { src: "demo/buraco-negro.jpg", movimento: "aproximar", intensidade: 0.1 } },
          ]}
        />
      </FilmLook>

      <Sequence from={0} durationInFrames={s(2.6, fps)} name="título canto">
        <TituloCapitulo titulo="Escala Kardashev" posicao="canto" />
      </Sequence>
      <Legendas legendas={L} modo="blocos" destaques={["kardashev", "energia"]} ocultar={[{ inicio: 13.4, fim: 18.5 }]} deslocamento={vertical ? 0 : 300} />
      <Sequence from={s(2.7, fps)} durationInFrames={s(2.9, fps)} name="lower-third Kardashev">
        <Rotulo titulo="Nikolai Kardashev" linha2="astrônomo soviético · 1964" x={vertical ? 8 : 6} y={vertical ? 30 : 12} />
      </Sequence>
      <Sequence from={s(5.6, fps)} durationInFrames={s(4.5, fps)} name="HUD telemetria (HyperFrames)">
        <Overlay src={vertical ? "overlays/hud-telemetria-9x16.webm" : "overlays/hud-telemetria.webm"} />
      </Sequence>
      <Sequence from={s(8.7, fps)} durationInFrames={s(2.3, fps)} name="mostrador">
        <Mostrador esquerda="TECNOLOGIA" direita="ENERGIA" topo="CRITÉRIO" valor={0.85} x={50} y={vertical ? 40 : 45} raio={vertical ? 260 : 210} />
      </Sequence>
      <Sequence from={s(11.1, fps)} durationInFrames={s(1.8, fps)} name="círculo ENERGIA">
        <CirculoDestaque x={vertical ? 60 : 62} y={45} raio={150} rotulo="ENERGIA" />
      </Sequence>
      <Sequence from={s(13.4, fps)} durationInFrames={s(5.0, fps)} name="contador 0,7">
        <Contador ate={0.7} casas={1} legenda="nível da humanidade" duracaoContagem={2.2} y={vertical ? 45 : 50} />
      </Sequence>

      <Narracao src="demo/narracao.wav" />
      <Trilha legendas={L} volumeAlto={0.18} volumeSobVoz={0.06} />
      <Sfx nome="whoosh-curto" em={2.62} volume={0.3} />
      <Sfx nome="tique" em={2.75} volume={0.5} />
      <Sfx nome="glitch" em={5.6} volume={0.35} />
      <Sfx nome="whoosh-curto" em={8.58} volume={0.3} />
      <Sfx nome="tique" em={8.8} volume={0.4} />
      <Sfx nome="whoosh" em={11.04} volume={0.3} />
      <Sfx nome="impacto" em={11.2} volume={0.35} />
      <Sfx nome="whoosh-curto" em={12.94} volume={0.3} />
      <Sfx nome="riser" em={15.6} volume={0.25} />
      <Sfx nome="whoosh-longo" em={18.62} volume={0.3} />
    </AbsoluteFill>
  );
};
