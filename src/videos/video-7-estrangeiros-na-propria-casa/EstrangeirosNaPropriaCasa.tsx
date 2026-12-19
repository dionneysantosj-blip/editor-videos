import React from "react";
import { AbsoluteFill, interpolate, Sequence, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import type { Caption } from "@remotion/captions";
import legendasJson from "../../../public/projetos/video-7-estrangeiros-na-propria-casa/legendas.json";
import { cores, FilmLook, Montagem, type Cena, PalavraImpacto, LetteringEmpilhado, type LinhaLettering, Sfx, Narracao, Trilha } from "../../kit";
import { ApagarEntre, BennuCodigo, CelulasFalhando, DnaRompendo, Lettering3D, MundoOutro } from "./Graficos";

/** Vídeo 7 — "Estrangeiros na Própria Casa" (16:9). Narração em velocidade 1.0. */
const P = "projetos/video-7-estrangeiros-na-propria-casa";
const c = (n: number) => `${P}/cenas-hd/${String(n).padStart(2, "0")}.mp4`;
const preto = { src: `${P}/preto.png`, tipo: "imagem" as const, movimento: "parado" as const };
const legendas = legendasJson as Caption[];

export const DURACAO_S = 116;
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

const D = (txt: string, tamanho?: number, cor?: string) => ({ txt, destaque: true, tamanho, cor });
const p = (txt: string, tamanho?: number) => ({ txt, tamanho });
const v = (n: number, mov: "aproximar" | "afastar" | "deriva-esq" | "deriva-dir" | "subir" | "descer" = "aproximar", intensidade = 0.05) => ({
  src: c(n),
  movimento: mov,
  intensidade,
});

const cenas: Cena[] = [
  { ate: 5.44, shot: v(1, "aproximar", 0.05), transicao: "dissolve" },
  // a cena 02 tem trechos pretos no meio: usa só a borda da Terra (0–1,2 s) e a Terra pela janela (4,95–6,8 s), a 60%
  // (trechos já desacelerados no ffmpeg: 02a.mp4 e 02b.mp4)
  { ate: 7.1, shot: { ...v(2), src: `${P}/cenas-hd/02a.mp4` } },
  { ate: 9.88, shot: { ...v(2, "aproximar", 0.04), src: `${P}/cenas-hd/02b.mp4` }, transicao: "dissolve" },
  // "foguetes, estações no espaço, telescópios procurando, toda noite, outro planeta"
  { ate: 10.84, shot: v(3, "aproximar", 0.06) },
  { ate: 12.52, shot: v(4, "deriva-dir", 0.04), transicao: "dissolve" },
  { ate: 13.8, shot: v(5, "aproximar", 0.06) },
  { ate: 14.94, shot: v(6, "aproximar", 0.06) },
  { ate: 16.38, shot: v(7, "aproximar", 0.05), transicao: "dissolve" },
  // "por que procurar tanto uma casa nova… se esta fosse mesmo a nossa? / pensa bem." — tela preta
  { ate: 21.94, shot: preto, transicao: "dissolve" },
  { ate: 23.56, shot: v(8), transicao: "dissolve" },
  { ate: 25.16, shot: v(9), transicao: "dissolve" },
  { ate: 26.36, shot: v(10, "deriva-esq", 0.04), transicao: "dissolve" },
  { ate: 28.06, shot: v(11), transicao: "dissolve" },
  { ate: 30.1, shot: v(12), transicao: "dissolve" },
  { ate: 32.36, shot: v(13), transicao: "dissolve" },
  { ate: 34.44, shot: v(14), transicao: "dissolve" },
  // "quebra o nosso DNA" — DNA 3D se rompendo
  { ate: 36.26, shot: preto, extra: <DnaRompendo t0={34.44 - MEIO} impacto={34.62} parte="fundo" />, transicao: "dissolve" },
  { ate: 37.84, shot: v(15), transicao: "dissolve" },
  // "e as células começam a falhar" — células 3D falhando
  { ate: 40.5, shot: preto, extra: <CelulasFalhando t0={37.84 - MEIO} sobe={[37.7, 38.9]} falham={[38.6, 40.0]} parte="fundo" />, transicao: "dissolve" },
  // "fogo, abrigo, remédio… cidades inteiras" — cortes secos
  { ate: 42.44, shot: v(16, "aproximar", 0.06) },
  { ate: 43.12, shot: v(17, "aproximar", 0.06) },
  { ate: 44.12, shot: v(18, "aproximar", 0.06) },
  { ate: 45.56, shot: v(19, "deriva-dir", 0.04), transicao: "dissolve" },
  // cena 20 some até "que"; depois só o lettering 3D no preto
  { ate: 47.5, shot: v(20, "aproximar", 0.04), extra: <ApagarEntre t0={45.56 - MEIO} de={45.6} ate={47.32} /> },
  { ate: 49.48, shot: preto, transicao: "dissolve" },
  { ate: 53.08, shot: v(21), transicao: "dissolve" },
  // "mais estranho." — tela preta
  { ate: 54.48, shot: preto, transicao: "dissolve" },
  { ate: 57.16, shot: v(22), transicao: "dissolve" },
  { ate: 60.14, shot: v(23), transicao: "dissolve" },
  // "de uma árvore, de um peixe, de uma bactéria" — cortes secos
  { ate: 61.4, shot: v(24, "aproximar", 0.06) },
  { ate: 62.26, shot: v(25, "aproximar", 0.06) },
  { ate: 63.58, shot: v(26, "aproximar", 0.06), transicao: "dissolve" },
  // "a família é uma só." — tela preta
  { ate: 65.56, shot: preto, transicao: "dissolve" },
  { ate: 67.9, shot: v(27), transicao: "dissolve" },
  { ate: 71.84, shot: v(28, "aproximar", 0.04), transicao: "dissolve" },
  // "rápido. rápido demais." — tela preta
  { ate: 74.3, shot: preto, transicao: "dissolve" },
  // cena 29 some até "científica"; depois "chamada PANSPERMIA" em 3D no preto
  { ate: 76.0, shot: v(29, "aproximar", 0.05), extra: <ApagarEntre t0={74.3 - MEIO} de={74.45} ate={75.84} /> },
  { ate: 78.32, shot: preto, transicao: "dissolve" },
  { ate: 82.96, shot: v(30, "aproximar", 0.05), transicao: "dissolve" },
  { ate: 84.92, shot: v(31), transicao: "dissolve" },
  // "de um mundo pro outro?" — tela preta
  { ate: 85.98, shot: preto, transicao: "dissolve" },
  { ate: 90.9, shot: v(32), transicao: "dissolve" },
  { ate: 93.5, shot: v(33), transicao: "dissolve" },
  { ate: 95.44, shot: v(34), transicao: "dissolve" },
  // Bennu: motion graphics 3D
  { ate: 102.16, shot: preto, extra: <BennuCodigo t0={95.44 - MEIO} poeira={97.4} letras={99.6} texto={100.16} parte="fundo" />, transicao: "dissolve" },
  { ate: 105.5, shot: v(35), transicao: "dissolve" },
  { ate: 107.62, shot: v(36), transicao: "dissolve" },
  { ate: 110.4, shot: v(37, "aproximar", 0.04), transicao: "dissolve" },
  // "mas só o primeiro lugar onde ela conseguiu ficar?" — tela preta
  { ate: DURACAO_S, shot: preto },
];

// ---- lettering das telas pretas e dos planos ----
const EMBORA: LinhaLettering[] = [
  { em: 7.88, trechos: [p("tentando")] },
  { em: 8.36, trechos: [D("ir embora", 150)] },
  { em: 8.86, trechos: [p("daqui.", 60)] },
];
const CASA: LinhaLettering[] = [
  { em: 16.38, trechos: [p("por que procurar tanto")] },
  { em: 17.4, trechos: [p("uma", 60), D("casa nova?", 160)] },
];
const NOSSA: LinhaLettering[] = [
  { em: 18.84, trechos: [p("se esta fosse mesmo a", 60)] },
  { em: 19.86, trechos: [D("nossa?", 190, cores.branco)] },
];
const OCEANO: LinhaLettering[] = [
  { em: 26.36, trechos: [p("e não pode")] },
  { em: 27.16, trechos: [D("beber", 120, cores.branco)] },
  { em: 27.38, trechos: [p("o", 60), D("oceano.", 150)] },
];
const SEMAR: LinhaLettering[] = [
  { em: 29.04, trechos: [p("poucos minutos")] },
  { em: 29.56, trechos: [D("sem ar", 160)] },
];
const GRAUS: LinhaLettering[] = [
  { em: 36.26, trechos: [D("+5 °C", 170)] },
  { em: 37.14, trechos: [p("a mais no corpo")] },
];
const ESTRANHO: LinhaLettering[] = [
  { em: 53.08, trechos: [p("mais", 60)] },
  { em: 53.32, trechos: [D("estranho.", 190, cores.branco)] },
];
const FAMILIA: LinhaLettering[] = [
  { em: 63.58, trechos: [p("a", 60), D("família", 120, cores.branco)] },
  { em: 64.5, trechos: [p("é", 60), D("uma só.", 170)] },
];
const RAPIDO: LinhaLettering[] = [
  { em: 71.84, trechos: [D("rápido,", 110, cores.branco)] },
  { em: 72.66, trechos: [p("rápido", 64)] },
  { em: 73.16, trechos: [D("demais.", 190)] },
];
const DENTRO: LinhaLettering[] = [
  { em: 83.54, trechos: [D("dentro", 140)] },
  { em: 83.9, trechos: [p("de rochas,")] },
];
const MARTE: LinhaLettering[] = [
  { em: 88.2, trechos: [p("pedaços de")] },
  { em: 88.96, trechos: [D("Marte", 170)] },
  { em: 89.54, trechos: [p("já caíram aqui.")] },
];
const TRES: LinhaLettering[] = [
  { em: 92.28, trechos: [D("3 anos", 160)] },
  { em: 92.9, trechos: [p("do lado de fora")] },
  { em: 93.94, trechos: [p("da estação espacial.", 40)] },
];
const FICAR: LinhaLettering[] = [
  { em: 110.4, trechos: [p("mas só o")] },
  { em: 110.88, trechos: [D("primeiro lugar", 120, cores.branco)] },
  { em: 111.62, trechos: [p("onde ela conseguiu")] },
  { em: 112.54, trechos: [D("ficar?", 200)] },
];

export const EstrangeirosNaPropriaCasa: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <FilmLook grade={1.3} vinheta={0.72} grao={0.06}>
        <Montagem cenas={cenas} />
        <Em de={114.4} ate={DURACAO_S} nome="fecha no preto"><Apagar rampa={1.4} /></Em>
      </FilmLook>
      <Em de={0} ate={0.8} nome="abre do preto"><AbrirDoPreto dur={0.7} /></Em>

      {/* ---- manchetes em 3 camadas ---- */}
      <Em de={2.9} ate={5.4} nome="◆ NÃO FOI FEITO"><PalavraImpacto acima="o ser humano" palavra="não foi feito" abaixo="pra viver na Terra." /></Em>
      <Em de={105.5} ate={107.55} nome="◆ A VIDA INTEIRA"><PalavraImpacto acima="talvez" palavra="a vida inteira" abaixo="seja." /></Em>

      {/* ---- letreiros dos grafismos 3D (fora da grade de cor) ---- */}
      <Em de={34.3} ate={36.36} nome="txt DNA"><DnaRompendo t0={34.3} impacto={34.62} parte="texto" /></Em>
      <Em de={37.7} ate={40.6} nome="txt células"><CelulasFalhando t0={37.7} sobe={[37.7, 38.9]} falham={[38.6, 40.0]} parte="texto" /></Em>
      <Em de={95.3} ate={102.3} nome="txt Bennu"><BennuCodigo t0={95.3} poeira={97.4} letras={99.6} texto={100.16} parte="texto" /></Em>

      {/* ---- lettering 3D no preto ---- */}
      <Em de={47.32} ate={49.6} nome="3D nunca foi feito pra nós">
        <Lettering3D
          t0={47.32}
          tamanhos={[78, 150]}
          palavras={[
            { txt: "nunca", em: 47.66, linha: 0 },
            { txt: "foi", em: 47.92, linha: 0 },
            { txt: "feito", em: 48.16, linha: 0 },
            { txt: "pra", em: 48.48, linha: 1, destaque: true },
            { txt: "nós.", em: 48.68, linha: 1, destaque: true },
          ]}
        />
      </Em>
      <Em de={75.84} ate={78.42} nome="3D PANSPERMIA">
        <Lettering3D
          t0={75.84}
          tamanhos={[64, 150]}
          palavras={[
            { txt: "chamada", em: 76.62, linha: 0 },
            { txt: "panspermia.", em: 77.04, linha: 1, destaque: true },
          ]}
        />
      </Em>

      {/* ---- telas pretas e planos: lettering em motion ---- */}
      <Em de={7.8} ate={9.85} nome="IR EMBORA"><LetteringEmpilhado inicio={7.8} linhas={EMBORA} posicao="centro" /></Em>
      <Em de={16.38} ate={18.84} nome="CASA NOVA?"><LetteringEmpilhado inicio={16.38} linhas={CASA} posicao="centro" /></Em>
      <Em de={18.84} ate={20.72} nome="A NOSSA?"><LetteringEmpilhado inicio={18.84} linhas={NOSSA} posicao="centro" /></Em>
      <Em de={26.36} ate={28.04} nome="BEBER O OCEANO"><LetteringEmpilhado inicio={26.36} linhas={OCEANO} posicao="centro" /></Em>
      <Em de={28.95} ate={30.12} nome="SEM AR"><LetteringEmpilhado inicio={28.95} linhas={SEMAR} posicao="centro" /></Em>
      <Em de={36.26} ate={37.84} nome="+5 °C"><LetteringEmpilhado inicio={36.26} linhas={GRAUS} posicao="centro" /></Em>
      <Em de={53.08} ate={54.58} nome="ESTRANHO"><LetteringEmpilhado inicio={53.08} linhas={ESTRANHO} posicao="centro" /></Em>
      <Em de={63.58} ate={65.66} nome="UMA SÓ"><LetteringEmpilhado inicio={63.58} linhas={FAMILIA} posicao="centro" /></Em>
      <Em de={71.84} ate={74.4} nome="RÁPIDO DEMAIS"><LetteringEmpilhado inicio={71.84} linhas={RAPIDO} posicao="centro" /></Em>
      <Em de={83.45} ate={84.9} nome="DENTRO DE ROCHAS"><LetteringEmpilhado inicio={83.45} linhas={DENTRO} posicao="centro" /></Em>
      <Em de={84.92} ate={86.08} nome="UM MUNDO → OUTRO"><MundoOutro t0={84.92} de={85.08} ate={85.62} /></Em>
      <Em de={88.1} ate={90.85} nome="MARTE"><LetteringEmpilhado inicio={88.1} linhas={MARTE} posicao="centro" /></Em>
      <Em de={92.2} ate={95.3} nome="3 ANOS"><LetteringEmpilhado inicio={92.2} linhas={TRES} posicao="centro" /></Em>
      <Em de={110.4} ate={115.2} nome="FICAR?"><LetteringEmpilhado inicio={110.4} linhas={FICAR} posicao="centro" /></Em>

      {/* ---- áudio ---- */}
      <Narracao src={`${P}/narracao.mp3`} />
      <Trilha
        src={`${P}/trilha.mp3`}
        legendas={legendas}
        loop={false}
        volumeAlto={0.3}
        volumeSobVoz={0.11}
        silencios={[
          { inicio: 20.55, fim: 21.94 },
          { inicio: 110.2, fim: 112.6 },
        ]}
      />
      <Sfx nome="impacto-suave" em={0.1} volume={0.3} />
      <Sfx nome="whoosh-suave" em={16.38} volume={0.15} />
      <Sfx nome="subdrop" em={20.78} volume={0.3} />
      <Sfx nome="flash-suave" em={34.62} volume={0.22} />
      <Sfx nome="impacto-suave" em={34.7} volume={0.25} />
      <Sfx nome="whoosh-suave" em={37.84} volume={0.14} />
      <Sfx nome="subdrop" em={47.32} volume={0.3} />
      <Sfx nome="impacto-suave" em={53.32} volume={0.22} />
      <Sfx nome="subdrop" em={71.84} volume={0.28} />
      <Sfx nome="braam" em={77.04} volume={0.22} />
      <Sfx nome="whoosh-suave" em={85.1} volume={0.16} />
      <Sfx nome="flash-suave" em={88.96} volume={0.16} />
      <Sfx nome="flash-suave" em={92.28} volume={0.16} />
      <Sfx nome="whoosh-suave" em={95.44} volume={0.16} />
      <Sfx nome="whoosh-suave" em={97.5} volume={0.12} />
      <Sfx nome="impacto-suave" em={100.0} volume={0.22} />
      <Sfx nome="subdrop" em={110.4} volume={0.28} />
      {/* entradas de lettering */}
      {[3.3, 8.36, 17.62, 19.86, 27.4, 29.56, 36.26, 48.48, 64.5, 73.16, 83.54, 88.96, 92.28, 98.6, 106.0, 112.54].map((t) => (
        <Sfx key={`r${t}`} nome="revelar" em={t} volume={0.2} />
      ))}
      {[38.6, 38.95, 39.3, 39.65, 40.0].map((t) => <Sfx key={`c${t}`} nome="tique" em={t} volume={0.16} />)}
    </AbsoluteFill>
  );
};
