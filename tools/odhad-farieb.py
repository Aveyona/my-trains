#!/usr/bin/env python3
"""My Trains: odhad farby fasády pri budovách, ktoré sa z ulice overiť nedali. Farba sa vyberie z overených budov rovnakého druhu v okolí
(tools/fasady.json), takže obec má svoje skutočné farby. Overené farby a farby z mapy ostávajú. Spúšťa sa po tools/fasady.py, dá sa opakovať.
Zápis v dlaždici: 98304 + r·1024 + g·32 + b (overená farba začína na 32768)."""
import glob, json, math, colorsys
import numpy as np
from scipy.spatial import cKDTree
SK = {1: 0, 3: 1, 11: 2, 4: 3, 5: 3, 10: 4}; DOSAH = [15000, 25000, 25000, 25000, 25000]; T = []; Z = [[] for _ in DOSAH]
for f in sorted(glob.glob('assets/okraj/*.json')):
    d = json.load(open(f)); b = d['b']; X, Y = d['o']; T.append((f, d, L := []))
    for j in range(0, len(b), 10):
        X += b[j]; Y += b[j + 1]; s = SK.get(b[j + 2])
        if s is None: continue
        x, y, w = X / 1e6 * 73200, Y / 1e6 * 111200, b[j + 6]
        if 32768 <= w < 65536: Z[s].append((x, y, w))
        elif w == 0 or w >= 65536: L.append((x, y, s, j))
S = [cKDTree([q[:2] for q in z]) for z in Z]; C = [np.array([[(q[2] >> 10 & 31), (q[2] >> 5 & 31), q[2] & 31] for q in z], float) + .5 for z in Z]; n = bez = 0
h32 = lambda *a: (lambda v: (v ^ v >> 15) * 2246822519 % 4294967296)(sum(int(q) * m for q, m in zip(a, (374761393, 668265263, 1274126177))) % 4294967296)
for f, d, L in T:
    b = d['b']; D = 0
    for x, y, s, j in L:
        K = min(14, len(Z[s])); m, i = S[s].query((x, y), K); ok = m < DOSAH[s]
        if ok.sum() < 4:
            if b[j + 6]: b[j + 6] = 0; D = 1
            bez += 1; continue
        m, i = m[ok], i[ok]; v = np.exp(-m / 1200) + 1e-3 / (1 + m / 5000); v /= v.sum()
        # bytové domy v jednej skupine mávajú rovnakú farbu
        q = h32(x // 70, y // 70, 7) if s == 1 else h32(x * 2, y * 2, 3); u = (q >> 3) % 9973 / 9973; k = min(len(v) - 1, int(np.searchsorted(np.cumsum(v), u)))
        c = C[s][i[k]] / 32; med = np.median(C[s][i], axis=0) / 32; a, sa, sv = colorsys.rgb_to_hsv(*c)
        # výrazná farba je zriedkavá: pri odhade sa priblíži k bežnej farbe obce
        t = min(.7, max(0, (sa - .28) * 1.6)); c = c * (1 - t) + med * t; c = np.clip(c * (0.965 + (q >> 9) % 71 / 1000), 0, .999)
        r = [int(o * 32) for o in c]; b[j + 6] = 98304 + r[0] * 1024 + r[1] * 32 + r[2]; n += 1; D = 1
    if D: json.dump(d, open(f, 'w'), separators=(',', ':'))
print('odhadnutých', n, 'bez overených v okolí', bez)
