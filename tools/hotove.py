#!/usr/bin/env python3
"""My Trains: označí úsek trate, pri ktorom sú budovy podľa skutočnosti (v Map editore je modrý).
Použitie: python3 tools/hotove.py "Liptovská Teplá" "Ružomberok"   (úsek sa pridá do src/hotove.json, rovnaký sa nahradí)"""
import collections, heapq, json, math, sys
A, B = sys.argv[1:3]; ix = json.load(open('assets/siet/index.json')); ST = {s[0]: s for s in ix['st']}; E = []
m = lambda p, q: math.hypot((p[0] - q[0]) / 1e7 * 73200, (p[1] - q[1]) / 1e7 * 111200); a, b = [tuple(ST[n][1:3]) for n in (A, B)]; lo, hi = [f(a[1], b[1]) for f in (min, max)]; lx, hx = [f(a[0], b[0]) for f in (min, max)]
for nm, *_ in ix['c']:
    c = json.load(open(f'assets/siet/{nm}.json'))
    for e in c['e']:
        x = y = 0; p = []
        for k in range(0, len(e['p']), 2): x += e['p'][k]; y += e['p'][k + 1]; p.append((x, y))
        if any(lx - 8e5 < q[0] < hx + 8e5 and lo - 6e5 < q[1] < hi + 6e5 for q in p): E.append(p)
kl = lambda p: (round(p[0] / 60), round(p[1] / 40)); G = collections.defaultdict(list)
for i, p in enumerate(E): l = sum(m(q, r) for q, r in zip(p, p[1:])); G[kl(p[0])].append((kl(p[-1]), l, i, 1)); G[kl(p[-1])].append((kl(p[0]), l, i, 0))
bl = lambda s: kl(min((q for p in E for q in (p[0], p[-1])), key=lambda q: m(q, s))); s, t = bl(a), bl(b); D, Q, Z = {s: 0}, [(0, s)], {}
while Q:
    d, n = heapq.heappop(Q)
    if n == t: break
    if d > D[n]: continue
    for q, l, i, f in G[n]:
        if d + l < D.get(q, 1e18): D[q] = d + l; Z[q] = (n, i, f); heapq.heappush(Q, (d + l, q))
P = []
while t != s: n, i, f = Z[t]; p = E[i] if f else E[i][::-1]; P = p + P; t = n
O = [P[0]]
for p in P:
    if m(O[-1], p) > 60: O.append(p)
from shapely.geometry import LineString # menej bodov, odchýlka do 8 m
O = [(round(x / 73200 * 1e7), round(y / 111200 * 1e7)) for x, y in LineString([(p[0] / 1e7 * 73200, p[1] / 1e7 * 111200) for p in O]).simplify(8).coords]
F = 'src/hotove.json'
try: H = json.load(open(F))
except OSError: H = []
H = [h for h in H if {h['od'], h['do']} != {A, B}] + [{'od': A, 'do': B, 'k': [[*a], [*b]], 'p': [round(v / 1e7, 5) for q in O for v in q]}]; H[-1]['k'] = [round(v / 1e7, 5) for q in (a, b) for v in q]
open(F, 'w').write('[\n' + ',\n'.join(json.dumps(h, ensure_ascii=False) for h in H) + '\n]\n'); print(len(O), 'bodov,', round(sum(m(q, r) for q, r in zip(P, P[1:])) / 1000, 1), 'km')
