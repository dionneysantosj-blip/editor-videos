import React from "react";
import { AbsoluteFill, interpolate, Sequence, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import type { Caption } from "@remotion/captions";
import legendasJson from "../../../public/projetos/video-4-fossil-em-marte/legendas.json";
import {
  cores,
  FilmLook,
  Montagem,
  type Cena,
  Rotulo,
  LetteringEmpilhado,
  type LinhaLettering,
  Sfx,
  Narracao,
  Trilha,
} from "../../kit";
import { CartaoPessoa } from "./CartaoPessoa";

/** Vídeo 4 — "O Fóssil Que Pode Condenar a Humanidade" (16:9). Narração em velocidade 1.0. */
const P = "projetos/video-4-fossil-em-marte";
const c = (n: number) => `${P}/cenas-hd/${String(n).padStart(2, "0")}.mp4`;
const preto = { src: `${P}/preto.png`, tipo: "imagem" as const, movimento: "parado" as const };
const legendas = legendasJson as Caption[];

export const DURACAO_S = 106;

const Em: React.FC<{ de: number; ate: number; children: React.ReactNode; nome?: string }> = ({ de, ate, children, nome }) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence from={Math.round(de * fps)} durationInFrames={Math.round((ate - de) * fps)} name={nome}>
      {children}
    </Sequence>
  );
};

