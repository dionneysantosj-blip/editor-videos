import React from "react";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { useVideoConfig } from "remotion";
import { Shot, type ShotProps } from "./media/Shot";
import { dissolve, flash, glitch, mergulhoPreto, tempos, zoomAtraves } from "./transitions";

export type Transicao = "corte" | "flash" | "mergulhoPreto" | "zoomAtraves" | "glitch" | "dissolve" | "dissolveLongo";

export type Cena = {
  /** segundo (na narração) em que esta cena TERMINA = ponto do corte para a próxima */
  ate: number;
  shot: ShotProps;
  /** transição para a PRÓXIMA cena, centralizada no ponto `ate` */
  transicao?: Transicao;
  /** conteúdo extra por cima do plano (ex.: <Overlay/>), recebe o relógio da cena */
  extra?: React.ReactNode;
};

const apresentacao = (t: Transicao) =>
  t === "flash" ? flash() : t === "mergulhoPreto" ? mergulhoPreto() : t === "zoomAtraves" ? zoomAtraves() : t === "glitch" ? glitch() : dissolve();
const duracaoT = (t: Transicao | undefined, fps: number) =>
  !t || t === "corte" ? 0 : (tempos[t] as () => { getDurationInFrames: (o: { fps: number }) => number })().getDurationInFrames({ fps });

/**
 * Monta a sequência de B-roll a partir dos pontos de corte da narração.
 * Cada transição fica CENTRALIZADA no tempo do corte, então a imagem troca
 * exatamente na palavra — mesmo com flash/dissolve — e a duração total = última cena.
 */
export const Montagem: React.FC<{ cenas: Cena[] }> = ({ cenas }) => {
  const { fps } = useVideoConfig();
  const F = cenas.map((c) => Math.round(c.ate * fps));
  const T = cenas.map((c) => {
    const d = duracaoT(c.transicao, fps);
    return d % 2 === 0 ? d : d + 1;
  });
  const items: React.ReactNode[] = [];
  cenas.forEach((c, i) => {
    const ini = i === 0 ? 0 : F[i - 1];
    const tAnt = i === 0 ? 0 : T[i - 1];
    const tProx = i === cenas.length - 1 ? 0 : T[i];
    const dur = F[i] - ini + tAnt / 2 + tProx / 2;
    items.push(
      <TransitionSeries.Sequence key={`s${i}`} durationInFrames={dur} name={`cena ${i + 1} (até ${c.ate}s)`}>
        <Shot {...c.shot} />
        {c.extra}
      </TransitionSeries.Sequence>,
    );
    if (i < cenas.length - 1 && T[i] > 0) {
      items.push(
        <TransitionSeries.Transition
          key={`t${i}`}
          presentation={apresentacao(c.transicao!) as never}
          timing={linearTiming({ durationInFrames: T[i] })}
        />,
      );
    }
  });
  return <TransitionSeries name="montagem">{items}</TransitionSeries>;
};
