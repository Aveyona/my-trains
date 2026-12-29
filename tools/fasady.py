#!/usr/bin/env python3
"""My Trains: farby fasád podľa pohľadu z ulice. Zoznam {id budovy v OSM: [lon, lat, farba (null = nemeniť), skutočný druh budovy, ak ho mapa má zle (0 = nemeniť), výška po odkvap m, výška strechy m]} je v tools/fasady.json, farby sa zapisujú ručne po pozretí domu.
Použitie: python3 tools/fasady.py   (zapíše farby do dlaždíc assets/okraj; po prezretí okolia zvýš VER v src/okraj.js)
Farba steny v dlaždici: 32768 + r·1024 + g·32 + b (po 5 bitov, sRGB)."""
import collections, glob, json, math, os, sys
F = json.load(open('tools/fasady.json')); G = collections.defaultdict(list); ok = zle = 0
kod = lambda c: 32768 + (int(c[:2], 16) >> 3) * 1024 + (int(c[2:4], 16) >> 3) * 32 + (int(c[4:], 16) >> 3)
T = {}; Z = 11
def dl(lo, la): n = 2 ** Z; return int((lo + 180) / 360 * n), int((1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2 * n)
for i, (lo, la, c, *k) in F.items(): G[dl(lo, la)].append((lo, la, c, i, k))
for (x, y), L in sorted(G.items()):
    f = f'assets/okraj/{x}_{y}.json'
    if not os.path.exists(f): zle += len(L); continue
    d = json.load(open(f)); k = d.get('k', 1); b = d['b']; X, Y = d['o']; B = []
    for j in range(0, len(b), 10): X += b[j]; Y += b[j + 1]; B.append((X, Y, j))
    for lo, la, c, i, dr in L:
        V = sorted((math.hypot((p[0] / 1e6 - lo) * 73000, (p[1] / 1e6 - la) * 111200), p[2]) for p in B)[:2]; m, j = V[0]
        if m > 2 and (m > 11 or V[-1][0] < 1.8 * m): # stred vrcholov a stred plochy sa pri členitom dome líšia
            zle += 1; print('nenašla sa', i, round(m, 1)); continue
        b[j + 6] = kod(c) if c else b[j + 6]; ok += 1
        if dr and dr[0]: b[j + 2] = dr[0]; b[j + 3] = 0
        if len(dr) > 2: b[j + 4] = b[j + 4] or 2; b[j + 8], b[j + 9] = round(dr[1] * 10), round(dr[2] * 10) # výška podľa fotky, kde laser nič nenameral
    json.dump(d, open(f, 'w'), separators=(',', ':'))
print('fasád', ok, 'nenájdených', zle)