/** Escurece até o preto total (rampa com curva) */
const Apagar: React.FC<{ rampa: number; max?: number }> = ({ rampa, max = 1 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = interpolate(frame / fps, [0, rampa], [0, max], { extrapolateRight: "clamp", easing: Easing.bezier(0.45, 0, 0.55, 1) });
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
  { ate: 3.1, shot: { src: c(1), movimento: "aproximar", intensidade: 0.06 }, transicao: "dissolve" },
  { ate: 7.15, shot: { src: c(2), movimento: "aproximar", intensidade: 0.06 } },
  // "a pior notícia da nossa história." — tela preta, só o lettering
  { ate: 9.65, shot: preto, transicao: "dissolve" },
  { ate: 12.0, shot: { src: c(3), movimento: "deriva-dir", intensidade: 0.04 }, transicao: "dissolve" },
  { ate: 16.05, shot: { src: c(4), movimento: "aproximar", intensidade: 0.05 } },
  { ate: 19.8, shot: { src: c(5), movimento: "deriva-esq", intensidade: 0.05, filtro: claro(1.1) }, transicao: "dissolve" },
  { ate: 22.5, shot: { src: c(6), movimento: "aproximar", intensidade: 0.05, filtro: claro(0.85) }, transicao: "dissolve" },
  { ate: 26.1, shot: { src: c(7), movimento: "aproximar", intensidade: 0.06 }, transicao: "dissolve" },
  {
    ate: 31.62,
    shot: preto,
    extra: <CartaoPessoa src={`${P}/bostrom.jpg`} nome="Nick Bostrom" sub="filósofo" x={28} proporcao={1602 / 2084} />,
    transicao: "dissolve",
  },
  {
    ate: 36.7,
    shot: preto,
    extra: <CartaoPessoa src={`${P}/fermi.jpg`} nome="Enrico Fermi" sub="físico · 1950" x={50} proporcao={2368 / 2927} deDireita />,
    transicao: "dissolve",
  },
  { ate: 40.9, shot: { src: c(10), movimento: "aproximar", intensidade: 0.05, filtro: claro(1.45, 1, 1.1) } },
  { ate: 45.2, shot: { src: c(11), movimento: "aproximar", intensidade: 0.05, filtro: claro(1.1) }, transicao: "dissolve" },
  { ate: 48.5, shot: { src: c(12), movimento: "aproximar", intensidade: 0.06 } },
  { ate: 49.92, shot: { src: c(13), movimento: "aproximar", intensidade: 0.06 } },
  { ate: 51.18, shot: { src: c(14), movimento: "aproximar", intensidade: 0.08 } },
  { ate: 52.45, shot: { src: c(15), movimento: "aproximar", intensidade: 0.06, filtro: claro(1.15) } },
  { ate: 56.75, shot: { src: c(16), movimento: "aproximar", intensidade: 0.05, filtro: claro(0.8) }, transicao: "dissolve" },
  { ate: 61.1, shot: { src: c(17), movimento: "aproximar", intensidade: 0.05 }, transicao: "dissolve" },
  { ate: 64.45, shot: { src: c(18), movimento: "subir", intensidade: 0.05, filtro: claro(0.85) }, transicao: "mergulhoPreto" },
  // "só existe silêncio." — tela preta, só o lettering
  { ate: 66.3, shot: preto },
  { ate: 70.05, shot: { src: c(19), movimento: "aproximar", intensidade: 0.05 }, transicao: "dissolve" },
  { ate: 72.9, shot: { src: c(20), movimento: "deriva-dir", intensidade: 0.04 }, transicao: "dissolve" },
  { ate: 74.65, shot: { src: c(21), movimento: "aproximar", intensidade: 0.06 } },
  // "então começar a vida é fácil." — tela preta com lettering em motion
  { ate: 76.85, shot: preto },
  { ate: 78.62, shot: { src: c(22), movimento: "aproximar", intensidade: 0.04, filtro: claro(0.85, 0.85) }, transicao: "dissolve" },
  { ate: 81.28, shot: { src: c(23), movimento: "aproximar", intensidade: 0.05, inicioFonte: 1.0, filtro: claro(1.2) } },
  { ate: 83.95, shot: { src: c(24), movimento: "aproximar", intensidade: 0.05, filtro: claro(1.1) }, transicao: "dissolve" },
  // "algo que apaga toda civilização…" — vai escurecendo até apagar
  { ate: 89.68, shot: { src: c(25), movimento: "aproximar", intensidade: 0.05 } },
  { ate: 96.75, shot: { src: c(26), movimento: "aproximar", intensidade: 0.05 }, transicao: "dissolveLongo" },
  { ate: 100.4, shot: { src: c(27), movimento: "aproximar", intensidade: 0.05, filtro: claro(0.85) }, transicao: "dissolve" },
  { ate: DURACAO_S, shot: { src: c(28), movimento: "aproximar", intensidade: 0.06 } },
];

// ---- lettering (tempos absolutos = palavra narrada) ----
const L1a: LinhaLettering[] = [
  { em: 0.3, trechos: [p("se a"), D("NASA")] },
  { em: 0.48, trechos: [D("confirmar", 104, cores.branco)] },
  { em: 1.14, trechos: [p("um único")] },
  { em: 1.7, trechos: [D("fóssil", 132)] },
  { em: 2.44, trechos: [p("de micróbio em"), D("Marte")] },
];
const L1b: LinhaLettering[] = [
  { em: 4.12, trechos: [p("a notícia mais")] },
  { em: 5.14, trechos: [D("esperada")] },
  { em: 5.74, trechos: [p("da"), D("ciência", 104, cores.branco)] },
  { em: 6.4, trechos: [p("pode"), D("virar", 132)] },
];
const PIOR: LinhaLettering[] = [
  { em: 7.22, trechos: [D("pior", 150)] },
  { em: 7.66, trechos: [D("notícia", 118, cores.branco)] },
  { em: 8.38, trechos: [p("da nossa", 50)] },
  { em: 8.74, trechos: [D("história", 150)] },
];
const MORTO: LinhaLettering[] = [
  { em: 28.92, trechos: [D("Marte", 118)] },
  { em: 29.3, trechos: [p("esteja", 50)] },
  { em: 29.68, trechos: [D("completamente", 96, cores.branco)] },
  { em: 30.54, trechos: [D("morto", 150)] },
];
const FILTRO: LinhaLettering[] = [
  { em: 40.94, trechos: [p("os"), D("cientistas", 96, cores.branco)] },
  { em: 41.6, trechos: [p("chamam a resposta")] },
  { em: 42.48, trechos: [p("mais provável de")] },
  { em: 43.8, trechos: [D("grande", 120)] },
  { em: 44.2, trechos: [D("filtro", 150)] },
];
const BILHOES: LinhaLettering[] = [
  { em: 53.18, trechos: [p("o"), D("universo", 104, cores.branco)] },
  { em: 53.64, trechos: [p("tem")] },
  { em: 53.96, trechos: [D("13,8", 150)] },
  { em: 55.16, trechos: [D("bilhões", 120), p("de anos")] },
];
const SILENCIO: LinhaLettering[] = [
  { em: 64.54, trechos: [p("só existe", 54)] },
  { em: 65.12, trechos: [D("silêncio", 160, cores.branco)] },
];
const SENTENCA: LinhaLettering[] = [
  { em: 67.3, trechos: [p("um"), D("fóssil", 120)] },
  { em: 67.9, trechos: [p("em"), D("Marte", 104, cores.branco)] },
  { em: 68.56, trechos: [p("vira uma")] },
  { em: 68.9, trechos: [D("sentença", 150)] },
];
const FACIL: LinhaLettering[] = [
  { em: 74.72, trechos: [p("então", 50)] },
  { em: 75.0, trechos: [D("começar", 120, cores.branco)] },
  { em: 75.5, trechos: [p("a vida é", 50)] },
  { em: 76.02, trechos: [D("fácil", 170)] },
];
const FRENTE: LinhaLettering[] = [
  { em: 81.32, trechos: [p("ele ainda")] },
  { em: 82.34, trechos: [D("está", 120, cores.branco)] },
  { em: 82.72, trechos: [p("à nossa")] },
  { em: 82.96, trechos: [D("frente", 150)] },
];

export const FossilEmMarte: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <FilmLook grade={1.3} vinheta={0.7} grao={0.06}>
        <Montagem cenas={cenas} />
        <Em de={84.0} ate={89.68} nome="apaga a civilização"><Apagar rampa={5.1} /></Em>
        <Em de={89.68} ate={90.7} nome="reabre"><AbrirDoPreto dur={1.0} /></Em>
        <Em de={104.4} ate={DURACAO_S} nome="fecha no preto"><Apagar rampa={1.5} /></Em>
      </FilmLook>
      <Em de={0} ate={0.8} nome="abre do preto"><AbrirDoPreto dur={0.7} /></Em>

      {/* ---- lettering ---- */}
      <Em de={0.25} ate={3.95} nome="◆1a gancho"><LetteringEmpilhado inicio={0.25} linhas={L1a} /></Em>
      <Em de={4.05} ate={7.15} nome="◆1b gancho"><LetteringEmpilhado inicio={4.05} linhas={L1b} /></Em>
      <Em de={7.15} ate={9.75} nome="PIOR NOTÍCIA"><LetteringEmpilhado inicio={7.15} linhas={PIOR} posicao="centro" /></Em>
      <Em de={22.6} ate={25.95} nome="rótulo rocha"><Rotulo titulo="Cheyava Falls · Marte" linha2="Perseverance · NASA · 2025" x={6} y={74} /></Em>
      <Em de={28.85} ate={31.62} nome="MARTE MORTO"><LetteringEmpilhado inicio={28.85} linhas={MORTO} posicao="direita" /></Em>
      <Em de={40.9} ate={45.15} nome="◆2 grande filtro"><LetteringEmpilhado inicio={40.9} linhas={FILTRO} /></Em>
      <Em de={52.9} ate={56.75} nome="◆3 13,8 bilhões"><LetteringEmpilhado inicio={52.9} linhas={BILHOES} /></Em>
      <Em de={64.45} ate={66.3} nome="SÓ EXISTE SILÊNCIO"><LetteringEmpilhado inicio={64.45} linhas={SILENCIO} posicao="centro" /></Em>
      <Em de={67.2} ate={70.05} nome="◆4 sentença"><LetteringEmpilhado inicio={67.2} linhas={SENTENCA} /></Em>
      <Em de={74.65} ate={76.85} nome="COMEÇAR A VIDA É FÁCIL"><LetteringEmpilhado inicio={74.65} linhas={FACIL} posicao="centro" /></Em>
      <Em de={81.28} ate={83.95} nome="◆6 frente"><LetteringEmpilhado inicio={81.28} linhas={FRENTE} /></Em>

      {/* ---- áudio ---- */}
      <Narracao src={`${P}/narracao.mp3`} />
      <Trilha
        src={`${P}/trilha.mp3`}
        legendas={legendas}
        loop={false}
        volumeAlto={0.3}
        volumeSobVoz={0.11}
        silencios={[{ inicio: 64.3, fim: 66.3 }, { inicio: 88.6, fim: 90.2 }]}
      />
      {/* transições e momentos */}
      <Sfx nome="impacto-suave" em={0.1} volume={0.35} />
      <Sfx nome="subdrop" em={7.15} volume={0.4} />
      <Sfx nome="whoosh-suave" em={9.65} volume={0.15} />
      <Sfx nome="impacto-suave" em={16.05} volume={0.22} />
      <Sfx nome="whoosh-suave" em={26.1} volume={0.2} />
      <Sfx nome="whoosh-suave" em={31.62} volume={0.2} />
      <Sfx nome="impacto-suave" em={40.9} volume={0.28} />
      <Sfx nome="impacto-suave" em={48.5} volume={0.18} />
      <Sfx nome="impacto-suave" em={49.92} volume={0.18} />
      <Sfx nome="impacto-suave" em={51.18} volume={0.18} />
      <Sfx nome="impacto-suave" em={52.45} volume={0.25} />
      <Sfx nome="subdrop" em={64.45} volume={0.4} />
      <Sfx nome="impacto-suave" em={66.3} volume={0.3} />
      <Sfx nome="impacto-suave" em={74.65} volume={0.28} />
      <Sfx nome="impacto-suave" em={76.85} volume={0.22} />
      <Sfx nome="impacto-suave" em={81.28} volume={0.25} />
      <Sfx nome="subdrop" em={88.9} volume={0.35} />
      <Sfx nome="whoosh-suave" em={96.75} volume={0.15} />
      {/* lettering (entradas discretas) */}
      {[0.3, 1.7, 2.98, 5.14, 6.76, 7.22, 8.74, 28.92, 30.54, 43.8, 44.2, 53.96, 65.12, 67.42, 68.9, 75.0, 76.02, 82.34, 82.96].map((t) => (
        <Sfx key={`r${t}`} nome="revelar" em={t} volume={0.22} />
      ))}
      <Sfx nome="revelar" em={22.6} volume={0.25} />
      {/* relógio: tique-taque a partir de "relógio" */}
      {[101.38, 102.38, 103.38, 104.38, 105.2].map((t) => <Sfx key={`t${t}`} nome="tique" em={t} volume={0.35} />)}
    </AbsoluteFill>
  );
};
