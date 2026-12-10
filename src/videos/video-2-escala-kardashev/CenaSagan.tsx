import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { cores, fonteDados, fonteImpacto } from "../../kit";

const ease = Easing.bezier(0.16, 1, 0.3, 1);

/**
 * Cena 8 — foto do Carl Sagan como uma fotografia flutuando no espaço
 * (fundo = a própria imagem desfocada). Fica DENTRO do FilmLook (recebe o grade).
 */
export const FotoSagan: React.FC<{ src: string }> = ({ src }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;
  const entra = interpolate(t, [0.1, 1.0], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
  const rot = interpolate(frame, [0, durationInFrames], [-5, -1.5]);
  const dy = interpolate(frame, [0, durationInFrames], [14, -10]);
  const sc = interpolate(frame, [0, durationInFrames], [0.96, 1.03]);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          left: "7%",
          top: "50%",
          width: 760,
          translate: `0 calc(-50% + ${dy}px)`,
          rotate: `${rot}deg`,
          scale: String(sc * (0.92 + 0.08 * entra)),
          opacity: entra,
          padding: 12,
          backgroundColor: "#E9E6DF",
          boxShadow: "0 30px 80px rgba(0,0,0,0.75), 0 0 0 1px rgba(255,255,255,0.08)",
        }}
      >
        <Img src={staticFile(src)} style={{ width: "100%", display: "block", filter: "contrast(1.05) saturate(0.85) brightness(0.92)" }} />
      </div>
    </AbsoluteFill>
  );
};

/**
 * Régua da Escala de Kardashev: a linha se desenha (0 · I · II · III) em "colocou números na escala"
 * e o marcador amarelo desliza até 0,7 em "Resultado". Tempos em segundos LOCAIS desta Sequence.
 */
export const ReguaKardashev: React.FC<{ desenhaEm: number; desenhaAte: number; marcadorEm: number }> = ({ desenhaEm, desenhaAte, marcadorEm }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;
  const prog = interpolate(t, [desenhaEm, desenhaAte], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  const titulo = interpolate(t, [desenhaEm - 0.3, desenhaEm + 0.3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const mk = interpolate(t, [marcadorEm, marcadorEm + 0.75], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
  const mkOp = interpolate(t, [marcadorEm - 0.05, marcadorEm + 0.15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const sai = interpolate(frame, [durationInFrames - 8, durationInFrames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const largura = 640;
  const alvo = 0.7 / 3; // posição de 0,7 numa escala 0–3
  const rotulos = ["0", "I", "II", "III"];
  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity: sai }}>
      <div style={{ position: "absolute", left: "57%", top: "50%", width: largura, translate: "0 -50%" }}>
        <div style={{ fontFamily: fonteDados, fontWeight: 500, fontSize: 24, letterSpacing: "0.28em", color: cores.ambar, opacity: titulo, marginBottom: 130, textTransform: "uppercase" }}>
          Escala de Kardashev
        </div>
        <div style={{ position: "relative", height: 2 }}>
          {/* trilho */}
          <div style={{ position: "absolute", left: 0, top: 0, height: 2, width: largura * prog, background: "linear-gradient(90deg, rgba(242,242,242,0.95), rgba(242,242,242,0.55))", boxShadow: "0 0 12px rgba(255,255,255,0.35)" }} />
          {rotulos.map((r, i) => {
            const x = i / 3;
            const ap = interpolate(prog, [x - 0.02, x + 0.08], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            return (
              <div key={r} style={{ position: "absolute", left: largura * x, top: 0, translate: "-50% 0", opacity: ap }}>
                <div style={{ width: 2, height: 18, backgroundColor: cores.branco, translate: "0 -8px", margin: "0 auto" }} />
                <div style={{ fontFamily: fonteDados, fontWeight: 600, fontSize: 34, color: cores.branco, marginTop: 8, textAlign: "center", scale: String(0.8 + 0.2 * ap) }}>{r}</div>
              </div>
            );
          })}
          {/* marcador 0,7 */}
          <div style={{ position: "absolute", left: largura * alvo * mk, top: 1, translate: "-50% -50%", opacity: mkOp }}>
            <div style={{ width: 18, height: 18, borderRadius: 9, backgroundColor: cores.amarelo, boxShadow: `0 0 18px ${cores.amarelo}, 0 0 40px ${cores.amarelo}88` }} />
            <div
              style={{
                position: "absolute",
                bottom: 30,
                left: "50%",
                translate: "-50% 0",
                fontFamily: fonteImpacto,
                fontWeight: 800,
                fontSize: 54,
                color: cores.amarelo,
                whiteSpace: "nowrap",
                textShadow: `0 0 18px ${cores.amarelo}99`,
                opacity: interpolate(mk, [0.4, 1], [0, 1], { extrapolateLeft: "clamp" }),
              }}
            >
              0,7
            </div>
          </div>
        </div>
        <div style={{ height: 70 }} />
      </div>
    </AbsoluteFill>
  );
};
