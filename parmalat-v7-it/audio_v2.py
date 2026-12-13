"""Procedural music bed + SFX for the v2 Shorts (all synthesized here, royalty-free).
usage: audio_v2.py sfx.json duration_s out_music.wav out_sfx.wav [seed]
"""
import json, sys, wave
import numpy as np

SR = 48000
rng = np.random.default_rng(int(sys.argv[5]) if len(sys.argv) > 5 else 7)
sfx_events = json.load(open(sys.argv[1]))
DUR = float(sys.argv[2])
N = int(DUR * SR) + SR


def env(n, a=0.005, d=0.3, s=0.0, r=0.0):
    t = np.arange(n) / SR
    e = np.minimum(1, t / max(a, 1e-4))
    e *= np.exp(-np.maximum(0, t - a) / max(d, 1e-4)) * (1 - s) + s
    return e


def tone(f, n, harm=(1, 0.5, 0.25), detune=0.0):
    t = np.arange(n) / SR
    out = np.zeros(n)
    for k, h in enumerate(harm, 1):
        out += h * np.sin(2 * np.pi * f * k * t * (1 + detune * (k - 1)))
    return out


def lp(x, a):  # one-pole lowpass, a in (0,1): smaller = darker
    y = np.empty_like(x)
    acc = 0.0
    for i in range(len(x)):
        acc += a * (x[i] - acc)
        y[i] = acc
    return y


def hp(x, a):
    return x - lp(x, a)


# ---------------- music: warm lo-fi bed, 92 BPM, Cmaj7 - Am7 - Fmaj7 - G7 ----------------
bpm = 92
beat = 60 / (bpm_override if 'bpm_override' in globals() else bpm)
bar = 4 * beat
midi = lambda m: 440 * 2 ** ((m - 69) / 12)
import os
MOOD = os.environ.get('MOOD', 'warm')
if MOOD == 'tense':  # Am - F - Dm - E (minor, suspense)
    chords = [[45, 52, 57, 60, 64], [41, 48, 53, 57, 60], [38, 50, 53, 57, 62], [40, 52, 56, 59, 64]]
    bass = [33, 29, 26, 28]
    bpm_override = 84
else:
    chords = [[48, 55, 59, 64, 67], [45, 52, 55, 60, 64], [41, 48, 52, 57, 64], [43, 50, 53, 59, 62]]
    bass = [36, 33, 29, 31]
    bpm_override = 92
music = np.zeros(N)
nbars = int(DUR / bar) + 2
for b in range(nbars):
    ch = chords[b % 4]
    t0 = int(b * bar * SR)
    # electric-piano-ish chord stabs on beats 1 and 3 (+ an anticipation)
    for off, vel in ((0, 0.9), (2, 0.7), (3.5, 0.45)):
        s = t0 + int(off * beat * SR)
        n = int(1.6 * beat * SR)
        if s + n > N:
            continue
        for m in ch:
            music[s:s + n] += 0.05 * vel * tone(midi(m), n, (1, 0.35, 0.12, 0.05), 0.0008) * env(n, 0.008, 0.9)
    # bass
    for off in (0, 2.5):
        s = t0 + int(off * beat * SR)
        n = int(1.4 * beat * SR)
        if s + n > N:
            continue
        music[s:s + n] += 0.16 * tone(midi(bass[b % 4]), n, (1, 0.3)) * env(n, 0.01, 0.5)
    # soft kick on 1 and 3, brushed hat on 8ths
    for k in range(4):
        s = t0 + int(k * beat * SR)
        if k in (0, 2):
            n = int(0.25 * SR)
            if s + n <= N:
                t = np.arange(n) / SR
                music[s:s + n] += 0.35 * np.sin(2 * np.pi * (50 + 70 * np.exp(-t * 30)) * t) * np.exp(-t * 14)
        for h in (0, 0.5):
            s2 = s + int(h * beat * SR)
            n = int(0.06 * SR)
            if s2 + n <= N:
                music[s2:s2 + n] += 0.025 * rng.standard_normal(n) * env(n, 0.001, 0.02)
