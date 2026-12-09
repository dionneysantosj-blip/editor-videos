"""
Gera a biblioteca de SFX do kit por síntese (100% original, sem direitos autorais).
Saída: public/sfx/*.wav (48 kHz, estéreo).  Uso: python3 scripts/gerar_sfx.py
"""
import numpy as np, wave, os, sys

SR = 48000
OUT = os.path.join(os.path.dirname(__file__), "..", "public", "sfx")
rng = np.random.default_rng(7)

def t(d): return np.linspace(0, d, int(SR * d), endpoint=False)

def env(n, a, r, shape=2.0):
    e = np.ones(n); na, nr = int(a * SR), int(r * SR)
    if na: e[:na] = np.linspace(0, 1, na) ** shape
    if nr: e[-nr:] *= np.linspace(1, 0, nr) ** shape
    return e

def lp(x, fc):
    """passa-baixa de 1 polo com corte variável (fc pode ser array)."""
    fc = np.broadcast_to(fc, x.shape)
    a = np.exp(-2 * np.pi * fc / SR); y = np.zeros_like(x); s = 0.0
    for i in range(len(x)): s = (1 - a[i]) * x[i] + a[i] * s; y[i] = s
    return y

def lp3(x, fc):
    return lp(lp(lp(x, fc), fc), fc)

def hp(x, fc): return x - lp(x, fc)

def bp(x, lo, hi): return hp(lp(x, hi), lo)

def noise(n): return rng.standard_normal(n)

def reverb(x, wet=0.3, tempo=1.2):
    ir_n = int(SR * tempo); ir = noise(ir_n) * np.exp(-np.linspace(0, 7, ir_n)); ir = lp3(ir, 3500)
    m = len(x) + ir_n
    nfft = 1 << (m - 1).bit_length()
    y = np.fft.irfft(np.fft.rfft(x, nfft) * np.fft.rfft(ir, nfft), nfft)[:m] * 0.04
    out = np.concatenate([x, np.zeros(ir_n)]) * (1 - wet) + y * wet
    return out

def stereo(x, width=0.25):
    d = int(SR * 0.011); r = np.concatenate([np.zeros(d), x])[: len(x)]
    return np.stack([x * (1 - width) + r * width, r * (1 - width) + x * width], 1)

def save(name, x, peak_db=-1.0):
    if x.ndim == 1: x = stereo(x)
    x = x / (np.max(np.abs(x)) + 1e-9) * 10 ** (peak_db / 20)
    with wave.open(os.path.join(OUT, name + ".wav"), "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((x * 32767).astype(np.int16).tobytes())
    print("ok", name, f"{len(x)/SR:.2f}s")

def whoosh(d=0.9, lo=300, hi=5000, peak=0.6):
    n = int(SR * d); x = noise(n); tt = np.linspace(0, 1, n)
    fc = lo + (hi - lo) * np.exp(-((tt - peak) ** 2) / 0.04)
    y = lp3(x, fc) * np.exp(-((tt - peak) ** 2) / 0.05)
    return reverb(y, 0.2, 0.6)

def impacto(d=2.5):
    tt = t(d); f = 55 * np.exp(-tt * 3) + 32
    sub = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 1.6)
    burst = lp3(noise(len(tt)), 1800) * np.exp(-tt * 22) * 0.9
    thump = np.sin(2 * np.pi * 90 * tt) * np.exp(-tt * 12)
    return reverb(sub * 1.2 + burst + thump * 0.6, 0.35, 2.0)

def riser(d=3.0):
    tt = t(d); prog = (tt / d) ** 2
    x = bp(noise(len(tt)), 200, 9000)
    x = lp(x, 400 + 9000 * prog) * prog
    tone = np.sin(2 * np.pi * np.cumsum(180 + 900 * prog) / SR) * prog * 0.25
    y = (x + tone) * env(len(tt), 0, 0.03)
    return y

def subdrop(d=2.0):
    tt = t(d); f = 120 * np.exp(-tt * 2.2) + 28
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(tt), 0.01, 1.2, 1.5)

def glitch(d=0.45):
    n = int(SR * d); x = np.zeros(n); i = 0
    while i < n:
        seg = int(SR * rng.uniform(0.008, 0.04)); kind = rng.integers(3)
        s = noise(seg) if kind == 0 else np.sign(np.sin(2 * np.pi * rng.uniform(200, 2500) * t(seg / SR)))
        k = min(len(s), n - i); x[i:i + k] = s[:k] * rng.uniform(0.3, 1); i += seg + int(SR * rng.uniform(0, 0.02))
    return hp(x, 150) * env(n, 0.002, 0.05)

def tique(d=0.08):
    tt = t(d); return (np.sin(2 * np.pi * 2400 * tt) + 0.5 * noise(len(tt))) * np.exp(-tt * 90)

def tecla(d=0.06):
    tt = t(d); return hp(noise(len(tt)), 1500) * np.exp(-tt * 140) + np.sin(2 * np.pi * 900 * tt) * np.exp(-tt * 200) * 0.4

def flash_som(d=0.9):
    tt = t(d); x = lp3(hp(noise(len(tt)), 1200), 7000) * np.exp(-tt * 9)
    shimmer = sum(np.sin(2 * np.pi * f * tt) for f in (1318.5, 1760, 2637)) * np.exp(-tt * 5) * 0.12
    return reverb(x * 0.5 + shimmer, 0.3, 0.9)

