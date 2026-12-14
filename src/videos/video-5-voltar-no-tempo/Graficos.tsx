import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { cores, fonteManuscrita, fonteSuspense, fonteTitulo, fonteLegenda, useFormato } from "../../kit";

const ease = Easing.bezier(0.16, 1, 0.3, 1);
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** relógio absoluto (segundos da narração) dentro de uma cena que começa em `t0` */
const useAbs = (t0: number) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return t0 + frame / fps;
};

// ---------------------------------------------------------------------------
// Página manuscrita de Einstein (carta à família Besso, 21/03/1955)
// ---------------------------------------------------------------------------
export type LinhaManuscrita = { txt: string; de: number; ate: number; alinhar?: "left" | "right"; tamanho?: number; sublinhar?: [number, number] };

export const PaginaEscrita: React.FC<{ t0: number; linhas: LinhaManuscrita[]; x?: number; entra?: number }> = ({ t0, linhas, x = 69, entra = 0.35 }) => {
  const t = useAbs(t0);
  const frame = useCurrentFrame();
  const { durationInFrames, height } = useVideoConfig();
  const { u } = useFormato();
  const p = interpolate(t - t0, [entra, entra + 0.9], [0, 1], { ...cl, easing: ease });
  const deriva = interpolate(frame, [0, durationInFrames], [0, 1]);
  const h = height * 0.74;
  const w = h * 0.78;
  const tinta = "#1F2B52";
  return (
    <div
      style={{
        position: "absolute",
        left: `${x}%`,
        top: "47%",
        width: w,
        height: h,
        translate: `calc(-50% + ${(1 - p) * 90}px) -50%`,
        rotate: `${interpolate(deriva, [0, 1], [1.8, 0.6])}deg`,
        scale: `${1 + deriva * 0.03}`,
        opacity: p,
        background:
          "radial-gradient(ellipse at 50% 40%, rgba(255,250,235,0) 55%, rgba(120,90,40,0.28) 100%), repeating-linear-gradient(180deg, rgba(0,0,0,0) 0px, rgba(0,0,0,0) 61px, rgba(60,80,140,0.13) 62px, rgba(0,0,0,0) 63px), linear-gradient(170deg, #F3EAD4, #E6D7B6)",
        boxShadow: "0 34px 90px rgba(0,0,0,0.8), 0 6px 18px rgba(0,0,0,0.5)",
        padding: `${u(70)}px ${u(52)}px`,
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        gap: u(14),
      }}
    >
      {linhas.map((l, i) => {
        const r = interpolate(t, [l.de, l.ate], [0, 1], cl);
        const sub = l.sublinhar ? interpolate(t, l.sublinhar, [0, 1], { ...cl, easing: ease }) : 0;
        return (
          <div key={i} style={{ textAlign: l.alinhar ?? "left", position: "relative" }}>
            <span
              style={{
                display: "inline-block",
                position: "relative",
                fontFamily: fonteManuscrita,
                fontSize: u(l.tamanho ?? 25),
                lineHeight: 1.9,
                color: tinta,
                whiteSpace: "nowrap",
                clipPath: `inset(-30% ${(1 - r) * 100}% -30% -5%)`,
              }}
            >
              {l.txt}
              {l.sublinhar ? (
                <svg style={{ position: "absolute", left: 0, bottom: u(2), width: "100%", height: u(16), overflow: "visible" }} viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M2 6 C 30 2, 60 9, 98 4" stroke={tinta} strokeWidth={1.6} fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - sub} vectorEffect="non-scaling-stroke" />
                </svg>
              ) : null}
            </span>
          </div>
        );
      })}
    </div>
  );
};

