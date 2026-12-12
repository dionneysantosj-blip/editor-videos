import React from "react";
import { AbsoluteFill, interpolate, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import type { Caption } from "@remotion/captions";
import legendasJson from "../../../public/projetos/video-3-trappist-1e/legendas-ajustadas.json";
import legendasRevisadasJson from "../../../public/projetos/video-3-trappist-1e/legendas-revisadas.json";
import {
  cores,
  FilmLook,
  Montagem,
  type Cena,
  PalavraImpacto,
  Contador,
  Rotulo,
  TituloCapitulo,
  Legendas,
  Sfx,
  Narracao,
  Trilha,
} from "../../kit";

/**
 * Vídeo 3 — "O Planeta Onde o Sol Nunca Se Põe" (TRAPPIST-1e), 16:9.
 * Narração com dois respiros inseridos em torno de "E tem um detalhe que muda tudo"
 * (+0,7 s a partir de 66,75 s e +0,6 s a partir de 68,8 s do áudio original) —
 * todos os tempos abaixo já estão na linha do tempo ajustada.
 */
const P = "projetos/video-3-trappist-1e";
const c = (n: number) => `${P}/cenas-hd/${String(n).padStart(2, "0")}.mp4`;
const legendas = legendasJson as Caption[];
const legendasRevisadas = legendasRevisadasJson as Caption[];

export const DURACAO_S = 87.5;

const Em: React.FC<{ de: number; ate: number; children: React.ReactNode; nome?: string }> = ({ de, ate, children, nome }) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence from={Math.round(de * fps)} durationInFrames={Math.round((ate - de) * fps)} name={nome}>
      {children}
    </Sequence>
  );
};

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

/** "Quando o nosso Sol morrer": o pôr do sol vai perdendo a luz, avermelha e se apaga. */
const SolMorrendo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const k = interpolate(t, [0.7, 2.4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      <AbsoluteFill style={{ backgroundColor: "#7a1400", mixBlendMode: "multiply", opacity: k * 0.55 }} />
      <AbsoluteFill style={{ backgroundColor: "#000", opacity: k * 0.78 }} />
    </>
  );
};

const claro = (b: number, s = 0.9, ct = 1.05) => `brightness(${b}) saturate(${s}) contrast(${ct})`;

