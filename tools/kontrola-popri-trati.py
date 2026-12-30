#!/usr/bin/env python3
"""Kontrola návestidiel, značiek a riadiacich prvkov popri celej trati naraz, bez prehliadača: python3 -I tools/kontrola-popri-trati.py [výstup.json]
Číta assets/siet a rovnako ako hra (src/world.js, src/znacky.js) určí, kde prvok stojí. Vypíše počty a prvé miesta:
návestidlo v prejazdnom profile susednej koľaje, dve rovnaké na jednom mieste, značka v návestidle, vchodové návestidlo bez predzvesti."""
import bisect, collections, glob, json, math, os, re, sys
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'siet'); E, S, Z, X = {}, [], [], []
for f in glob.glob(D + '/*_*.json'):
    d = json.load(open(f))
    for i, e in enumerate(d['e']): E[d['g'] + i] = e
    S += d['sg']; Z += d.get('zn', []); X += d['x']
KX = 111320 * math.cos(math.radians(48.7)) / 1e7; KY = 111320 / 1e7; G = {}
for i, e in E.items():
    a = b = 0; P = []
    for k in range(0, len(e['p']), 2): a += e['p'][k]; b += e['p'][k + 1]; P.append((a * KX, -b * KY, b))
    s = [0.0]
    for u, v in zip(P, P[1:]): s.append(s[-1] + math.dist(u[:2], v[:2]))
    G[i] = (P, s)
grid = collections.defaultdict(set)
for i, (P, s) in G.items():
    for k in range(1, len(P)):
        a, b = P[k - 1], P[k]; n = int(math.dist(a[:2], b[:2]) / 10) + 1
        for t in range(n + 1): grid[int((a[0] + (b[0] - a[0]) * t / n) // 20), int((a[1] + (b[1] - a[1]) * t / n) // 20)].add((i, k))
def at(i, f):
    P, s = G[i]; q = max(0, min(1, f)) * s[-1]; k = max(1, min(len(P) - 1, bisect.bisect_left(s, q))); a, b = P[k - 1], P[k]; L = s[k] - s[k - 1] or 1; t = (q - s[k - 1]) / L
    return a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, (b[0] - a[0]) / L, (b[1] - a[1]) / L
def near(x, z):
    c = (int(x // 20), int(z // 20)); m = 9.0
    for u in (-1, 0, 1):
        for v in (-1, 0, 1):
            for i, k in grid.get((c[0] + u, c[1] + v), ()):
                a, b = G[i][0][k - 1], G[i][0][k]; dx, dz = b[0] - a[0], b[1] - a[1]; L = dx * dx + dz * dz or 1; t = max(0, min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / L)); m = min(m, math.hypot(a[0] + dx * t - x, a[1] + dz * t - z))
    return m
ll = lambda x, z: '%.5f,%.5f' % (-z / KY / 1e7, x / KX / 1e7)
ODST = (2.36, 2.1, 2.7, 3.1, 3.6, 4.2, -2.36, -2.7, -3.2); zle = collections.defaultdict(list); N = []; po = collections.Counter()
for g in S:
    x, z, tx, tz = at(g[0], g[1] / 1e5); fx, fz = tx * g[2], tz * g[2]; po[g[3] + ('t' if g[4] else '')] += 1
    M = [(o, near(x - fz * o, z + fx * o)) for o in ODST]; o = next((o for o, m in M if m > 2), None)
    if o is None: zle['tesne medzi koľajami'].append((ll(x, z), g[5], round(max(m for _, m in M), 2)))
    if o is not None and o < 0: po['vľavo'] += 1
    o = o or 2.36; N.append((x - fz * o, z + fx * o, fx, fz, g))
Q = collections.defaultdict(list)
for n in N: Q[int(n[0] // 10), int(n[1] // 10)].append(n)
okolo = lambda x, z: (n for u in (-1, 0, 1) for v in (-1, 0, 1) for n in Q.get((int(x // 10) + u, int(z // 10) + v), ()))
for n in N:
    for m in okolo(n[0], n[1]):
        if m is n or id(m) < id(n): continue
        if math.hypot(m[0] - n[0], m[1] - n[1]) < 0.7: zle['dve návestidlá v sebe, ' + ('rovnaký smer' if m[2] * n[2] + m[3] * n[3] > 0 else 'chrbtom k sebe') + (', tá istá koľaj' if m[4][0] == n[4][0] else ', iná koľaj')].append((ll(n[0], n[1]), n[4][3:], m[4][3:]))
for q in Z:
    x, z, tx, tz = at(q[0], q[1] / 1e5); fx, fz = tx * q[2], tz * q[2]; o = 2.75 if q[3] == 's' else 2.45
    for s in (1, -1):
        if near(x - fz * o * s, z + fx * o * s) >= o - 0.2: break
    else: zle['značka sa nezmestí'].append((ll(x, z), q[3], q[4])); continue
    a, b = x - fz * o * s, z + fx * o * s
    for m in okolo(a, b):
        if math.hypot(m[0] - a, m[1] - b) < 1.2: zle['značka v návestidle'].append((ll(a, b), q[3], q[4], m[4][5])); break
print('návestidlá', len(S), dict(po), '| značky', len(Z), dict(collections.Counter(q[3] for q in Z)), '| priecestia', len(X))
for k, v in zle.items(): print(k, len(v), v[:8])
if len(sys.argv) > 1: json.dump(zle, open(sys.argv[1], 'w'), ensure_ascii=False, indent=0)
