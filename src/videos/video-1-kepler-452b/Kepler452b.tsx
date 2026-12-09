import React from "react";
import { AbsoluteFill, interpolate, random, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import type { Caption } from "@remotion/captions";
import legendasJson from "../../../public/projetos/video-1-kepler-452b/legendas.json";
import {
  cores,
  FilmLook,
  Montagem,
  type Cena,
  PalavraImpacto,
  Contador,
  Rotulo,
  TituloCapitulo,
  MaquinaEscrever,
  Sfx,
  Narracao,
  Trilha,
} from "../../kit";

const P = "projetos/video-1-kepler-452b";
const c = (n: string) => `${P}/cenas-hd/${n}.mp4`;
const legendas = legendasJson as Caption[];

export const DURACAO_S = 105;

/** Coloca um elemento entre dois segundos da narração. */
const Em: React.FC<{ de: number; ate: number; children: React.ReactNode; nome?: string }> = ({ de, ate, children, nome }) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence from={Math.round(de * fps)} durationInFrames={Math.round((ate - de) * fps)} name={nome}>
      {children}
    </Sequence>
  );
};

// ---- montagem (pontos de corte = tempos medidos na narração) ----
const cenas: Cena[] = [
  { ate: 4.12, shot: { src: c("1.1"), movimento: "aproximar", intensidade: 0.06 } },
  { ate: 8.58, shot: { src: c("1.2"), movimento: "aproximar" }, transicao: "zoomAtraves" },
  { ate: 15.22, shot: { src: c("1.3"), movimento: "deriva-esq", intensidade: 0.05, filtro: "saturate(0.85)" } },
  { ate: 18.42, shot: { src: c("1.4"), movimento: "deriva-dir", intensidade: 0.05, filtro: "brightness(0.5) contrast(1.15) saturate(0.7)" } },
  { ate: 22.56, shot: { src: c("1.5"), movimento: "aproximar" } },
  { ate: 25.56, shot: { src: c("1.6"), movimento: "subir", filtro: "brightness(0.9)" } },
  { ate: 31.5, shot: { src: c("1.7"), movimento: "aproximar", filtro: "brightness(0.45) contrast(1.2) saturate(0.8)" }, transicao: "flash" },
  { ate: 35.34, shot: { src: c("1.8"), movimento: "afastar", filtro: "brightness(0.75)" }, transicao: "mergulhoPreto" },
  { ate: 43.64, shot: { src: c("1.5"), movimento: "aproximar", intensidade: 0.1, inicioFonte: 5 } },
  { ate: 49.32, shot: { src: c("1.9-lento"), movimento: "aproximar", velocidade: 0.98, filtro: "brightness(0.68) saturate(0.7)" }, transicao: "zoomAtraves" },
  { ate: 54.02, shot: { src: c("1.14"), movimento: "afastar", inicioFonte: 8, filtro: "saturate(0.85)" } },
  { ate: 58.14, shot: { src: c("1.10"), movimento: "descer", filtro: "brightness(0.6) contrast(1.1) saturate(0.7)" }, transicao: "dissolve" },
  { ate: 66.5, shot: { src: c("1.15"), movimento: "deriva-dir", intensidade: 0.04, filtro: "brightness(0.78) saturate(0.8)" } },
  { ate: 71.78, shot: { src: c("1.2"), movimento: "aproximar", inicioFonte: 8 }, transicao: "flash" },
  { ate: 76.76, shot: { src: c("1.19"), movimento: "afastar", filtro: "brightness(0.6) contrast(1.1) saturate(0.75)" } },
  { ate: 82.48, shot: { src: c("1.3"), movimento: "deriva-dir", intensidade: 0.05, inicioFonte: 1, filtro: "saturate(0.85)" }, transicao: "mergulhoPreto" },
  { ate: 86.24, shot: { src: c("1.16"), movimento: "parado", filtro: "brightness(0.78) saturate(0.8)" }, transicao: "glitch" },
  { ate: 90.72, shot: { src: c("1.3"), movimento: "aproximar", inicioFonte: 9.8, velocidade: 0.98, filtro: "saturate(0.85)" }, transicao: "dissolveLongo" },
  { ate: 96.58, shot: { src: c("1.8"), movimento: "afastar", intensidade: 0.05, inicioFonte: 10, filtro: "brightness(0.75)" }, transicao: "dissolveLongo" },
  { ate: 100.34, shot: { src: c("1.5"), movimento: "afastar", intensidade: 0.05, inicioFonte: 17 }, transicao: "dissolve" },
  { ate: DURACAO_S, shot: { src: c("1.12"), movimento: "aproximar", intensidade: 0.04, filtro: "brightness(0.5) contrast(1.15)" } },
];

/** "Ele existe?": o planeta pisca e some no preto. */
const PlanetaSome: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const piscando = t < 0.55 ? (random(`p${Math.floor(frame / 2)}`) > 0.5 ? 1 : 0) : 1;
  const saida = interpolate(t, [1.2, 1.8], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ backgroundColor: "#000", opacity: piscando * saida }} />;
};

const texto = "E você? Acha que tem alguém lá?";
const CPS = 14;