const cenas: Cena[] = [
  { ate: 4.0, shot: { src: c(1), movimento: "aproximar", intensidade: 0.06 }, transicao: "flash" },
  { ate: 6.15, shot: { src: c(2), movimento: "aproximar", intensidade: 0.05 } },
  { ate: 10.45, shot: { src: c(3), movimento: "deriva-dir", intensidade: 0.05 }, transicao: "dissolve" },
  { ate: 20.9, shot: { src: c(4), movimento: "aproximar", intensidade: 0.07, velocidade: 0.88 }, transicao: "dissolve" },
  { ate: 24.08, shot: { src: c(5), movimento: "aproximar" } },
  { ate: 24.88, shot: { src: c(6), movimento: "aproximar", intensidade: 0.08, filtro: claro(0.85) } },
  { ate: 28.72, shot: { src: c(7), movimento: "subir", intensidade: 0.05, filtro: claro(0.9) }, transicao: "dissolve" },
  { ate: 31.08, shot: { src: c(8), movimento: "aproximar" }, transicao: "dissolve" },
  { ate: 33.32, shot: { src: c(9), movimento: "aproximar", inicioFonte: 3.3 } },
  { ate: 37.35, shot: { src: c(10), movimento: "aproximar", intensidade: 0.05 }, transicao: "dissolve" },
  { ate: 40.32, shot: { src: c(11), movimento: "deriva-esq", intensidade: 0.04, filtro: claro(0.85, 0.8) } },
  { ate: 45.02, shot: { src: c(12), movimento: "aproximar", intensidade: 0.05 }, transicao: "dissolve" },
  { ate: 48.02, shot: { src: c(13), movimento: "aproximar", intensidade: 0.05 }, transicao: "dissolveLongo" },
  { ate: 50.0, shot: { src: c(14), movimento: "aproximar", intensidade: 0.04, filtro: claro(0.8) }, transicao: "dissolveLongo" },
  { ate: 51.98, shot: { src: c(15), movimento: "aproximar", intensidade: 0.04, filtro: claro(1.3, 0.9, 1.08) }, transicao: "dissolve" },
  { ate: 55.98, shot: { src: c(16), movimento: "aproximar", intensidade: 0.06 } },
  { ate: 59.05, shot: { src: c(17), movimento: "aproximar", intensidade: 0.06 }, transicao: "zoomAtraves" },
  { ate: 63.74, shot: { src: c(18), movimento: "aproximar", intensidade: 0.04 }, transicao: "dissolve" },
  { ate: 66.75, shot: { src: c(19), movimento: "afastar", intensidade: 0.05, filtro: claro(0.85) }, transicao: "mergulhoPreto" },
  // "E tem um detalhe que muda tudo." — só a tela preta; o lettering prevalece
  { ate: 70.15, shot: { src: `${P}/preto.png`, tipo: "imagem", movimento: "parado" }, transicao: "dissolve" },
  { ate: 71.8, shot: { src: c(20), movimento: "aproximar", intensidade: 0.05 }, extra: <SolMorrendo />, transicao: "dissolveLongo" },
  { ate: 76.3, shot: { src: c(21), movimento: "aproximar", intensidade: 0.06, filtro: "hue-rotate(-16deg) saturate(1.2) brightness(0.92)" }, transicao: "dissolve" },
  { ate: 79.32, shot: { src: c(22), movimento: "aproximar", intensidade: 0.04, filtro: claro(0.8, 0.8) }, transicao: "dissolveLongo" },
  { ate: 82.24, shot: { src: c(23), movimento: "aproximar", intensidade: 0.05 }, transicao: "dissolveLongo" },
  { ate: DURACAO_S, shot: { src: c(24), movimento: "aproximar", intensidade: 0.04, filtro: claro(0.85) } },
];

/** trechos com lettering na tela: a legenda inferior some (o lettering prevalece) */
const LETTERING = [
  [4.06, 6.1], [7.04, 10.4], [12.38, 14.3], [14.44, 17.9], [21.1, 23.95], [25.66, 28.7], [28.78, 31.05],
  [35.7, 40.3], [43.0, 45.0], [48.9, 50.0], [50.64, 51.95], [57.6, 59.05], [60.9, 63.7], [66.75, 70.15],
  [74.76, 76.3],
].map(([inicio, fim]) => ({ inicio, fim }));

const branco = cores.branco;

