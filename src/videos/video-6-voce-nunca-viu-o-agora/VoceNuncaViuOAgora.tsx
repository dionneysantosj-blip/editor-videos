import React from "react";
import { AbsoluteFill, interpolate, Sequence, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import type { Caption } from "@remotion/captions";
import legendasJson from "../../../public/projetos/video-6-voce-nunca-viu-o-agora/legendas.json";
import {
  cores,
  FilmLook,
  Montagem,
  type Cena,
  PalavraImpacto,
  LetteringEmpilhado,
  type LinhaLettering,
  Sfx,
  Narracao,
  Trilha,
} from "../../kit";
import { CartaoPessoa } from "../video-4-fossil-em-marte/CartaoPessoa";
import { CerebroSinais, CronometroReacao, FraseTese } from "./Graficos";

/** Vídeo 6 — "Você Nunca Viu o Agora" (16:9). Narração em velocidade 1.0. */
const P = "projetos/video-6-voce-nunca-viu-o-agora";
const c = (n: number) => `${P}/cenas-hd/${String(n).padStart(2, "0")}.mp4`;
const preto = { src: `${P}/preto.png`, tipo: "imagem" as const, movimento: "parado" as const };
const legendas = legendasJson as Caption[];

export const DURACAO_S = 107;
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

const cenas: Cena[] = [
  { ate: 3.8, shot: { src: c(1), movimento: "aproximar", intensidade: 0.05 }, transicao: "dissolve" },
  // "a tela, a sua mão, o som em volta" — cortes secos no ritmo das palavras
  { ate: 4.8, shot: { src: c(2), movimento: "aproximar", intensidade: 0.06 } },
  { ate: 5.92, shot: { src: c(3), movimento: "aproximar", intensidade: 0.06 } },
  { ate: 7.3, shot: { src: c(4), movimento: "deriva-dir", intensidade: 0.04 }, transicao: "dissolve" },
  // "quando chegam até você, o mundo já andou" — tela preta com lettering
  { ate: 10.2, shot: preto, transicao: "dissolve" },
  { ate: 11.58, shot: { src: c(5), movimento: "aproximar", intensidade: 0.07, inicioFonte: 3 } },
  { ate: 12.96, shot: { src: c(6), movimento: "aproximar", intensidade: 0.06 } },
  { ate: 14.58, shot: { src: c(7), movimento: "aproximar", intensidade: 0.05 } },
  // "cor, forma e movimento" — cortes secos
  { ate: 15.26, shot: { src: c(8), movimento: "aproximar", intensidade: 0.06 } },
  { ate: 16.0, shot: { src: c(9), movimento: "aproximar", intensidade: 0.06 } },
  { ate: 17.1, shot: { src: c(10), movimento: "deriva-esq", intensidade: 0.05 }, transicao: "dissolve" },
  { ate: 19.8, shot: { src: c(11), movimento: "aproximar", intensidade: 0.05, filtro: claro(1.6, 1, 1.08) }, transicao: "dissolve" },
  // "o seu agora sempre chega atrasado" — tela preta
  { ate: 22.14, shot: preto, transicao: "dissolve" },
  { ate: 24.74, shot: { src: c(12), movimento: "deriva-dir", intensidade: 0.04 }, transicao: "dissolve" },
  { ate: 27.6, shot: { src: c(13), movimento: "aproximar", intensidade: 0.05 }, transicao: "dissolve" },
  // "é desclassificado. / ninguém reage tão rápido. / quem sai antes, chutou." — telas pretas em sequência
  { ate: 33.24, shot: preto, transicao: "dissolve" },
  { ate: 35.34, shot: { src: c(14), movimento: "aproximar", intensidade: 0.06 }, transicao: "dissolve" },
  // "pra esconder o atraso" — só a tela preta
  { ate: 36.88, shot: preto, transicao: "dissolve" },
  { ate: 38.98, shot: { src: c(15), movimento: "aproximar", intensidade: 0.06 }, transicao: "dissolve" },
  { ate: 41.92, shot: { src: c(16), movimento: "aproximar", intensidade: 0.05 }, transicao: "dissolve" },
  // "você não vê o mundo. você vê uma aposta." — tela preta
  { ate: 44.94, shot: preto, transicao: "dissolve" },
  { ate: 47.06, shot: { src: c(17), movimento: "aproximar", intensidade: 0.04 }, transicao: "dissolve" },
  { ate: 49.66, shot: { src: c(18), movimento: "aproximar", intensidade: 0.05 }, transicao: "dissolve" },
  { ate: 53.72, shot: { src: c(19), movimento: "aproximar", intensidade: 0.05 }, transicao: "dissolve" },
  { ate: 55.78, shot: { src: c(20), movimento: "aproximar", intensidade: 0.05 }, transicao: "dissolve" },
  { ate: 60.98, shot: { src: c(21), movimento: "aproximar", intensidade: 0.05 }, transicao: "dissolve" },
  // "sem saber de nada. / e Andrômeda," — tela preta
  { ate: 63.84, shot: preto, transicao: "dissolve" },
  { ate: 66.98, shot: { src: c(22), movimento: "aproximar", intensidade: 0.06, filtro: claro(1.45, 1, 1.1) }, transicao: "dissolve" },
  { ate: 70.0, shot: { src: c(23), movimento: "aproximar", intensidade: 0.05 }, transicao: "dissolve" },
  { ate: 73.88, shot: { src: c(24), movimento: "deriva-dir", intensidade: 0.04 }, transicao: "dissolve" },
  // "mas o mais estranho… / está aqui dentro." — tela preta
  { ate: 77.12, shot: preto, transicao: "dissolve" },
  // Eagleman: foto à esquerda, cérebro 3D e sinais à direita
  {
    ate: 87.16,
    shot: preto,
    extra: (
      <>
        <CartaoPessoa src={`${P}/img/25.jpg`} nome="David Eagleman" sub="neurocientista" x={24} altura={60} proporcao={4271 / 5821} />
        <CerebroSinais t0={77.12 - MEIO} partida={79.9} chegadas={[80.7, 81.15, 82.3]} junta={82.56} monta={84.62} x={70} />
      </>
    ),
    transicao: "dissolve",
  },
  { ate: 90.38, shot: { src: c(26), movimento: "aproximar", intensidade: 0.05 }, transicao: "dissolve" },
  { ate: 94.9, shot: { src: c(27), movimento: "aproximar", intensidade: 0.05, velocidade: 0.75 }, transicao: "dissolve" },
  // "e essa pessoa vê você do mesmo jeito." — tela preta
  { ate: 97.52, shot: preto, transicao: "dissolve" },
  { ate: 99.76, shot: { src: c(28), movimento: "aproximar", intensidade: 0.05 }, transicao: "dissolve" },
  { ate: DURACAO_S, shot: { src: c(29), movimento: "aproximar", intensidade: 0.05 } },
];

// ---- lettering das telas pretas ----
const ANDOU: LinhaLettering[] = [
  { em: 7.3, trechos: [p("quando chegam até você,")] },
  { em: 8.84, trechos: [p("o", 60), D("mundo", 120, cores.branco)] },
  { em: 9.3, trechos: [p("já", 60), D("andou.", 160)] },
];
const ATRASADO: LinhaLettering[] = [
  { em: 19.8, trechos: [p("o seu agora")] },
  { em: 20.42, trechos: [p("sempre chega", 60)] },
  { em: 21.1, trechos: [D("atrasado.", 160)] },
];
const DESCLASSIFICADO: LinhaLettering[] = [
  { em: 27.6, trechos: [p("é", 60)] },
  { em: 27.88, trechos: [D("desclassificado.", 120, cores.branco)] },
];
const NINGUEM: LinhaLettering[] = [
  { em: 28.84, trechos: [D("ninguém", 140, cores.branco)] },
  { em: 29.58, trechos: [p("reage tão", 60)] },
  { em: 30.22, trechos: [D("rápido.", 160)] },
];
const CHUTOU: LinhaLettering[] = [
  { em: 31.16, trechos: [p("quem sai antes,", 60)] },
  { em: 32.34, trechos: [D("chutou.", 180)] },
];
const MUNDO: LinhaLettering[] = [
  { em: 41.92, trechos: [p("você não vê o", 60)] },
  { em: 42.64, trechos: [D("mundo.", 170, cores.branco)] },
];
const APOSTA: LinhaLettering[] = [
  { em: 43.34, trechos: [p("você vê uma", 60)] },
  { em: 43.94, trechos: [D("aposta.", 180)] },
];
const NADA: LinhaLettering[] = [
  { em: 60.98, trechos: [p("sem saber de", 60)] },
  { em: 61.84, trechos: [D("nada.", 180, cores.branco)] },
];
const ANDROMEDA: LinhaLettering[] = [{ em: 62.8, trechos: [p("e", 60), D("Andrômeda,", 150)] }];
const ESTRANHO: LinhaLettering[] = [
  { em: 73.88, trechos: [p("mas o mais", 60)] },
  { em: 74.48, trechos: [D("estranho…", 160, cores.branco)] },
];
const DENTRO: LinhaLettering[] = [
  { em: 75.1, trechos: [p("está", 60)] },
  { em: 75.92, trechos: [D("aqui dentro.", 150)] },
];
const JEITO: LinhaLettering[] = [
  { em: 94.9, trechos: [p("e essa pessoa vê")] },
  { em: 95.86, trechos: [D("você", 150, cores.branco)] },
  { em: 96.3, trechos: [p("do mesmo", 60), D("jeito.", 130)] },
];

export const VoceNuncaViuOAgora: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <FilmLook grade={1.3} vinheta={0.72} grao={0.06}>
        <Montagem cenas={cenas} />
        <Em de={105.4} ate={DURACAO_S} nome="fecha no preto"><Apagar rampa={1.5} /></Em>
      </FilmLook>
      <Em de={0} ate={0.8} nome="abre do preto"><AbrirDoPreto dur={0.7} /></Em>

      {/* ---- lettering em 3 camadas ---- */}
      <Em de={1.5} ate={3.75} nome="◆1 ACONTECEU"><PalavraImpacto acima="tudo o que você vê já" palavra="aconteceu" /></Em>
      <Em de={17.25} ate={19.75} nome="◆3 0,1 SEGUNDO"><PalavraImpacto acima="isso custa perto de" palavra="0,1 segundo" /></Em>
      <Em de={39.5} ate={41.85} nome="◆4 PALPITES"><PalavraImpacto acima="o seu cérebro vive de" palavra="palpites" cor={cores.branco} /></Em>
      <Em de={53.85} ate={56.6} nome="◆5 8 MINUTOS"><PalavraImpacto acima="o Sol que você vê tem" palavra="8 minutos" abaixo="de atraso." /></Em>
      <Em de={71.3} ate={73.85} nome="◆6 NÃO EXISTIA"><PalavraImpacto acima="a nossa espécie ainda" palavra="não existia" cor={cores.branco} /></Em>
      <Em de={87.25} ate={90.3} nome="◆7 EDITADO"><PalavraImpacto acima="o seu presente é" palavra="editado" abaixo="depois que acontece." /></Em>
      <Em de={103.25} ate={106.6} nome="◆8 AGORA?"><PalavraImpacto acima="quando é que começa o" palavra="agora?" /></Em>

      {/* ---- frases-tese (máquina de escrever) ---- */}
      <Em de={44.94} ate={49.62} nome="✎ mais longe"><FraseTese texto={"E quanto mais longe você olha,\nmais fundo no passado você enxerga."} cps={17} /></Em>
      <Em de={90.38} ate={94.85} nome="✎ sorriso"><FraseTese texto={"Quando alguém sorri pra você,\nvocê vê o sorriso de um instante atrás."} cps={19} /></Em>

      {/* ---- cronômetro da largada ---- */}
      <Em de={24.74} ate={27.62} nome="cronômetro"><CronometroReacao t0={24.74} de={25.82} ate={26.74} /></Em>

      {/* ---- telas pretas: lettering em motion ---- */}
      <Em de={7.3} ate={10.3} nome="O MUNDO JÁ ANDOU"><LetteringEmpilhado inicio={7.3} linhas={ANDOU} posicao="centro" /></Em>
      <Em de={19.8} ate={22.24} nome="ATRASADO"><LetteringEmpilhado inicio={19.8} linhas={ATRASADO} posicao="centro" /></Em>
      <Em de={27.6} ate={28.8} nome="DESCLASSIFICADO"><LetteringEmpilhado inicio={27.6} linhas={DESCLASSIFICADO} posicao="centro" /></Em>
      <Em de={28.8} ate={31.16} nome="NINGUÉM REAGE"><LetteringEmpilhado inicio={28.8} linhas={NINGUEM} posicao="centro" /></Em>
      <Em de={31.16} ate={33.34} nome="CHUTOU"><LetteringEmpilhado inicio={31.16} linhas={CHUTOU} posicao="centro" /></Em>
      <Em de={41.92} ate={43.34} nome="O MUNDO"><LetteringEmpilhado inicio={41.92} linhas={MUNDO} posicao="centro" /></Em>
      <Em de={43.34} ate={45.04} nome="UMA APOSTA"><LetteringEmpilhado inicio={43.34} linhas={APOSTA} posicao="centro" /></Em>
      <Em de={60.98} ate={62.72} nome="SEM SABER DE NADA"><LetteringEmpilhado inicio={60.98} linhas={NADA} posicao="centro" /></Em>
      <Em de={62.72} ate={63.94} nome="E ANDRÔMEDA"><LetteringEmpilhado inicio={62.72} linhas={ANDROMEDA} posicao="centro" /></Em>
      <Em de={73.88} ate={75.1} nome="O MAIS ESTRANHO"><LetteringEmpilhado inicio={73.88} linhas={ESTRANHO} posicao="centro" /></Em>
      <Em de={75.1} ate={77.22} nome="AQUI DENTRO"><LetteringEmpilhado inicio={75.1} linhas={DENTRO} posicao="centro" /></Em>
      <Em de={94.9} ate={97.62} nome="DO MESMO JEITO"><LetteringEmpilhado inicio={94.9} linhas={JEITO} posicao="centro" /></Em>

      {/* ---- áudio ---- */}
      <Narracao src={`${P}/narracao.mp3`} />
      <Trilha
        src={`${P}/trilha.mp3`}
        legendas={legendas}
        loop={false}
        volumeAlto={0.3}
        volumeSobVoz={0.11}
        silencios={[{ inicio: 35.2, fim: 36.88 }]}
      />
      {[0.35, 1.35, 2.35, 103.4, 104.4, 105.4].map((t) => <Sfx key={`t${t}`} nome="tique" em={t} volume={0.28} />)}
      <Sfx nome="impacto-suave" em={0.1} volume={0.3} />
      <Sfx nome="whoosh-suave" em={7.3} volume={0.15} />
      <Sfx nome="subdrop" em={19.8} volume={0.32} />
      <Sfx nome="impacto-suave" em={27.88} volume={0.3} />
      <Sfx nome="impacto-suave" em={32.34} volume={0.25} />
      <Sfx nome="subdrop" em={35.34} volume={0.3} />
      <Sfx nome="whoosh-suave" em={41.92} volume={0.15} />
      <Sfx nome="whoosh-suave" em={60.98} volume={0.15} />
      <Sfx nome="subdrop" em={73.88} volume={0.32} />
      <Sfx nome="whoosh-suave" em={77.12} volume={0.18} />
      <Sfx nome="whoosh-suave" em={79.9} volume={0.12} />
      <Sfx nome="impacto-suave" em={82.56} volume={0.25} />
      <Sfx nome="whoosh-suave" em={94.9} volume={0.15} />
      {/* entradas de lettering */}
      {[2.5, 9.44, 18.38, 21.1, 26.74, 30.22, 39.6, 42.64, 43.94, 54.82, 61.84, 62.86, 72.38, 74.48, 75.92, 84.62, 88.16, 95.86, 104.32].map((t) => (
        <Sfx key={`r${t}`} nome="revelar" em={t} volume={0.2} />
      ))}
      {/* teclas discretas nas frases-tese */}
      {Array.from({ length: 22 }, (_, i) => 44.94 + i * 0.18).map((t) => <Sfx key={`k${t}`} nome="tecla" em={t} volume={0.08} />)}
      {Array.from({ length: 20 }, (_, i) => 90.38 + i * 0.18).map((t) => <Sfx key={`q${t}`} nome="tecla" em={t} volume={0.08} />)}
    </AbsoluteFill>
  );
};
