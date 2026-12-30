#!/usr/bin/env python3
"""Miesta, kde má budova v assets/okraj stred do 9 m od koľaje (haly nad koľajou, domčeky odsunuté od trate): python3 -I tools/domy-pri-kolaji.py [mriežka v metroch], BLIZKO=6 zmení odstup
Vypíše šírku,dĺžku; blízke miesta spojí do jedného. Pri nich sa overujú stĺpy trolejí (tools/kontrola-stlpy.js)."""
import collections, glob, json, math, os, sys
K = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets'); KX = 111320 * math.cos(math.radians(48.7)) / 1e7; KY = 111320 / 1e7
m = int(([a for a in sys.argv[1:] if a.isdigit()] or ['200'])[0]); BL = float(os.environ.get('BLIZKO', 9)); G = collections.defaultdict(list)
for f in glob.glob(K + '/siet/*_*.json'):
    d = json.load(open(f))
    for e in d['e']:
        a = b = 0; o = None
        for k in range(0, len(e['p']), 2):
            a += e['p'][k]; b += e['p'][k + 1]; p = (a * KX, b * KY)
            if o:
                n = int(math.dist(o, p) / 20) + 1
                for t in range(n + 1): G[int((o[0] + (p[0] - o[0]) * t / n) // 25), int((o[1] + (p[1] - o[1]) * t / n) // 25)].append((o, p))
            o = p
def blizko(x, z):
    for i in (-1, 0, 1):
        for j in (-1, 0, 1):
            for a, b in G.get((int(x // 25) + i, int(z // 25) + j), ()):
                dx, dz = b[0] - a[0], b[1] - a[1]; t = max(0, min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz or 1)))
                if math.hypot(a[0] + dx * t - x, a[1] + dz * t - z) < BL: return True
    return False
V = {}
for f in glob.glob(K + '/okraj/*_*.json'):
    d = json.load(open(f)); kr = 10 if d['v'] == 3 else 8; u = v = 0; B = d['b']
    for i in range(0, len(B) - kr + 1, kr):
        u += B[i]; v += B[i + 1]
        lo, la = (d['o'][0] + u) * 10, (d['o'][1] + v) * 10; x, z = lo * KX, la * KY
        if blizko(x, z): V.setdefault((int(x // m), int(z // m)), f'{la/1e7:.6f},{lo/1e7:.6f}')
print('\n'.join(V.values()))
