import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { cores } from "../theme";
import { fonteDados } from "../fonts";
import { useFormato } from "../format";

export type MostradorProps = {
  /** rótulo do lado esquerdo (0) e direito (1) do mostrador */
  esquerda: string;
  direita: string;
  /** rótulos opcionais de topo e base */
  topo?: string;
  base?: string;
  /** posição final do ponteiro: 0 = esquerda, 1 = direita */
  valor?: number;
  x?: number;
  y?: number;
  raio?: number;
};

/** Mostrador circular de instrumento com ponteiro animado (estilo B, ex.: FÍSICA ↔ ROTEIRO). */
export const Mostrador: React.FC<MostradorProps> = ({ esquerda, direita, topo, base, valor = 0.7, x = 50, y = 50, raio = 230 }) => {
  const frame = useCurrentFrame();
  const { durationInFrames, width, height } = useVideoConfig();
  const { u } = useFormato();
  const r = u(raio);
  const cx = (x / 100) * width;
  const cy = (y / 100) * height;
  const ease = Easing.bezier(0.16, 1, 0.3, 1);
  const entra = interpolate(frame, [0, 12], [0, 1], { extrapolateRight: "clamp", easing: ease });
  const sai = interpolate(frame, [durationInFrames - 8, durationInFrames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  // ponteiro: oscila e assenta no valor (spring "manual")
  const t = Math.max(0, frame - 10);
  const amort = Math.exp(-t / 14) * Math.cos(t / 3.2);
  const v = Math.min(1, Math.max(0, valor - valor * amort));
  const ang = 180 + v * 180; // 180° = esquerda, 360° = direita
  const rad = (ang * Math.PI) / 180;
  const px = cx + Math.cos(rad) * r * 0.78;
  const py = cy + Math.sin(rad) * r * 0.78;
  const arco = (a0: number, a1: number, rr: number) => {
    const p0 = [cx + Math.cos((a0 * Math.PI) / 180) * rr, cy + Math.sin((a0 * Math.PI) / 180) * rr];
    const p1 = [cx + Math.cos((a1 * Math.PI) / 180) * rr, cy + Math.sin((a1 * Math.PI) / 180) * rr];
    return `M ${p0[0]} ${p0[1]} A ${rr} ${rr} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${p1[0]} ${p1[1]}`;
  };
  const txt: React.CSSProperties = { position: "absolute", fontFamily: fonteDados, fontWeight: 600, fontSize: u(22), color: cores.branco, letterSpacing: "0.06em", translate: "-50% -50%", whiteSpace: "nowrap" };
  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity: entra * sai, scale: String(0.94 + 0.06 * entra) }}>
      <svg width={width} height={height}>
        <circle cx={cx} cy={cy} r={r} fill="rgba(6,8,10,0.55)" stroke={cores.branco} strokeOpacity={0.9} strokeWidth={u(4)} />
        <circle cx={cx} cy={cy} r={r * 0.92} fill="none" stroke={cores.branco} strokeOpacity={0.25} strokeWidth={u(1.5)} />
        <path d={arco(180, ang, r * 0.62)} stroke={cores.ambar} strokeWidth={u(6)} fill="none" strokeLinecap="round" />
        {Array.from({ length: 13 }).map((_, i) => {
          const a = ((180 + i * 15) * Math.PI) / 180;
          return <line key={i} x1={cx + Math.cos(a) * r * 0.88} y1={cy + Math.sin(a) * r * 0.88} x2={cx + Math.cos(a) * r * 0.95} y2={cy + Math.sin(a) * r * 0.95} stroke={cores.branco} strokeOpacity={0.6} strokeWidth={u(2)} />;
        })}
        <line x1={cx} y1={cy} x2={px} y2={py} stroke={cores.ambar} strokeWidth={u(5)} strokeLinecap="round" />
        <circle cx={cx} cy={cy} r={u(10)} fill={cores.ambar} />
        <circle cx={px} cy={py} r={u(7)} fill={cores.ambar} />
      </svg>
      <div style={{ ...txt, left: cx - r * 0.55, top: cy + u(34) }}>{esquerda}</div>
      <div style={{ ...txt, left: cx + r * 0.55, top: cy + u(34), color: cores.ambar }}>{direita}</div>
      {topo ? <div style={{ ...txt, left: cx, top: cy - r * 0.72 }}>{topo}</div> : null}
      {base ? <div style={{ ...txt, left: cx, top: cy + r * 0.72, opacity: 0.6 }}>{base}</div> : null}
    </AbsoluteFill>
  );
};
