import React from "react";
import { AbsoluteFill, interpolate, Sequence, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import type { Caption } from "@remotion/captions";
import legendasJson from "../../../public/projetos/video-5-voltar-no-tempo/legendas.json";
import {
  cores,
  FilmLook,
  Montagem,
  type Cena,
  PalavraImpacto,
  Rotulo,
  LetteringEmpilhado,
  type LinhaLettering,
  Sfx,
  Narracao,
  Trilha,
} from "../../kit";
import { CartaoPessoa } from "../video-4-fossil-em-marte/CartaoPessoa";
import { ConviteHawking, DigitarCentro, FlechaTempo, GaleriaFluxo, PaginaEscrita, type LinhaManuscrita } from "./Graficos";

/** Vídeo 5 — "A Única Porta Para o Passado" (16:9). Narração em velocidade 1.0. */
const P = "projetos/video-5-voltar-no-tempo";
const c = (n: number) => `${P}/cenas-hd/${String(n).padStart(2, "0")}.mp4`;
const img = (n: string) => `${P}/img/${n}.jpg`;
const preto = { src: `${P}/preto.png`, tipo: "imagem" as const, movimento: "parado" as const };
const legendas = legendasJson as Caption[];

export const DURACAO_S = 107;
/** meia transição de dissolve (20 frames): a cena começa 10 frames antes do corte */
const MEIO = 10 / 30;

const Em: React.FC<{ de: number; ate: number; children: React.ReactNode; nome?: string }> = ({ de, ate, children, nome }) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence from={Math.round(de * fps)} durationInFrames={Math.round((ate - de) * fps)} name={nome}>
      {children}
    </Sequence>
  );
};
const Apagar: React.FC<{ rampa: number }> = ({ rampa }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = interpolate(frame / fps, [0, rampa], [0, 1], { extrapolateRight: "clamp", easing: Easing.bezier(0.45, 0, 0.55, 1) });
  return <AbsoluteFill style={{ backgroundColor: "#000", opacity: o }} />;
};
const AbrirDoPreto: React.FC<{ dur?: number }> = ({ dur = 0.9 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return <AbsoluteFill style={{ backgroundColor: "#000", opacity: interpolate(frame / fps, [0, dur], [1, 0], { extrapolateRight: "clamp" }) }} />;
};

const claro = (b: number, s = 0.9, ct = 1.05) => `brightness(${b}) saturate(${s}) contrast(${ct})`;
const D = (txt: string, tamanho?: number, cor?: string) => ({ txt, destaque: true, tamanho, cor });
const p = (txt: string, tamanho?: number) => ({ txt, tamanho });

// ---- Einstein: carta à família Besso (21/03/1955), escrita em sincronia com a narração ----
const CARTA: LinhaManuscrita[] = [
  { txt: "Princeton, 21. III. 1955", de: 21.0, ate: 21.7, alinhar: "right", tamanho: 21 },
  { txt: "Liebe Familie Besso,", de: 21.75, ate: 22.5 },
  { txt: "für uns gläubige Physiker", de: 22.55, ate: 23.25 },
  { txt: "hat die Scheidung zwischen", de: 23.3, ate: 23.9 },
  { txt: "Vergangenheit, Gegenwart", de: 23.92, ate: 25.1 },
  { txt: "und Zukunft nur die Bedeutung", de: 25.15, ate: 26.1 },
  { txt: "einer, wenn auch hartnäckigen,", de: 26.1, ate: 26.8 },
  { txt: "Illusion.", de: 26.84, ate: 27.3, tamanho: 34, sublinhar: [27.4, 28.0] },
  { txt: "A. Einstein", de: 27.75, ate: 28.4, alinhar: "right", tamanho: 27 },
];

const cenas: Cena[] = [
  { ate: 2.8, shot: { src: c(1), movimento: "aproximar", intensidade: 0.05 }, transicao: "dissolve" },
  { ate: 5.32, shot: { src: c(2), movimento: "aproximar", intensidade: 0.06 }, transicao: "dissolve" },
  // "até agora." — tela preta, só o lettering
  { ate: 6.62, shot: preto, transicao: "dissolve" },
  // copo: câmera lenta 0.5×, o impacto cai em "quebra"
  { ate: 10.48, shot: { src: c(3), movimento: "aproximar", intensidade: 0.04, velocidade: 0.5, inicioFonte: 0.2, filtro: claro(0.9, 1, 1.08) }, transicao: "dissolve" },
  { ate: 12.8, shot: { src: c(4), movimento: "aproximar", intensidade: 0.05, filtro: claro(1.3) }, transicao: "dissolve" },
  { ate: 14.94, shot: { src: c(5), movimento: "aproximar", intensidade: 0.06 }, transicao: "dissolve" },
  // "flecha do tempo" — tela preta com lettering + flecha
  { ate: 17.76, shot: preto, transicao: "dissolve" },
  { ate: 20.38, shot: { src: c(6), movimento: "aproximar", intensidade: 0.05, filtro: claro(0.95) }, transicao: "dissolve" },
  // Einstein: cartão à esquerda + página manuscrita à direita
  {
    ate: 28.84,
    shot: preto,
    extra: (
      <>
        <CartaoPessoa src={img("07")} nome="Albert Einstein" sub="março de 1955" x={27} altura={60} proporcao={490 / 626} />
        <PaginaEscrita t0={20.38 - MEIO} linhas={CARTA} x={69} />
      </>
    ),
    transicao: "dissolve",
  },
  { ate: 33.06, shot: { src: c(8), movimento: "aproximar", intensidade: 0.05, filtro: claro(0.95) }, transicao: "dissolve" },
  // "então, dá pra burlar as regras?" — tela preta
  { ate: 35.74, shot: preto, transicao: "dissolve" },
  // cena 9 em reverso (o arquivo HD já está invertido)
  { ate: 39.4, shot: { src: c(9), movimento: "aproximar", intensidade: 0.05 }, transicao: "dissolve" },
  { ate: 43.12, shot: { src: c(10), movimento: "aproximar", intensidade: 0.05, inicioFonte: 0.95, velocidade: 0.7 }, transicao: "dissolve" },
  // Krikalev: 3 fotos em fluxo contínuo, sem lettering
  {
    ate: 51.0,
    shot: preto,
    extra: (
      <GaleriaFluxo
        fotos={[
          { src: img("11-1"), proporcao: 0.8, foco: "50% 25%" },
          { src: img("11-2"), proporcao: 1.0, foco: "40% 40%" },
          { src: img("11-3"), proporcao: 0.68, foco: "50% 30%" },
        ]}
      />
    ),
    transicao: "dissolve",
  },
  { ate: 58.0, shot: { src: c(12), movimento: "aproximar", intensidade: 0.05 }, transicao: "dissolve" },
  { ate: 60.62, shot: { src: c(13), movimento: "aproximar", intensidade: 0.05 }, transicao: "dissolve" },
  { ate: 63.62, shot: { src: c(14), movimento: "aproximar", intensidade: 0.05, filtro: claro(0.9) }, transicao: "dissolve" },
  { ate: 68.34, shot: { src: c(15), movimento: "aproximar", intensidade: 0.06, filtro: claro(0.85, 0.85) }, transicao: "dissolve" },
  { ate: 75.52, shot: { src: c(16), movimento: "aproximar", intensidade: 0.05, inicioFonte: 9.0 }, transicao: "dissolve" },
  // Kip Thorne
  {
    ate: 78.6,
    shot: preto,
    extra: <CartaoPessoa src={img("17-1")} nome="Kip Thorne" sub="físico · Caltech" x={50} altura={62} proporcao={0.78} />,
    transicao: "dissolve",
  },
  { ate: 80.9, shot: { src: img("17-2"), tipo: "imagem", movimento: "deriva-dir", intensidade: 0.05 }, transicao: "dissolve" },
  { ate: 83.08, shot: { src: img("17-3"), tipo: "imagem", movimento: "aproximar", intensidade: 0.06, foco: "50% 35%" }, transicao: "dissolve" },
  { ate: 88.34, shot: { src: c(18), movimento: "aproximar", intensidade: 0.05, inicioFonte: 2.6, filtro: claro(1.15) }, transicao: "dissolve" },
  // "causa e efeito virariam um nó" — tela preta
  { ate: 92.44, shot: preto, transicao: "dissolve" },
  // Hawking: cartão à esquerda + convite à direita
  {
    ate: 99.54,
    shot: preto,
    extra: (
      <>
        <CartaoPessoa src={img("19")} nome="Stephen Hawking" sub="Cambridge · 2009" x={27} altura={60} proporcao={1606 / 2495} />
        <ConviteHawking t0={92.44 - MEIO} carimboEm={98.0} x={69} />
      </>
    ),
    transicao: "dissolve",
  },
  // "Ninguém apareceu." — tela preta, máquina de escrever
  { ate: 101.06, shot: preto, transicao: "dissolve" },
  { ate: DURACAO_S, shot: { src: c(20), movimento: "aproximar", intensidade: 0.05 } },
];

// ---- lettering das telas pretas ----
const AGORA: LinhaLettering[] = [
  { em: 5.36, trechos: [p("até", 60)] },
  { em: 5.66, trechos: [D("agora.", 170)] },
];
const FLECHA: LinhaLettering[] = [
  { em: 15.0, trechos: [p("os físicos chamam isso de")] },
  { em: 16.36, trechos: [D("flecha", 160)] },
  { em: 16.92, trechos: [p("do tempo", 60)] },
];
const BURLAR: LinhaLettering[] = [
  { em: 33.1, trechos: [p("então,")] },
  { em: 33.88, trechos: [p("dá pra", 60)] },
  { em: 34.28, trechos: [D("burlar", 170, cores.branco)] },
  { em: 34.82, trechos: [p("as regras?", 60)] },
];
const NO: LinhaLettering[] = [
  { em: 88.38, trechos: [p("e, se funcionasse,")] },
  { em: 89.96, trechos: [D("causa", 110), p("e", 60), D("efeito", 110, cores.branco)] },
  { em: 90.82, trechos: [p("virariam um")] },
  { em: 91.78, trechos: [D("nó", 190)] },
];

export const VoltarNoTempo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <FilmLook grade={1.3} vinheta={0.7} grao={0.06}>
        <Montagem cenas={cenas} />
        <Em de={105.4} ate={DURACAO_S} nome="fecha no preto"><Apagar rampa={1.5} /></Em>
      </FilmLook>
      <Em de={0} ate={0.8} nome="abre do preto"><AbrirDoPreto dur={0.7} /></Em>

      {/* ---- lettering em 3 camadas (acima / PALAVRA / abaixo) ---- */}
      <Em de={1.0} ate={2.75} nome="◆1 IMPOSSÍVEL"><PalavraImpacto acima="voltar no tempo é" palavra="impossível" /></Em>
      <Em de={12.95} ate={14.85} nome="◆2 DIREÇÃO SÓ"><PalavraImpacto acima="tudo corre em uma" palavra="direção só" cor={cores.branco} /></Em>
      <Em de={28.95} ate={31.4} nome="◆3 ILUSÃO"><PalavraImpacto acima="mas" palavra="ilusão" abaixo="ou não," /></Em>
      <Em de={53.7} ate={55.3} nome="rótulo Interestelar"><Rotulo titulo="Interestelar" linha2="2014 · consultoria científica de Kip Thorne" x={6} y={74} /></Em>
      <Em de={55.4} ate={57.95} nome="◆5 SETE ANOS"><PalavraImpacto acima="uma hora lá vale" palavra="sete anos" abaixo="aqui na Terra." cor={cores.branco} /></Em>
      <Em de={61.3} ate={63.55} nome="◆6 PASSADO"><PalavraImpacto acima="voltar para o" palavra="passado" abaixo="é outra história." cor={cores.branco} /></Em>
      <Em de={69.55} ate={71.25} nome="◆7 BURACOS DE MINHOCA"><PalavraImpacto acima="a última esperança são os" palavra="buracos de minhoca" /></Em>
      <Em de={74.2} ate={75.55} nome="◆8 TEMPOS"><PalavraImpacto acima="mas dois" palavra="tempos" cor="#FFB15C" /></Em>

      {/* ---- telas pretas: lettering em motion ---- */}
      <Em de={5.32} ate={6.72} nome="ATÉ AGORA"><LetteringEmpilhado inicio={5.32} linhas={AGORA} posicao="centro" /></Em>
      <Em de={14.94} ate={17.86} nome="FLECHA DO TEMPO">
        <LetteringEmpilhado inicio={14.94} linhas={FLECHA} posicao="centro" />
        <FlechaTempo t0={14.94} de={16.4} y={77} />
      </Em>
      <Em de={33.06} ate={35.84} nome="BURLAR AS REGRAS"><LetteringEmpilhado inicio={33.06} linhas={BURLAR} posicao="centro" /></Em>
      <Em de={88.34} ate={92.54} nome="CAUSA E EFEITO NÓ"><LetteringEmpilhado inicio={88.34} linhas={NO} posicao="centro" /></Em>
      <Em de={99.54} ate={101.16} nome="NINGUÉM APARECEU"><DigitarCentro texto="Ninguém apareceu." cps={17} /></Em>

      {/* ---- áudio ---- */}
      <Narracao src={`${P}/narracao.mp3`} />
      <Trilha
        src={`${P}/trilha.mp3`}
        legendas={legendas}
        loop={false}
        volumeAlto={0.3}
        volumeSobVoz={0.11}
        silencios={[{ inicio: 5.25, fim: 6.62 }, { inicio: 99.3, fim: 101.06 }]}
      />
      {/* relógio no começo e no fim */}
      {[0.35, 1.35, 2.35, 102.4, 103.4, 104.4].map((t) => <Sfx key={`t${t}`} nome="tique" em={t} volume={0.3} />)}
      <Sfx nome="impacto-suave" em={0.1} volume={0.3} />
      <Sfx nome="subdrop" em={5.32} volume={0.38} />
      <Sfx nome="impacto-suave" em={7.72} volume={0.22} />
      <Sfx nome="whoosh-suave" em={14.94} volume={0.15} />
      <Sfx nome="whoosh-suave" em={16.45} volume={0.18} />
      <Sfx nome="whoosh-suave" em={20.38} volume={0.2} />
      <Sfx nome="impacto-suave" em={33.06} volume={0.25} />
      <Sfx nome="whoosh-suave" em={35.74} volume={0.18} />
      <Sfx nome="whoosh-suave" em={43.12} volume={0.18} />
      <Sfx nome="whoosh-suave" em={45.75} volume={0.1} />
      <Sfx nome="whoosh-suave" em={48.37} volume={0.1} />
      <Sfx nome="whoosh-suave" em={51.0} volume={0.15} />
      <Sfx nome="whoosh-suave" em={63.62} volume={0.2} />
      <Sfx nome="whoosh-suave" em={75.52} volume={0.18} />
      <Sfx nome="subdrop" em={88.34} volume={0.35} />
      <Sfx nome="impacto-suave" em={91.78} volume={0.28} />
      <Sfx nome="whoosh-suave" em={92.44} volume={0.18} />
      <Sfx nome="impacto-suave" em={98.0} volume={0.25} />
      <Sfx nome="impacto-suave" em={101.06} volume={0.22} />
      {/* entradas de lettering */}
      {[1.34, 5.66, 13.68, 16.36, 29.1, 34.28, 53.7, 55.88, 61.42, 69.72, 74.46, 89.96].map((t) => (
        <Sfx key={`r${t}`} nome="revelar" em={t} volume={0.22} />
      ))}
      {/* teclas da máquina de escrever */}
      {Array.from("Ninguém apareceu.").map((ch, i) => (ch === " " ? null : <Sfx key={`k${i}`} nome="tecla" em={99.54 + i / 17} volume={0.16} />))}
    </AbsoluteFill>
  );
};
