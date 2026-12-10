import React from "react";
import { AbsoluteFill, interpolate, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import type { Caption } from "@remotion/captions";
import legendasJson from "../../../public/projetos/video-2-escala-kardashev/legendas.json";
import legendasRevisadasJson from "../../../public/projetos/video-2-escala-kardashev/legendas-revisadas.json";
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
  Legendas,
  Sfx,
  Narracao,
  Trilha,
} from "../../kit";
import { FotoSagan, ReguaKardashev } from "./CenaSagan";

const P = "projetos/video-2-escala-kardashev";
const c = (n: number) => `${P}/cenas-hd/${n}.mp4`;
const legendas = legendasJson as Caption[];
/** texto revisado (ortografia/pontuação do roteiro) com os tempos da fala */
const legendasRevisadas = legendasRevisadasJson as Caption[];

export const DURACAO_S = 141;

const Em: React.FC<{ de: number; ate: number; children: React.ReactNode; nome?: string }> = ({ de, ate, children, nome }) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence from={Math.round(de * fps)} durationInFrames={Math.round((ate - de) * fps)} name={nome}>
      {children}
    </Sequence>
  );
};

/** Escurece a tela (preto com rampa). */
const Escurecer: React.FC<{ max?: number; rampa?: number }> = ({ max = 1, rampa = 0.3 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return <AbsoluteFill style={{ backgroundColor: "#000", opacity: interpolate(frame / fps, [0, rampa], [0, max], { extrapolateRight: "clamp" }) }} />;
};
const AbrirDoPreto: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return <AbsoluteFill style={{ backgroundColor: "#000", opacity: interpolate(frame / fps, [0, 0.9], [1, 0], { extrapolateRight: "clamp" }) }} />;
};

const claro = (b: number, s = 0.85, ct = 1.05) => `brightness(${b}) saturate(${s}) contrast(${ct})`;

const cenas: Cena[] = [
  { ate: 3.82, shot: { src: c(1), movimento: "aproximar", intensidade: 0.06 } },
  { ate: 11.4, shot: { src: c(2), movimento: "aproximar", intensidade: 0.05, filtro: claro(0.7, 0.8) } },
  { ate: 16.86, shot: { src: c(3), movimento: "deriva-dir", intensidade: 0.05, velocidade: 0.89, filtro: claro(0.65) }, transicao: "zoomAtraves" },
  { ate: 22.28, shot: { src: c(4), movimento: "afastar", filtro: claro(0.55, 0.65, 1.1) } },
  { ate: 27.84, shot: { src: c(5), movimento: "aproximar", intensidade: 0.04, filtro: claro(0.6, 1, 1.1) }, transicao: "mergulhoPreto" },
  { ate: 32.36, shot: { src: c(6), movimento: "aproximar" } },
  { ate: 36.88, shot: { src: c(7), movimento: "aproximar" }, transicao: "dissolve" },
  {
    ate: 40.88,
    shot: { src: `${P}/cena8.jpg`, tipo: "imagem", movimento: "aproximar", intensidade: 0.05, filtro: "blur(22px) brightness(0.32) saturate(0.8)" },
    extra: <FotoSagan src={`${P}/cena8-2x.png`} />,
  },
  { ate: 46.12, shot: { src: c(9), movimento: "aproximar", filtro: claro(0.85) }, transicao: "flash" },
  { ate: 51.98, shot: { src: c(10), movimento: "deriva-dir", intensidade: 0.05 } },
  { ate: 52.74, shot: { src: c(11), movimento: "aproximar", intensidade: 0.1, filtro: claro(0.65) } },
  { ate: 53.38, shot: { src: c(12), movimento: "aproximar", intensidade: 0.1, filtro: claro(0.45, 0.7, 1.15) } },
  { ate: 54.02, shot: { src: c(13), movimento: "aproximar", intensidade: 0.1, filtro: claro(0.65) } },
  { ate: 57.9, shot: { src: c(14), movimento: "aproximar", filtro: claro(0.8) } },
  { ate: 62.4, shot: { src: c(15), movimento: "aproximar" }, transicao: "flash" },
  { ate: 66.6, shot: { src: c(16), movimento: "deriva-esq", intensidade: 0.05 } },
  { ate: 71.28, shot: { src: c(17), movimento: "aproximar", filtro: claro(0.85, 0.65) } },
  { ate: 77.32, shot: { src: c(18), movimento: "aproximar" }, transicao: "dissolve" },
  { ate: 86.92, shot: { src: c(19), movimento: "afastar", intensidade: 0.05, velocidade: 0.98 }, transicao: "flash" },
  { ate: 93.6, shot: { src: c(20), movimento: "aproximar" } },
  { ate: 96.74, shot: { src: c(21), movimento: "parado", filtro: claro(0.75) } },
  { ate: 100.12, shot: { src: c(22), movimento: "afastar", filtro: claro(0.75) }, transicao: "mergulhoPreto" },
  { ate: 102.72, shot: { src: c(23), movimento: "aproximar" } },
  { ate: 107.9, shot: { src: c(24), movimento: "aproximar", intensidade: 0.1 } },
  { ate: 114.58, shot: { src: c(25), movimento: "deriva-dir", intensidade: 0.05 }, transicao: "mergulhoPreto" },
  { ate: 118.14, shot: { src: c(26), movimento: "aproximar" } },
  { ate: 120.36, shot: { src: c(27), movimento: "aproximar" } },
  { ate: 125.46, shot: { src: c(28), movimento: "aproximar", intensidade: 0.04 }, transicao: "dissolveLongo" },
  { ate: 130.34, shot: { src: c(29), movimento: "afastar", intensidade: 0.04 }, transicao: "dissolveLongo" },
  { ate: 134.58, shot: { src: c(30), movimento: "aproximar", intensidade: 0.03 }, transicao: "dissolveLongo" },
  { ate: DURACAO_S, shot: { src: `${P}/preto.png`, tipo: "imagem", movimento: "parado" } },
];

