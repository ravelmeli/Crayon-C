# Procedural ambience beds per beat (room tone, crowd murmur, machines, birds, supermarket hum...), crossfaded.
import json, sys
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
SR = 48000
segs = json.load(open(sys.argv[1])); DUR = float(sys.argv[2]); out = sys.argv[3]
rng = np.random.default_rng(11)
N = int(DUR * SR)
def lp(x, f): return sosfilt(butter(2, f, 'low', fs=SR, output='sos'), x)
def bp(x, a, b): return sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x)
def hp(x, f): return sosfilt(butter(2, f, 'high', fs=SR, output='sos'), x)
def norm(x, db):
    r = np.sqrt(np.mean(x ** 2)) + 1e-9
    return x / r * 10 ** (db / 20)
t_all = np.arange(N) / SR
def brown(n):
    w = rng.standard_normal(n); b = np.cumsum(w); b -= lp(b, 5); return b
def ticks(n, period, freq=2500, dec=180, amp=1.0, jitter=0.0):
    x = np.zeros(n); t = 0.2
    while t < n / SR:
        i = int(t * SR); L = int(0.03 * SR)
        if i + L < n:
            tt = np.arange(L) / SR
            x[i:i + L] += amp * np.sin(2 * np.pi * freq * tt) * np.exp(-tt * dec)
        t += period * (1 + jitter * rng.uniform(-1, 1))
    return x
def chirps(n, rate):
    x = np.zeros(n); t = rng.uniform(0, 1)
    while t < n / SR:
        f0 = rng.uniform(2800, 4500); L = int(rng.uniform(0.06, 0.14) * SR); i = int(t * SR)
        if i + L < n:
            tt = np.arange(L) / SR
            fr = f0 + 1500 * np.sin(np.pi * tt / tt[-1]) * rng.choice([-1, 1])
            ph = 2 * np.pi * np.cumsum(fr) / SR
            x[i:i + L] += np.sin(ph) * np.sin(np.pi * tt / tt[-1])
            if rng.random() < 0.6:  # double chirp
                j = i + L + int(0.04 * SR)
                if j + L < n: x[j:j + L] += 0.8 * np.sin(ph) * np.sin(np.pi * tt / tt[-1])
        t += rng.exponential(1 / rate)
    return x
def murmur(n):
    base = bp(rng.standard_normal(n), 250, 1800)
    env = lp(np.abs(rng.standard_normal(n)), 3) * 4 + 0.4
    return base * env
def bed(kind, n):
    w = rng.standard_normal(n)
    if kind == 'room': return norm(lp(w, 300), -42) + norm(brown(n), -46)
    if kind == 'roomnight':
        hum = np.sin(2 * np.pi * 50 * t_all[:n]) + 0.4 * np.sin(2 * np.pi * 100 * t_all[:n])
        return norm(lp(w, 250), -44) + norm(hum, -46) + norm(ticks(n, 1.0, 3200, 260), -44)
    if kind == 'crowd': return norm(murmur(n), -33) + norm(lp(w, 400), -44)
    if kind == 'machine':
        hum = np.sin(2 * np.pi * 75 * t_all[:n]) * (1 + 0.3 * np.sin(2 * np.pi * 0.5 * t_all[:n]))
        clank = lp(ticks(n, 0.62, 400, 40), 1200)
        return norm(hum, -40) + norm(clank, -38) + norm(bp(w, 800, 3000), -46)
    if kind == 'birds': return norm(chirps(n, 1.6), -36) + norm(lp(w, 600) * (1 + 0.5 * np.sin(2 * np.pi * 0.15 * t_all[:n])), -42)
    if kind == 'nightout': return norm(hp(ticks(n, 0.09, 4600, 120, jitter=0.2) * (np.sin(2 * np.pi * 0.7 * t_all[:n]) > 0), 3000), -40) + norm(lp(w, 300), -46)
    if kind == 'super':
        hum = np.sin(2 * np.pi * 120 * t_all[:n]) + 0.3 * np.sin(2 * np.pi * 240 * t_all[:n])
        return norm(hum, -44) + norm(murmur(n), -42) + norm(ticks(n, 2.7, 1800, 30, jitter=0.4), -46)
    if kind == 'shop': return norm(murmur(n), -40) + norm(lp(w, 350), -45)
    if kind == 'track':
        dr = np.sin(2 * np.pi * (90 + 40 * np.sin(2 * np.pi * 0.3 * t_all[:n])) * t_all[:n])
        return norm(lp(dr + 0.3 * w, 900), -38) + norm(murmur(n), -38)
    if kind == 'hall': return norm(lp(w, 500), -44) + norm(murmur(n), -46)
    return norm(lp(w, 300), -46)
outbuf = np.zeros(N)
X = int(0.25 * SR)
for at, to, kind in segs:
    a = max(0, int(at / 30 * SR) - X // 2); b = min(N, int(to / 30 * SR) + X // 2)
    if b <= a: continue
    x = bed(kind, b - a)
    env = np.ones(b - a); k = min(X, (b - a) // 2)
    env[:k] = np.linspace(0, 1, k); env[-k:] = np.linspace(1, 0, k)
    outbuf[a:b] += x * env
st = np.stack([outbuf, outbuf * 0.96], 1)
wavfile.write(out, SR, (np.clip(st, -1, 1) * 32767).astype(np.int16))
print('ok ambience', len(segs))
