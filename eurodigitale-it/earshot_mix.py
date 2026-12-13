# SFX + ambience from earshot-rendered sounds (sfx_earshot/), replacing the synthesized ones.
# usage: python3 earshot_mix.py out/sfx.json out/amb.json DUR out/sfx.wav out/amb.wav
import json, sys
import numpy as np
import soundfile as sf
import soxr
SR = 48000
LIB = '../parmalat-v6-it/sfx_earshot/'
def load(name):
    x, sr = sf.read(LIB + name, always_2d=True)
    x = x.mean(1) if x.shape[1] > 1 else x[:, 0]
    if sr != SR: x = soxr.resample(x, sr, SR)
    return x.astype(np.float64)
db = lambda d: 10 ** (d / 20)
# user SFX scheme (no whoosh); gains in dB relative to the earshot render (~-14..-19 LUFS)
GAIN = {'click': -12, 'impact': -2, 'pop': -7, 'ping': -6, 'sparkle': -6, 'notification': -4, 'paper': -4, 'stamp': -3}
TAKES = {k: [load(f'{k}_{i}.wav') for i in (1, 2, 3)] for k in GAIN}
ev = json.load(open(sys.argv[1])); segs = json.load(open(sys.argv[2])); DUR = float(sys.argv[3])
N = int(DUR * SR)
sfx = np.zeros(N); rr = {}
for fr, kind in ev:
    kind = {'whoosh': None, 'click_hard': 'click'}.get(kind, kind)
    if kind not in TAKES: continue
    k = rr.get(kind, 0); rr[kind] = k + 1
    x = TAKES[kind][k % 3] * db(GAIN[kind])
    s = int(fr / 30 * SR)
    if kind == 'ping': x = x[: int(1.2 * SR)] * np.linspace(1, 0, min(len(x), int(1.2 * SR))) ** 0.5
    e = min(N, s + len(x)); sfx[s:e] += x[: e - s]
# ambience beds: layers of seamless loops per kind
LAY = {  # Dec 2026: user found background sounds a bit too loud -> every bed >= ~22 dB under the VO
    'room': [('amb_room', -17)],
    'roomnight': [('amb_room', -17), ('amb_fridge', -21), ('amb_clock', -21)],
    'crowd': [('amb_cafe', -12)],
    'machine': [('amb_factory', -13)],
    'birds': [('amb_forest', -10)],
    'nightout': [('amb_crickets', -12)],
    'super': [('amb_cafe', -18), ('amb_fridge', -17)],
    'shop': [('amb_cafe', -14)],
    'track': [('amb_street', -13), ('amb_cafe', -19)],
    'hall': [('amb_room', -16), ('amb_cafe', -22)],
}
LOOPS = {n: load(n + '.wav') for n in {l for v in LAY.values() for l, _ in v}}
def loop(name, a, n):
    x = LOOPS[name]; idx = (np.arange(n) + a) % len(x); return x[idx]
amb = np.zeros(N); X = int(0.3 * SR)
for at, to, kind in segs:
    a = max(0, int(at / 30 * SR) - X // 2); b = min(N, int(to / 30 * SR) + X // 2)
    if b <= a: continue
    x = sum(loop(nm, a, b - a) * db(g) for nm, g in LAY.get(kind, LAY['room']))
    env = np.ones(b - a); k = min(X, (b - a) // 2); env[:k] = np.linspace(0, 1, k); env[-k:] = np.linspace(1, 0, k)
    amb[a:b] += x * env
for path, x in ((sys.argv[4], sfx), (sys.argv[5], amb)):
    sf.write(path, np.clip(np.stack([x, x], 1), -1, 1), SR, subtype='PCM_16')
print('ok', len(ev), 'sfx,', len(segs), 'ambience segments')
