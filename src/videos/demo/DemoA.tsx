/**
 * DEMO — ESTILO A (documentário cinematográfico)
 * Corte seco no beat da palavra, legenda em blocos, palavra de impacto amarela com glow,
 * flash de luz e mergulho no preto antes do gancho. Narração de teste: trecho do vídeo de referência.
 */
import React from "react";
import { AbsoluteFill, Sequence, useVideoConfig } from "remotion";
import type { Caption } from "@remotion/captions";
import { FilmLook, Legendas, MaquinaEscrever, Montagem, Narracao, PalavraImpacto, Sfx, Trilha } from "../../kit";
import legendas from "../../../public/demo/legendas.json";

const L = legendas as Caption[];
const s = (seg: number, fps: number) => Math.round(seg * fps);

export const DemoA: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <FilmLook>
        <Montagem
          cenas={[
            { ate: 2.62, shot: { src: "demo/terra.jpg", movimento: "aproximar", intensidade: 0.08 }, transicao: "corte" },
            { ate: 5.0, shot: { src: "demo/nebulosa.jpg", movimento: "deriva-esq" }, transicao: "zoomAtraves" },
            { ate: 8.58, shot: { src: "demo/estrelas-voo.mp4", movimento: "aproximar", intensidade: 0.05 }, transicao: "flash" },
            { ate: 11.04, shot: { src: "demo/saturno.jpg", movimento: "deriva-dir" }, transicao: "corte" },
            { ate: 12.94, shot: { src: "demo/estrela.jpg", movimento: "aproximar", intensidade: 0.12 }, transicao: "corte" },
            { ate: 18.62, shot: { src: "demo/terra.jpg", movimento: "afastar", foco: "50% 40%" }, transicao: "mergulhoPreto" },
            { ate: 21.5, shot: { src: "demo/buraco-negro.jpg", movimento: "aproximar", intensidade: 0.1 } },
          ]}
        />
      </FilmLook>

      {/* texto acima do look (não recebe grão nem grade) */}
      <Legendas
        legendas={L}
        modo="blocos"
        destaques={["humanidade", "tecnologia"]}
        ocultar={[{ inicio: 0, fim: 2.62 }, { inicio: 3.86, fim: 5.0 }, { inicio: 11.04, fim: 12.94 }, { inicio: 18.62, fim: 22 }]}
      />
      <Sequence from={s(0.0, fps)} durationInFrames={s(2.55, fps)} name="impacto CIVILIZAÇÃO">
        <PalavraImpacto acima="Qual nível de" palavra="Civilização" abaixo="da humanidade?" />
      </Sequence>
      <Sequence from={s(3.86, fps)} durationInFrames={s(1.14, fps)} name="impacto KARDASHEV">
        <PalavraImpacto acima="Um astrônomo russo chamado" palavra="Kardashev" cor="#F2F2F2" escala={0.85} />
      </Sequence>
      <Sequence from={s(11.04, fps)} durationInFrames={s(1.9, fps)} name="impacto ENERGIA">
        <PalavraImpacto acima="quanta" palavra="Energia" abaixo="ela controla." />
      </Sequence>
      <Sequence from={s(18.75, fps)} durationInFrames={s(2.75, fps)} name="gancho">
        <MaquinaEscrever texto="Fica até o final..." cps={14} />
      </Sequence>

      {/* áudio */}
      <Narracao src="demo/narracao.wav" />
      <Trilha legendas={L} volumeAlto={0.2} volumeSobVoz={0.07} silencios={[{ inicio: 10.7, fim: 11.04 }]} />
      <Sfx nome="impacto" em={0.6} volume={0.5} />
      <Sfx nome="whoosh" em={2.62} volume={0.35} />
      <Sfx nome="subdrop" em={3.86} volume={0.45} />
      <Sfx nome="whoosh-curto" em={5.0} volume={0.35} />
      <Sfx nome="flash" em={8.58} volume={0.4} />
      <Sfx nome="riser-curto" em={11.04} volume={0.35} />
      <Sfx nome="braam" em={11.04} volume={0.5} />
      <Sfx nome="whoosh" em={12.94} volume={0.3} />
      <Sfx nome="whoosh-longo" em={18.62} volume={0.3} />
    </AbsoluteFill>
  );
};
