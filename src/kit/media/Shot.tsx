import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Video } from "@remotion/media";

export type Movimento = "aproximar" | "afastar" | "deriva-esq" | "deriva-dir" | "subir" | "descer" | "parado";

export type ShotProps = {
  /** caminho dentro de public/ (ex.: "projetos/kepler/broll/01.mp4") ou URL */
  src: string;
  tipo?: "video" | "imagem";
  /** movimento de câmera contínuo durante o plano (nenhum plano fica parado) */
  movimento?: Movimento;
  /** intensidade do movimento: 0.06 = 6% de zoom/deriva */
  intensidade?: number;
  /** pular os primeiros N segundos do vídeo-fonte */
  inicioFonte?: number;
  /** velocidade do vídeo-fonte (0.5 = câmera lenta) */
  velocidade?: number;
  /** enquadramento quando o formato corta a mídia (ex.: "30% 50%") */
  foco?: string;
  /** ajuste de exposição/cor só deste plano (CSS filter), ex.: "brightness(0.6) saturate(0.8)" */
  filtro?: string;
};

const resolve = (src: string) => (src.startsWith("http") ? src : staticFile(src));

/**
 * Um plano de B-roll com movimento "Ken Burns" suave. Funciona para imagem e vídeo,
 * no 16:9 e no 9:16 (preenche cortando, com ponto de foco ajustável).
 */
export const Shot: React.FC<ShotProps> = ({ src, tipo, movimento = "aproximar", intensidade = 0.07, inicioFonte = 0, velocidade = 1, foco = "50% 50%", filtro }) => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();
  const t = interpolate(frame, [0, durationInFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.45, 0, 0.55, 1) });
  const k = intensidade;
  const escalaBase = 1 + k; // margem para deriva sem bordas
  const mov: Record<Movimento, { s: [number, number]; x: [number, number]; y: [number, number] }> = {
    aproximar: { s: [1, 1 + k], x: [0, 0], y: [0, 0] },
    afastar: { s: [1 + k, 1], x: [0, 0], y: [0, 0] },
    "deriva-esq": { s: [escalaBase, escalaBase], x: [k * 40, -k * 40], y: [0, 0] },
    "deriva-dir": { s: [escalaBase, escalaBase], x: [-k * 40, k * 40], y: [0, 0] },
    subir: { s: [escalaBase, escalaBase], x: [0, 0], y: [k * 40, -k * 40] },
    descer: { s: [escalaBase, escalaBase], x: [0, 0], y: [-k * 40, k * 40] },
    parado: { s: [1, 1], x: [0, 0], y: [0, 0] },
  };
  const m = mov[movimento];
  const scale = m.s[0] + (m.s[1] - m.s[0]) * t;
  const x = m.x[0] + (m.x[1] - m.x[0]) * t;
  const y = m.y[0] + (m.y[1] - m.y[0]) * t;
  const ehVideo = tipo ? tipo === "video" : /\.(mp4|mov|webm|m4v)$/i.test(src);
  const estiloMidia: React.CSSProperties = { width: "100%", height: "100%", objectFit: "cover", objectPosition: foco };
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#000" }}>
      <AbsoluteFill style={{ scale: String(scale), translate: `${x}% ${y}%`, filter: filtro }}>
        {ehVideo ? (
          <Video src={resolve(src)} trimBefore={Math.round(inicioFonte * fps)} playbackRate={velocidade} muted style={estiloMidia} />
        ) : (
          <Img src={resolve(src)} style={estiloMidia} />
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