def braam(d=4.0):
    tt = t(d); y = np.zeros_like(tt)
    for f, a in ((55, 1), (82.4, 0.6), (110, 0.5), (164.8, 0.3)):
        saw = 2 * ((f * tt + rng.random()) % 1) - 1
        y += a * saw
    y = lp(y, 300 + 1500 * np.exp(-tt * 1.2)) * env(len(tt), 0.04, 2.0, 1.5)
    return reverb(y, 0.4, 2.5)

def drone(d=60.0):
    """trilha ambiente grave (loopável): pad em Ré menor, respiração lenta."""
    tt = t(d); y = np.zeros_like(tt)
    for f, a in ((36.71, 1.0), (73.42, 0.6), (110.0, 0.35), (146.83, 0.22), (174.61, 0.15), (220.0, 0.1)):
        lfo = 1 + 0.004 * np.sin(2 * np.pi * rng.uniform(0.03, 0.08) * tt + rng.random() * 6)
        y += a * np.sin(2 * np.pi * np.cumsum(f * lfo) / SR)
    resp = 0.75 + 0.25 * np.sin(2 * np.pi * tt / 16)
    ar = lp(noise(len(tt)), 600) * 0.15
    y = (y * resp + ar)
    fade = int(SR * 4); y[:fade] *= np.linspace(0, 1, fade); y[-fade:] *= np.linspace(1, 0, fade)
    return y

# ---------- versões suaves (transições discretas, sem chiado) ----------
def whoosh_suave(d=1.4):
    """sopro de ar macio: só graves/médios, ataque lento, cauda com reverb."""
    n = int(SR * d); tt = np.linspace(0, 1, n)
    fc = 180 + 1400 * np.exp(-((tt - 0.55) ** 2) / 0.05)
    y = lp3(noise(n), fc) * np.exp(-((tt - 0.55) ** 2) / 0.07)
    return reverb(hp(y, 60), 0.35, 1.2)

def flash_suave(d=1.6):
    """brilho etéreo: acorde de senos com ataque lento, sem ruído."""
    tt = t(d); e = env(len(tt), 0.18, 1.2, 1.6)
    y = sum(a * np.sin(2 * np.pi * f * tt) for f, a in ((659.3, 0.5), (987.8, 0.35), (1318.5, 0.2)))
    return reverb(lp(y * e, 2500), 0.45, 1.6)

def glitch_suave(d=0.3):
    return lp3(glitch(d), 2500) * env(int(SR * d), 0.01, 0.12)

def impacto_suave(d=2.5):
    tt = t(d); f = 50 * np.exp(-tt * 3) + 30
    sub = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(tt), 0.02, 2.2, 1.5)
    return reverb(sub, 0.3, 1.8)

def revelar(d=1.6):
    """entrada de texto: inchaço grave + ar filtrado + brilho leve (pico ~0,3 s)."""
    tt = t(d); e = np.minimum(1, tt / 0.3) ** 2 * np.exp(-np.maximum(0, tt - 0.3) * 3)
    sub = np.sin(2 * np.pi * np.cumsum(70 * np.exp(-tt * 1.5) + 45) / SR)
    ar = lp3(noise(len(tt)), 900) * 0.5
    bri = sum(np.sin(2 * np.pi * f * tt) for f in (880, 1320)) * 0.06
    return reverb((sub + ar + bri) * e, 0.4, 1.4)

def clique_macio(d=0.05):
    tt = t(d)
    return lp(np.sin(2 * np.pi * 1700 * tt) * np.exp(-tt * 160) + noise(len(tt)) * np.exp(-tt * 300) * 0.4, 4000)

def contagem(dur=1.2, n=26):
    """ticks de contador acompanhando a desaceleração do número (easing out) + nota final."""
    tot = dur + 1.2; y = np.zeros(int(SR * tot)); c = clique_macio()
    for k in range(1, n + 1):
        x = 1 - (1 - k / n) ** (1 / 4.5)            # inverso de p = 1-(1-x)^4.5
        i = int(x * dur * SR); a = 0.45 + 0.55 * (1 - k / n)
        y[i:i + len(c)] += c * a
    i = int(dur * SR); tt = t(tot - dur)
    y[i:] += sum(np.sin(2 * np.pi * f * tt) for f in (1046.5, 1568)) * np.exp(-tt * 4) * 0.35
    return reverb(y, 0.2, 0.8)

def suaves():
    save("whoosh-suave", whoosh_suave(), -3)
    save("flash-suave", flash_suave(), -3)
    save("glitch-suave", glitch_suave(), -3)
    save("impacto-suave", impacto_suave(), -1)
    save("revelar", revelar(), -2)
    for d in (0.9, 1.2, 1.3):
        save(f"contagem-{int(d*10):02d}", contagem(d), -4)

if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    if "suaves" in sys.argv:
        suaves(); sys.exit()
    save("whoosh", whoosh())
    save("whoosh-curto", whoosh(0.45, 600, 8000, 0.5))
    save("whoosh-longo", whoosh(1.8, 200, 4000, 0.65))
    save("impacto", impacto())
    save("subdrop", subdrop())
    save("riser", riser())
    save("riser-curto", riser(1.5))
    save("glitch", glitch())
    save("tique", tique(), -6)
    save("tecla", tecla(), -8)
    save("flash", flash_som())
    save("braam", braam())
    save("drone-trilha", drone(), -6)