export const Kepler452b: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <FilmLook grade={1.3} vinheta={0.7} grao={0.06}>
        <Montagem cenas={cenas} />
        <Em de={89.6} ate={91.4} nome="planeta some">
          <PlanetaSome />
        </Em>
      </FilmLook>

      {/* ---- palavras de impacto ---- */}
      <Em de={6.26} ate={8.45} nome="PRIMO MAIS VELHO"><PalavraImpacto palavra="primo mais velho" abaixo="da Terra" /></Em>
      <Em de={9.48} ate={15.0} nome="rótulo Kepler"><Rotulo titulo="Kepler-452b" linha2="constelação de Cisne" x={6} y={72} /></Em>
      <Em de={23.58} ate={25.45} nome="ÁGUA LÍQUIDA"><PalavraImpacto palavra="água líquida" /></Em>
      <Em de={27.5} ate={31.3} nome="385 dias"><Contador ate={385} legenda="dias" duracaoContagem={1.3} /></Em>
      <Em de={40.38} ate={43.5} nome="1,5 BILHÃO"><PalavraImpacto palavra="1,5 bilhão" abaixo="de anos" /></Em>
      <Em de={47.64} ate={49.2} nome="VANTAGEM"><PalavraImpacto palavra="vantagem" /></Em>
      <Em de={51.68} ate={53.9} nome="60% maior"><Contador ate={60} sufixo="%" legenda="maior" duracaoContagem={0.9} /></Em>
      <Em de={55.82} ate={58.0} nome="2x GRAVIDADE"><PalavraImpacto palavra="2× gravidade" /></Em>
      <Em de={64.92} ate={66.4} nome="INIMAGINÁVEL"><PalavraImpacto palavra="inimaginável" /></Em>
      <Em de={69.1} ate={71.65} nome="1.400 anos-luz"><Contador ate={1400} legenda="anos-luz" duracaoContagem={1.2} /></Em>
      <Em de={75.46} ate={76.9} nome="IDADE MÉDIA"><TituloCapitulo titulo="Idade Média" /></Em>
      <Em de={79.9} ate={82.35} nome="20 milhões"><Contador ate={20} legenda="milhões de anos" duracaoContagem={0.9} /></Em>
      <Em de={89.02} ate={90.6} nome="ELE EXISTE?"><PalavraImpacto palavra="ele existe?" /></Em>
      <Em de={97.86} ate={100.2} nome="TÃO ESPECIAL?"><PalavraImpacto palavra="tão especial?" cor={cores.branco} escala={0.7} /></Em>
      <Em de={100.34} ate={DURACAO_S} nome="pergunta final"><MaquinaEscrever texto={texto} cps={CPS} tamanho={52} /></Em>

      {/* ---- áudio ---- */}
      <Narracao src={`${P}/narracao.mp3`} />
      <Trilha
        src={`${P}/trilha.mp3`}
        legendas={legendas}
        loop={false}
        volumeAlto={0.3}
        volumeSobVoz={0.11}
        silencios={[
          { inicio: 35.4, fim: 40.3 },
          { inicio: 82.5, fim: 84.95 },
        ]}
      />
      {/* transições: versões suaves */}
      <Sfx nome="impacto-suave" em={0.1} volume={0.4} />
      <Sfx nome="whoosh-suave" em={8.58} volume={0.3} />
      <Sfx nome="whoosh-suave" em={15.22} volume={0.2} />
      <Sfx nome="whoosh-suave" em={22.56} volume={0.2} />
      <Sfx nome="flash-suave" em={31.5} volume={0.3} />
      <Sfx nome="whoosh-suave" em={35.34} volume={0.25} />
      <Sfx nome="braam" em={40.38} volume={0.4} />
      <Sfx nome="whoosh-suave" em={49.32} volume={0.3} />
      <Sfx nome="whoosh-suave" em={58.14} volume={0.2} />
      <Sfx nome="whoosh-suave" em={66.5} volume={0.2} />
      <Sfx nome="flash-suave" em={71.78} volume={0.3} />
      <Sfx nome="whoosh-suave" em={76.76} volume={0.2} />
      <Sfx nome="glitch-suave" em={86.24} volume={0.3} />
      <Sfx nome="glitch-suave" em={89.6} volume={0.3} />
      <Sfx nome="subdrop" em={89.7} volume={0.4} />

      {/* textos e contadores: cada um com o seu som */}
      <Sfx nome="revelar" em={6.26} volume={0.5} />
      <Sfx nome="revelar" em={9.48} volume={0.3} />
      <Sfx nome="revelar" em={23.58} volume={0.5} />
      <Sfx nome="contagem-13" em={27.5} volume={0.45} />
      <Sfx nome="revelar" em={47.64} volume={0.5} />
      <Sfx nome="contagem-09" em={51.68} volume={0.45} />
      <Sfx nome="impacto-suave" em={55.82} volume={0.45} />
      <Sfx nome="revelar" em={55.82} volume={0.35} />
      <Sfx nome="revelar" em={64.92} volume={0.5} />
      <Sfx nome="contagem-12" em={69.1} volume={0.45} />
      <Sfx nome="revelar" em={75.46} volume={0.45} />
      <Sfx nome="contagem-09" em={79.9} volume={0.45} />
      <Sfx nome="revelar" em={89.02} volume={0.45} />
      <Sfx nome="revelar" em={97.86} volume={0.35} />
      {Array.from({ length: texto.length }, (_, i) =>
        texto[i] === " " ? null : <Sfx key={i} nome="tecla" em={100.34 + i / CPS} volume={0.15} />,
      )}
    </AbsoluteFill>
  );
};
