import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { cores, fonteDados, useFormato } from "../../kit";

/**
 * Motion graphics de pessoa: fundo com a própria foto desfocada e escurecida,
 * cartão com a foto (borda clara, sombra, leve deriva) e o nome embaixo com barra que se desenha.
 * `x` = centro horizontal do cartão em % da tela.
 */
export const CartaoPessoa: React.FC<{
  src: string;
  nome: string;
  sub?: string;
  x?: number;
  /** altura do cartão em % da altura da tela */
  altura?: number;
  /** proporção largura/altura da foto */
  proporcao: number;
  deDireita?: boolean;
}> = ({ src, nome, sub, x = 50, altura = 66, proporcao, deDireita = false }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames, height } = useVideoConfig();
  const { u } = useFormato();
  const t = frame / fps;
  const ease = Easing.bezier(0.16, 1, 0.3, 1);
  const entra = interpolate(t, [0.15, 1.0], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
  const nomeP = interpolate(t, [0.7, 1.3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
  const barra = interpolate(t, [0.6, 1.2], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
  const deriva = interpolate(frame, [0, durationInFrames], [0, 1]);
  const h = (height * altura) / 100;
  const w = h * proporcao;

  return (
    <AbsoluteFill>
      {/* fundo: a própria foto, desfocada e escura, com zoom lento */}
      <AbsoluteFill style={{ overflow: "hidden" }}>
        <Img
          src={staticFile(src)}
          style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(40px) brightness(0.28) saturate(0.7)", scale: `${1.15 + deriva * 0.06}` }}
        />
      </AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: `${x}%`,
          top: "45%",
          translate: `calc(-50% + ${(1 - entra) * (deDireita ? 80 : -80)}px) -50%`,
          opacity: entra,
          rotate: `${interpolate(deriva, [0, 1], [-1.2, 0.6])}deg`,
          scale: `${1.0 + deriva * 0.035}`,
        }}
      >
        <div
          style={{
            width: w,
            height: h,
            padding: u(8),
            backgroundColor: "#EDEAE3",
            boxShadow: "0 30px 80px rgba(0,0,0,0.75), 0 6px 18px rgba(0,0,0,0.5)",
          }}
        >
          <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 20%" }} />
        </div>
      </div>
      {/* nome */}
      <div
        style={{
          position: "absolute",
          left: `${x}%`,
          top: `calc(45% + ${h / 2 + u(34)}px)`,
          translate: "-50% 0",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          opacity: nomeP,
        }}
      >
        <div style={{ fontFamily: fonteDados, fontWeight: 700, fontSize: u(52), color: cores.branco, textTransform: "uppercase", letterSpacing: "0.06em", textShadow: "0 4px 18px rgba(0,0,0,0.8)", translate: `0 ${(1 - nomeP) * 14}px` }}>
          {nome}
        </div>
        <div style={{ height: u(4), width: u(220) * barra, backgroundColor: cores.amarelo, marginTop: u(6) }} />
        {sub ? (
          <div style={{ fontFamily: fonteDados, fontWeight: 500, fontSize: u(24), color: cores.amarelo, letterSpacing: "0.12em", textTransform: "uppercase", marginTop: u(8) }}>{sub}</div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};