export const Trappist1e: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <FilmLook grade={1.3} vinheta={0.7} grao={0.06}>
        <Montagem cenas={cenas} />
        <Em de={86.0} ate={DURACAO_S} nome="fecha no preto"><Escurecer max={1} rampa={1.3} /></Em>
      </FilmLook>
      <Em de={0} ate={1} nome="abre do preto"><AbrirDoPreto /></Em>

      {/* ---- lettering ---- */}
      <Em de={4.06} ate={6.1} nome="O SOL NUNCA SE PÕE"><PalavraImpacto palavra="o sol nunca se põe" escala={0.75} /></Em>
      <Em de={7.04} ate={10.4} nome="TRAPPIST-1e"><TituloCapitulo titulo="TRAPPIST-1e" subtitulo="constelação de Aquário" /></Em>
      <Em de={12.38} ate={14.3} nome="NASA 2017"><Rotulo titulo="NASA · 2017" linha2="sistema TRAPPIST-1" x={6} y={74} /></Em>
      <Em de={14.44} ate={17.9} nome="7 planetas"><Contador ate={7} legenda="planetas rochosos" duracaoContagem={0.7} /></Em>
      <Em de={21.1} ate={23.95} nome="0,92 Terra"><Rotulo titulo="TRAPPIST-1e" linha2="raio ≈ 0,92 × Terra" x={6} y={74} /></Em>
      <Em de={25.66} ate={28.7} nome="ZONA HABITÁVEL"><PalavraImpacto palavra="zona habitável" abaixo="água em estado líquido" escala={0.8} /></Em>
      <Em de={28.78} ate={31.05} nome="40 anos-luz"><Contador ate={40} legenda="anos-luz" duracaoContagem={0.8} /></Em>
      <Em de={35.7} ate={40.3} nome="anã vermelha"><Rotulo titulo="Anã vermelha" linha2="≈ 2.560 K · pouco maior que Júpiter" x={6} y={74} /></Em>
      <Em de={43.0} ate={45.0} nome="6 dias"><Contador ate={6} legenda="dias = 1 ano" duracaoContagem={0.6} /></Em>
      <Em de={48.9} ate={50.0} nome="DIA ETERNO"><PalavraImpacto palavra="dia eterno" escala={0.8} /></Em>
      <Em de={50.64} ate={51.95} nome="NOITE SEM FIM"><PalavraImpacto palavra="noite sem fim" cor={branco} escala={0.8} /></Em>
      <Em de={57.6} ate={59.05} nome="ELE TEM AR?"><PalavraImpacto palavra="ele tem ar?" cor={branco} escala={0.8} /></Em>
      <Em de={60.9} ate={63.7} nome="James Webb"><Rotulo titulo="James Webb" linha2="telescópio espacial · 2025" x={6} y={74} /></Em>
      <Em de={67.55} ate={70.15} nome="UM DETALHE QUE MUDA TUDO"><PalavraImpacto palavra="um detalhe" abaixo="que muda tudo" cor={branco} escala={0.85} /></Em>
      <Em de={74.76} ate={76.3} nome="TRILHÕES DE ANOS"><PalavraImpacto palavra="trilhões de anos" escala={0.8} /></Em>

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
        silencios={[{ inicio: 66.4, fim: 70.1 }]}
      />
      {/* transições */}
      <Sfx nome="impacto-suave" em={0.1} volume={0.35} />
      <Sfx nome="flash-suave" em={4.0} volume={0.3} />
      <Sfx nome="impacto-suave" em={24.08} volume={0.22} />
      <Sfx nome="impacto-suave" em={33.32} volume={0.32} />
      <Sfx nome="impacto-suave" em={55.98} volume={0.28} />
      <Sfx nome="whoosh-suave" em={59.05} volume={0.28} />
      <Sfx nome="subdrop" em={66.75} volume={0.4} />
      <Sfx nome="impacto-suave" em={70.2} volume={0.28} />
      <Sfx nome="whoosh-suave" em={76.3} volume={0.15} />
      <Sfx nome="whoosh-suave" em={79.32} volume={0.15} />
      {/* textos e contadores */}
      <Sfx nome="revelar" em={4.06} volume={0.3} />
      <Sfx nome="revelar" em={7.04} volume={0.4} />
      <Sfx nome="revelar" em={12.38} volume={0.3} />
      <Sfx nome="contagem-09" em={14.44} volume={0.45} />
      <Sfx nome="revelar" em={21.1} volume={0.3} />
      <Sfx nome="revelar" em={25.66} volume={0.4} />
      <Sfx nome="contagem-09" em={28.78} volume={0.45} />
      <Sfx nome="revelar" em={35.7} volume={0.3} />
      <Sfx nome="contagem-09" em={43.0} volume={0.45} />
      <Sfx nome="revelar" em={48.9} volume={0.3} />
      <Sfx nome="revelar" em={50.64} volume={0.3} />
      <Sfx nome="revelar" em={57.6} volume={0.35} />
      <Sfx nome="revelar" em={60.9} volume={0.3} />
      <Sfx nome="revelar" em={67.55} volume={0.4} />
      <Sfx nome="revelar" em={74.76} volume={0.4} />
    </AbsoluteFill>
  );
};