# melody: gentle pentatonic motif every 2 bars
pent = [69, 72, 74, 76, 79] if MOOD == 'tense' else [72, 74, 76, 79, 81]
for b in range(0, nbars, 2):
    t0 = int(b * bar * SR)
    for k in range(5):
        s = t0 + int((k * 0.75 + 0.5) * beat * SR)
        n = int(0.9 * beat * SR)
        if s + n > N:
            continue
        m = pent[(b // 2 + k * 2) % 5]
        music[s:s + n] += 0.035 * tone(midi(m), n, (1, 0.2)) * env(n, 0.004, 0.35)
music = lp(music, 0.35)
music *= np.minimum(1, np.arange(N) / (1.5 * SR))  # fade in
fo = int(2.5 * SR)
music[int(DUR * SR) - fo:int(DUR * SR)] *= np.linspace(1, 0, fo)
music[int(DUR * SR):] = 0
music /= np.max(np.abs(music)) + 1e-9
music *= 0.5

# ---------------- SFX library ----------------
def whoosh():
    n = int(0.38 * SR)
    noise = rng.standard_normal(n)
    t = np.linspace(0, 1, n)
    out = np.zeros(n)
    acc = 0.0
    for i in range(n):  # sweeping lowpass
        a = 0.02 + 0.25 * np.sin(np.pi * t[i]) ** 2
        acc += a * (noise[i] - acc)
        out[i] = acc
    return 0.6 * out * np.sin(np.pi * t) ** 1.5


def pop():
    n = int(0.12 * SR)
    t = np.arange(n) / SR
    return 0.5 * np.sin(2 * np.pi * (900 - 2500 * t) * t) * np.exp(-t * 40)


def click():
    n = int(0.03 * SR)
    return 0.5 * hp(rng.standard_normal(n), 0.3) * env(n, 0.0005, 0.006)


def tick():
    n = int(0.025 * SR)
    t = np.arange(n) / SR
    return 0.22 * np.sin(2 * np.pi * 2400 * t) * np.exp(-t * 300)


def ching():
    n = int(0.9 * SR)
    t = np.arange(n) / SR
    s = 0.25 * (np.sin(2 * np.pi * 1568 * t) + 0.6 * np.sin(2 * np.pi * 2093 * t) + 0.3 * np.sin(2 * np.pi * 3136 * t)) * np.exp(-t * 5)
    s[: int(0.04 * SR)] += 0.3 * rng.standard_normal(int(0.04 * SR)) * np.exp(-np.arange(int(0.04 * SR)) / SR * 80)
    return s


def thud():
    n = int(0.35 * SR)
    t = np.arange(n) / SR
    return 0.8 * np.sin(2 * np.pi * (60 + 90 * np.exp(-t * 25)) * t) * np.exp(-t * 10) + 0.15 * lp(rng.standard_normal(n), 0.1) * np.exp(-t * 20)


def stamp():
    return thud() * 0.9 + np.concatenate([click() * 1.5, np.zeros(int(0.35 * SR) - int(0.03 * SR))])


def typ():
    n = int(0.04 * SR)
    return 0.18 * hp(rng.standard_normal(n), 0.5) * env(n, 0.0003, 0.008) * rng.uniform(0.6, 1.0)


def pin():
    return 0.7 * pop() + np.concatenate([0.4 * click(), np.zeros(int(0.12 * SR) - int(0.03 * SR))])


def swell():
    n = int(0.8 * SR)
    t = np.linspace(0, 1, n)
    return 0.12 * lp(rng.standard_normal(n), 0.03) * t ** 2


def rumble():
    n = int(3.0 * SR)
    t = np.arange(n) / SR
    return 0.35 * lp(rng.standard_normal(n), 0.01) * np.minimum(1, t / 0.5) * np.exp(-np.maximum(0, t - 2.4) * 4)


def whoosh_short():
    n = int(0.28 * SR)
    noise = rng.standard_normal(n)
    t = np.linspace(0, 1, n)
    out = np.zeros(n); acc = 0.0
    for i in range(n):
        a = 0.03 + 0.35 * np.sin(np.pi * t[i]) ** 2
        acc += a * (noise[i] - acc); out[i] = acc
    return 0.9 * out * np.sin(np.pi * t) ** 1.2


def click_soft():
    n = int(0.05 * SR)
    t = np.arange(n) / SR
    return 0.5 * np.sin(2 * np.pi * 1800 * t) * np.exp(-t * 160) + 0.15 * lp(rng.standard_normal(n), 0.4) * np.exp(-t * 300)


def impact_bass():
    n = int(1.4 * SR)
    t = np.arange(n) / SR
    body = np.sin(2 * np.pi * (38 + 70 * np.exp(-t * 12)) * t) * np.exp(-t * 3.2)
    hit = lp(rng.standard_normal(n), 0.08) * np.exp(-t * 18)
    return 0.95 * body + 0.35 * hit


def ping():
    n = int(0.7 * SR)
    t = np.arange(n) / SR
    return 0.4 * (np.sin(2 * np.pi * 1760 * t) + 0.35 * np.sin(2 * np.pi * 3520 * t)) * np.exp(-t * 6)


def sparkle():
    n = int(0.9 * SR)
    out = np.zeros(n)
    for k, f in enumerate([2093, 2637, 3136, 3951, 4699]):
        s = int(k * 0.06 * SR); m = n - s
        tt = np.arange(m) / SR
        out[s:] += 0.16 * np.sin(2 * np.pi * f * tt) * np.exp(-tt * 7)
    return out


def notification():
    n = int(0.55 * SR)
    out = np.zeros(n)
    for k, f in enumerate([1318, 1976]):
        s = int(k * 0.12 * SR); m = n - s
        tt = np.arange(m) / SR
        out[s:] += 0.45 * (np.sin(2 * np.pi * f * tt) + 0.2 * np.sin(2 * np.pi * 2 * f * tt)) * np.exp(-tt * 9)
    return out


LIB = {'whoosh': whoosh_short, 'click': click_soft, 'impact': impact_bass, 'ping': ping, 'sparkle': sparkle, 'notification': notification, 'whoosh_long': whoosh, 'pop': pop, 'click_hard': click, 'tick': tick, 'ching': ching, 'thud': thud, 'stamp': stamp, 'type': typ, 'pin': pin, 'swell': swell, 'rumble': rumble}
GAIN = {'whoosh': 0.40, 'click': 0.25, 'impact': 0.9, 'ping': 0.5, 'sparkle': 0.55, 'notification': 0.6, 'whoosh_long': 0.5, 'pop': 0.6, 'click_hard': 0.7, 'tick': 0.5, 'ching': 0.6, 'thud': 0.8, 'stamp': 0.9, 'type': 0.8, 'pin': 0.6, 'swell': 0.6, 'rumble': 0.7}
sfx = np.zeros(N)
for fr, kind in sfx_events:
    s = int(fr / 30 * SR) - (int(0.12 * SR) if kind == 'whoosh' else 0)
    x = LIB[kind]() * GAIN[kind]
    s = max(0, s)
    e = min(N, s + len(x))
    sfx[s:e] += x[: e - s]
sfx = np.clip(sfx, -1, 1)


def write(path, x):
    x = np.clip(x[: int(DUR * SR)], -1, 1)
    st = np.stack([x, x], 1)
    with wave.open(path, 'wb') as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((st * 32767).astype(np.int16).tobytes())


write(sys.argv[3], music)
write(sys.argv[4], sfx)
print('ok', len(sfx_events), 'sfx')