/** trechos com lettering na tela: a legenda inferior some (o lettering maior prevalece) */
const LETTERING = [
  [7.06, 11.2], [18.38, 21.9], [27.26, 29.2], [36.6, 40.88], [42.16, 45.95], [46.12, 49.1],
  [51.98, 55.3], [59.06, 61.5], [62.4, 65.3], [69.54, 71.2], [75.74, 77.25], [83.42, 86.85],
  [86.92, 89.8], [90.8, 92.95], [110.86, 113.3], [113.7, 114.55], [117.2, 118.1], [119.0, 120.3],
  [120.86, 123.3], [123.9, 125.7], [134.7, DURACAO_S],
].map(([inicio, fim]) => ({ inicio, fim }));

const cta = "E você, acha que já passamos pelo filtro?";
const CPS = 14;
const branco = cores.branco;

export const EscalaKardashev: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <FilmLook grade={1.3} vinheta={0.7} grao={0.06}>
        <Montagem cenas={cenas} />
        <Em de={113.45} ate={114.95} nome="Nada: escurece"><Escurecer max={0.85} rampa={0.35} /></Em>
      </FilmLook>
      <Em de={0} ate={1} nome="abre do preto"><AbrirDoPreto /></Em>

      {/* ---- textos de impacto / grafismos ---- */}
      <Em de={7.06} ate={11.2} nome="rótulo Kardashev"><Rotulo titulo="Nikolai Kardashev" linha2="astrônomo soviético · 1964" x={6} y={74} /></Em>
      <Em de={18.38} ate={21.9} nome="0,7"><Contador ate={0.7} casas={1} legenda="nota da humanidade" duracaoContagem={0.9} /></Em>
      <Em de={27.26} ate={29.2} nome="SILÊNCIO"><PalavraImpacto palavra="silêncio" cor={branco} escala={0.8} /></Em>
      <Em de={36.6} ate={40.88} nome="régua Kardashev"><ReguaKardashev desenhaEm={1.6} desenhaAte={2.7} marcadorEm={3.4} /></Em>
      <Em de={37.7} ate={40.85} nome="rótulo Sagan"><Rotulo titulo="Carl Sagan" linha2="astrônomo · 1934–1996" x={7} y={77} /></Em>
      <Em de={42.16} ate={45.95} nome="0,01%"><PalavraImpacto palavra="0,01%" abaixo="da luz do Sol" /></Em>
      <Em de={46.12} ate={49.1} nome="TIPO I"><TituloCapitulo titulo="Tipo I" subtitulo="civilização planetária" /></Em>
      <Em de={51.98} ate={52.72} nome="LUZ"><PalavraImpacto palavra="luz" cor={branco} escala={0.85} /></Em>
      <Em de={52.74} ate={53.36} nome="VENTO"><PalavraImpacto palavra="vento" cor={branco} escala={0.85} /></Em>
      <Em de={53.38} ate={54.0} nome="MARÉS"><PalavraImpacto palavra="marés" cor={branco} escala={0.85} /></Em>
      <Em de={54.02} ate={55.3} nome="VULCÕES"><PalavraImpacto palavra="vulcões" cor={branco} escala={0.85} /></Em>
      <Em de={59.06} ate={61.5} nome="1 ou 2 séculos"><PalavraImpacto palavra="1 ou 2 séculos" escala={0.75} /></Em>
      <Em de={62.4} ate={65.3} nome="TIPO II"><TituloCapitulo titulo="Tipo II" subtitulo="civilização estelar" /></Em>
      <Em de={69.54} ate={71.2} nome="meio milhão"><Contador ate={500000} legenda="anos" duracaoContagem={0.9} /></Em>
      <Em de={75.74} ate={77.25} nome="ESFERA DE DYSON"><PalavraImpacto palavra="esfera de Dyson" /></Em>
      <Em de={83.42} ate={85.25} nome="7 estrelas"><Contador ate={7} legenda="estrelas suspeitas" duracaoContagem={0.6} /></Em>
      <Em de={85.32} ate={86.85} nome="NENHUMA CONFIRMADA"><PalavraImpacto palavra="nenhuma confirmada" cor={branco} escala={0.7} /></Em>
      <Em de={86.92} ate={89.8} nome="TIPO III"><TituloCapitulo titulo="Tipo III" subtitulo="civilização galáctica" /></Em>
      <Em de={90.8} ate={92.95} nome="CENTENAS DE BILHÕES"><PalavraImpacto palavra="centenas de bilhões" abaixo="de estrelas" escala={0.8} /></Em>
      <Em de={110.86} ate={113.3} nome="100 mil galáxias"><Contador ate={100000} legenda="galáxias" duracaoContagem={1.2} /></Em>
      <Em de={113.7} ate={114.55} nome="NADA"><PalavraImpacto palavra="nada." cor={branco} escala={0.8} /></Em>
      <Em de={117.2} ate={118.1} nome="1 primeiros"><PalavraImpacto palavra="os primeiros" acima="1" escala={0.8} /></Em>
      <Em de={119.0} ate={120.3} nome="2 escondidos"><PalavraImpacto palavra="escondidos" acima="2" escala={0.8} /></Em>
      <Em de={120.86} ate={123.3} nome="3 algo apaga"><PalavraImpacto palavra="algo os apaga" acima="3" escala={0.8} /></Em>
      <Em de={123.9} ate={125.7} nome="GRANDE FILTRO"><TituloCapitulo titulo="O Grande Filtro" /></Em>
      <Em de={134.7} ate={DURACAO_S} nome="pergunta final"><MaquinaEscrever texto={cta} cps={CPS} tamanho={52} /></Em>

      {/* ---- legenda cinematográfica (parte inferior) ---- */}
      <Legendas legendas={legendasRevisadas} msPorBloco={1800} tamanho={40} peso={500} deslocamento={416} ocultar={LETTERING} />

      {/* ---- áudio ---- */}
      <Narracao src={`${P}/narracao.mp3`} />
      <Trilha
        src={`${P}/trilha.mp3`}
        legendas={legendas}
        loop={false}
        volumeAlto={0.3}
        volumeSobVoz={0.11}
        silencios={[
          { inicio: 26.4, fim: 29.0 },
          { inicio: 99.8, fim: 102.72 },
          { inicio: 113.3, fim: 114.9 },
        ]}
      />
      {/* transições (versões suaves) */}
      <Sfx nome="impacto-suave" em={0.1} volume={0.35} />
      <Sfx nome="whoosh-suave" em={16.86} volume={0.3} />
      <Sfx nome="whoosh-suave" em={36.88} volume={0.2} />
      <Sfx nome="flash-suave" em={46.12} volume={0.3} />
      <Sfx nome="impacto-suave" em={51.98} volume={0.25} />
      <Sfx nome="impacto-suave" em={52.74} volume={0.25} />
      <Sfx nome="impacto-suave" em={53.38} volume={0.25} />
      <Sfx nome="impacto-suave" em={54.02} volume={0.3} />
      <Sfx nome="flash-suave" em={62.4} volume={0.3} />
      <Sfx nome="whoosh-suave" em={77.32} volume={0.2} />
      <Sfx nome="flash-suave" em={86.92} volume={0.3} />
      <Sfx nome="whoosh-suave" em={100.12} volume={0.25} />
      <Sfx nome="subdrop" em={113.7} volume={0.4} />
      <Sfx nome="braam" em={123.9} volume={0.35} />
      <Sfx nome="whoosh-suave" em={125.46} volume={0.15} />
      <Sfx nome="whoosh-suave" em={130.34} volume={0.15} />
      <Sfx nome="subdrop" em={134.58} volume={0.3} />
      {/* textos e contadores */}
      <Sfx nome="revelar" em={7.06} volume={0.3} />
      <Sfx nome="contagem-09" em={18.38} volume={0.45} />
      <Sfx nome="revelar" em={27.26} volume={0.3} />
      <Sfx nome="revelar" em={37.7} volume={0.3} />
      <Sfx nome="whoosh-suave" em={38.6} volume={0.15} />
      {[38.2, 38.6, 38.95, 39.3].map((t) => <Sfx key={t} nome="tique" em={t} volume={0.15} />)}
      <Sfx nome="revelar" em={40.0} volume={0.45} />
      <Sfx nome="revelar" em={42.16} volume={0.45} />
      <Sfx nome="revelar" em={46.12} volume={0.4} />
      <Sfx nome="revelar" em={59.06} volume={0.35} />
      <Sfx nome="revelar" em={62.4} volume={0.4} />
      <Sfx nome="contagem-09" em={69.54} volume={0.45} />
      <Sfx nome="revelar" em={75.74} volume={0.45} />
      <Sfx nome="contagem-09" em={83.42} volume={0.4} />
      <Sfx nome="revelar" em={85.32} volume={0.3} />
      <Sfx nome="revelar" em={86.92} volume={0.4} />
      <Sfx nome="revelar" em={90.8} volume={0.4} />
      <Sfx nome="contagem-12" em={110.86} volume={0.45} />
      <Sfx nome="revelar" em={113.7} volume={0.35} />
      <Sfx nome="revelar" em={117.2} volume={0.35} />
      <Sfx nome="revelar" em={119.0} volume={0.35} />
      <Sfx nome="revelar" em={120.86} volume={0.35} />
      <Sfx nome="revelar" em={123.9} volume={0.3} />
      {Array.from({ length: cta.length }, (_, i) =>
        cta[i] === " " ? null : <Sfx key={`k${i}`} nome="tecla" em={134.7 + i / CPS} volume={0.15} />,
      )}
    </AbsoluteFill>
  );
};