// ---------------------------------------------------------------------------
// Galeria de fotos em fluxo contínuo (sem texto): cada foto entra pela direita,
// desliza devagar e sai pela esquerda enquanto a próxima já entra.
// ---------------------------------------------------------------------------
export const GaleriaFluxo: React.FC<{ fotos: { src: string; proporcao: number; foco?: string }[] }> = ({ fotos }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames, height } = useVideoConfig();
  const { u } = useFormato();
  const t = frame / fps;
  const D = durationInFrames / fps;
  const n = fotos.length;
  const slot = D / n;
  const TR = 0.75; // meia duração da troca
  return (
    <AbsoluteFill style={{ backgroundColor: "#05060a", overflow: "hidden" }}>
      {/* fundos desfocados em crossfade */}
      {fotos.map((f, i) => {
        const s = t - i * slot;
        const op = Math.min(
          i === 0 ? 1 : interpolate(s, [-TR, TR], [0, 1], cl),
          i === n - 1 ? 1 : interpolate(s, [slot - TR, slot + TR], [1, 0], cl),
        );
        return (
          <AbsoluteFill key={`bg${i}`} style={{ opacity: op }}>
            <Img src={staticFile(f.src)} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(44px) brightness(0.3) saturate(0.75)", scale: `${1.2 + (t / D) * 0.08}` }} />
          </AbsoluteFill>
        );
      })}
      {fotos.map((f, i) => {
        const s = t - i * slot;
        if (s < -TR * 1.6 || (i < n - 1 && s > slot + TR * 1.6)) return null;
        const entrada = i === 0 ? interpolate(s, [0.1, 1.0], [0, 1], { ...cl, easing: ease }) : interpolate(s, [-TR * 1.4, TR * 0.9], [0, 1], { ...cl, easing: ease });
        const saida = i === n - 1 ? 0 : interpolate(s, [slot - TR * 0.9, slot + TR * 1.4], [0, 1], { ...cl, easing: Easing.bezier(0.7, 0, 0.84, 0) });
        const deriva = interpolate(s, [0, slot], [0, 1], { extrapolateLeft: "clamp" });
        const xPct = 50 + (1 - entrada) * 62 - deriva * 5 - saida * 72;
        const vel = Math.abs((1 - entrada) - 0) > 0.02 || saida > 0.02 ? Math.min(1, (1 - entrada) * 1.5 + saida * 1.5) : 0;
        const h = height * 0.7;
        const w = h * f.proporcao;
        const ang = interpolate(i % 2 === 0 ? deriva : -deriva, [-1, 1], [1.4, -1.4]);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${xPct}%`,
              top: "50%",
              translate: "-50% -50%",
              width: w,
              height: h,
              padding: u(9),
              backgroundColor: "#EDEAE3",
              boxShadow: "0 36px 90px rgba(0,0,0,0.8), 0 8px 20px rgba(0,0,0,0.5)",
              rotate: `${ang + (1 - entrada) * 4 - saida * 4}deg`,
              scale: `${0.94 + entrada * 0.06 + deriva * 0.03 - saida * 0.06}`,
              opacity: Math.min(entrada * 1.3, 1 - saida * 0.6),
              filter: `blur(${vel * 3}px)`,
            }}
          >
            <Img src={staticFile(f.src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: f.foco ?? "50% 30%" }} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Convite de Hawking para viajantes do tempo (28/06/2009) + carimbo "enviado depois"
// ---------------------------------------------------------------------------
export const ConviteHawking: React.FC<{ t0: number; carimboEm: number; x?: number }> = ({ t0, carimboEm, x = 69 }) => {
  const t = useAbs(t0);
  const frame = useCurrentFrame();
  const { durationInFrames, height } = useVideoConfig();
  const { u } = useFormato();
  const lt = t - t0;
  const p = interpolate(lt, [0.4, 1.4], [0, 1], { ...cl, easing: ease });
  const deriva = interpolate(frame, [0, durationInFrames], [0, 1]);
  const h = height * 0.76;
  const w = h * 0.72;
  const ouro = "#A9823A";
  const tinta = "#2A2218";
  const linha = (i: number) => interpolate(lt, [1.0 + i * 0.22, 1.5 + i * 0.22], [0, 1], cl);
  const L: React.FC<{ i: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ i, children, style }) => (
    <div style={{ opacity: linha(i), translate: `0 ${(1 - linha(i)) * 8}px`, ...style }}>{children}</div>
  );
  const ca = interpolate(t, [carimboEm, carimboEm + 0.22], [0, 1], { ...cl, easing: Easing.bezier(0.3, 1.4, 0.6, 1) });
  return (
    <div
      style={{
        position: "absolute",
        left: `${x}%`,
        top: "48%",
        width: w,
        height: h,
        translate: `-50% calc(-50% + ${(1 - p) * 60}px)`,
        transform: `perspective(1400px) rotateY(${(1 - p) * -28 + interpolate(deriva, [0, 1], [-3, 2])}deg) rotateZ(${interpolate(deriva, [0, 1], [-1.2, 0.4])}deg)`,
        opacity: p,
        background: "radial-gradient(ellipse at 50% 35%, #FBF6EA, #EDE2C8 90%)",
        boxShadow: "0 36px 90px rgba(0,0,0,0.8), 0 6px 18px rgba(0,0,0,0.5)",
        boxSizing: "border-box",
        padding: u(18),
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          border: `${u(3)}px solid ${ouro}`,
          outline: `${u(1)}px solid ${ouro}`,
          outlineOffset: u(-10),
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          gap: u(16),
          padding: `0 ${u(40)}px`,
          color: tinta,
        }}
      >
        <L i={0} style={{ fontFamily: fonteTitulo, fontWeight: 600, fontSize: u(25), letterSpacing: "0.16em", color: ouro }}>VOCÊ ESTÁ CORDIALMENTE CONVIDADO</L>
        <L i={1} style={{ fontFamily: fonteSuspense, fontStyle: "italic", fontSize: u(26) }}>para uma recepção aos</L>
        <L i={2} style={{ fontFamily: fonteTitulo, fontWeight: 600, fontSize: u(56), lineHeight: 1.25 }}>Viajantes<br />do Tempo</L>
        <L i={3} style={{ fontFamily: fonteSuspense, fontStyle: "italic", fontSize: u(25) }}>oferecida pelo Professor</L>
        <L i={4} style={{ fontFamily: fonteTitulo, fontWeight: 600, fontSize: u(36), letterSpacing: "0.06em" }}>Stephen Hawking</L>
        <L i={5} style={{ width: u(160), height: u(2), backgroundColor: ouro, margin: `${u(6)}px 0` }}>{null}</L>
        <L i={6} style={{ fontFamily: fonteLegenda, fontWeight: 500, fontSize: u(19), letterSpacing: "0.05em", lineHeight: 1.6 }}>
          Universidade de Cambridge · Gonville &amp; Caius College
          <br />
          52° 12′ 21″ N · 0° 7′ 4,7″ L
          <br />
          12h00 UT · 28 de junho de 2009
        </L>
        <L i={7} style={{ fontFamily: fonteSuspense, fontStyle: "italic", fontSize: u(21), color: ouro }}>Não é preciso confirmar presença</L>
        {/* carimbo */}
        <div
          style={{
            position: "absolute",
            right: u(-70),
            bottom: u(-46),
            rotate: "-13deg",
            scale: `${1.7 - ca * 0.7}`,
            opacity: ca * 0.88,
            border: `${u(5)}px solid #B3261E`,
            borderRadius: u(10),
            padding: `${u(8)}px ${u(18)}px`,
            color: "#B3261E",
            fontFamily: fonteLegenda,
            fontWeight: 700,
            fontSize: u(30),
            letterSpacing: "0.08em",
            lineHeight: 1.15,
            backgroundColor: "rgba(244,236,218,0.92)",
            boxShadow: "0 10px 30px rgba(0,0,0,0.45)",
          }}
        >
          ENVIADO DEPOIS
          <br />
          <span style={{ fontSize: u(21) }}>DA FESTA</span>
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Flecha do tempo: linha que se desenha da esquerda para a direita, com ponta
// ---------------------------------------------------------------------------
export const FlechaTempo: React.FC<{ t0: number; de: number; dur?: number; y?: number }> = ({ t0, de, dur = 0.9, y = 74 }) => {
  const t = useAbs(t0);
  const { width, height } = useVideoConfig();
  const { u } = useFormato();
  const p = interpolate(t, [de, de + dur], [0, 1], { ...cl, easing: Easing.bezier(0.65, 0, 0.35, 1) });
  const x0 = width * 0.26;
  const x1 = width * 0.74;
  const xe = x0 + (x1 - x0) * p;
  const c = cores.amarelo;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, overflow: "visible", filter: `drop-shadow(0 0 ${u(10)}px ${c}AA)` }}>
        <defs>
          <linearGradient id="flecha-g" x1="0" x2="1">
            <stop offset="0" stopColor={c} stopOpacity={0} />
            <stop offset="0.35" stopColor={c} stopOpacity={0.9} />
            <stop offset="1" stopColor={c} stopOpacity={1} />
          </linearGradient>
        </defs>
        {p > 0 ? (
          <g transform={`translate(0 ${(height * y) / 100})`}>
            <rect x={x0} y={-u(2)} width={Math.max(0, xe - x0)} height={u(4)} fill="url(#flecha-g)" />
            <path d={`M ${xe - u(26)} ${-u(16)} L ${xe + u(4)} 0 L ${xe - u(26)} ${u(16)}`} stroke={c} strokeWidth={u(4)} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={Math.min(1, p * 4)} />
          </g>
        ) : null}
      </svg>
    </AbsoluteFill>
  );
};

/** "Ninguém apareceu." — máquina de escrever centralizada (tela preta) */
export const DigitarCentro: React.FC<{ texto: string; cps?: number; tamanho?: number }> = ({ texto, cps = 16, tamanho = 76 }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const { u } = useFormato();
  const n = Math.min(texto.length, Math.floor((frame / fps) * cps));
  const digitando = n < texto.length;
  const cursor = digitando || Math.floor(frame / (fps * 0.45)) % 2 === 0;
  const op = interpolate(frame, [durationInFrames - 8, durationInFrames], [1, 0], cl);
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity: op, pointerEvents: "none" }}>
      <div style={{ fontFamily: fonteSuspense, fontStyle: "italic", fontWeight: 300, fontSize: u(tamanho), color: cores.branco, whiteSpace: "pre", textShadow: "0 2px 20px rgba(0,0,0,0.7)" }}>
        {texto.slice(0, n)}
        <span style={{ opacity: cursor ? 1 : 0, fontStyle: "normal" }}>|</span>
        <span style={{ visibility: "hidden" }}>{texto.slice(n)}</span>
      </div>
    </AbsoluteFill>
  );
};
