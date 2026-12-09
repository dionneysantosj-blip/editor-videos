import React from "react";
import { Sequence, staticFile, useVideoConfig, interpolate } from "remotion";
import { Audio } from "@remotion/media";
import type { Caption } from "@remotion/captions";

export type NomeSfx =
  | "whoosh" | "whoosh-curto" | "whoosh-longo" | "impacto" | "subdrop" | "riser" | "riser-curto"
  | "glitch" | "tique" | "tecla" | "flash" | "braam"
  // versões suaves (preferir em edições contemplativas/documentais)
  | "whoosh-suave" | "flash-suave" | "glitch-suave" | "impacto-suave" | "revelar"
  | "contagem-09" | "contagem-12" | "contagem-13";

/** duração de cada SFX em segundos (para posicionar risers que terminam num ponto) */
export const duracaoSfx: Record<NomeSfx, number> = {
  whoosh: 1.7, "whoosh-curto": 1.25, "whoosh-longo": 2.6, impacto: 4.5, subdrop: 2, riser: 3, "riser-curto": 1.5,
  glitch: 0.45, tique: 0.08, tecla: 0.06, flash: 2.7, braam: 6.5,
  "whoosh-suave": 2.6, "flash-suave": 3.2, "glitch-suave": 0.3, "impacto-suave": 4.3, revelar: 3.0,
  "contagem-09": 2.9, "contagem-12": 3.2, "contagem-13": 3.3,
};
/** ponto de pico de cada SFX (s): alinhe o pico ao corte */
const picoSfx: Partial<Record<NomeSfx, number>> = { whoosh: 0.54, "whoosh-curto": 0.22, "whoosh-longo": 1.17, riser: 3, "riser-curto": 1.5, "whoosh-suave": 0.77, "flash-suave": 0.18, revelar: 0.3 };

/**
 * Efeito sonoro posicionado pelo PICO no segundo `em`.
 * Ex.: <Sfx nome="whoosh" em={12.4}/> — o auge do whoosh cai exatamente no corte de 12,4 s.
 * Risers terminam no ponto `em` (prepara a revelação).
 */
export const Sfx: React.FC<{ nome: NomeSfx; em: number; volume?: number }> = ({ nome, em, volume = 0.6 }) => {
  const { fps } = useVideoConfig();
  const inicio = Math.max(0, em - (picoSfx[nome] ?? 0));
  return (
    <Sequence from={Math.round(inicio * fps)} durationInFrames={Math.ceil(duracaoSfx[nome] * fps)} name={`sfx ${nome} @${em}s`} layout="none">
      <Audio src={staticFile(`sfx/${nome}.wav`)} volume={volume} />
    </Sequence>
  );
};

/** Narração principal. */
export const Narracao: React.FC<{ src: string; volume?: number }> = ({ src, volume = 1 }) => <Audio src={staticFile(src)} volume={volume} name="narração" />;

/**
 * Trilha com ducking automático: abaixa sob a voz (usando os tempos das palavras)
 * e sobe nas pausas. `silencios` cortam a trilha (pausa dramática antes do clímax).
 */
export const Trilha: React.FC<{
  src?: string;
  legendas: Caption[];
  volumeAlto?: number;
  volumeSobVoz?: number;
  silencios?: { inicio: number; fim: number }[];
  loop?: boolean;
}> = ({ src = "sfx/drone-trilha.wav", legendas, volumeAlto = 0.32, volumeSobVoz = 0.12, silencios = [], loop = true }) => {
  const { fps, durationInFrames } = useVideoConfig();
  // mapa de "voz ativa" por frame, com folga de 250 ms
  const voz = new Float32Array(durationInFrames + 1);
  for (const c of legendas) {
    const a = Math.max(0, Math.floor(((c.startMs - 150) / 1000) * fps));
    const b = Math.min(durationInFrames, Math.ceil(((c.endMs + 250) / 1000) * fps));
    for (let f = a; f <= b; f++) voz[f] = 1;
  }
  // suaviza (attack/release ~ 8 frames)
  const suave = new Float32Array(voz.length);
  let s = voz[0];
  for (let f = 0; f < voz.length; f++) { s += (voz[f] - s) * (voz[f] > s ? 0.35 : 0.08); suave[f] = s; }
  return (
    <Audio
      src={staticFile(src)}
      loop={loop}
      name="trilha"
      volume={(f) => {
        const t = f / fps;
        const sil = silencios.some((x) => t >= x.inicio && t < x.fim);
        const fadeIn = interpolate(f, [0, fps * 1.5], [0, 1], { extrapolateRight: "clamp" });
        const fadeOut = interpolate(f, [durationInFrames - fps * 2, durationInFrames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        const k = suave[Math.max(0, Math.min(Math.round(f), suave.length - 1))] ?? 0;
        return sil ? 0 : (volumeAlto + (volumeSobVoz - volumeAlto) * k) * fadeIn * fadeOut;
      }}
    />
  );
};
