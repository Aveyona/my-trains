#!/usr/bin/env python3
"""Miesta pre tools/kontrola.py pozdĺž celých tratí: python3 -I tools/priecestia-miesta.py [krok v m=400] predpona …   (chz, kor, tez = súbory assets/siet/<predpona>_*.json; „všetko“ = okolie každého priecestia celej siete)
Vypíše šírka,dĺžka tak, že kruhy s polomerom kroku pokryjú každý meter koľaje."""
import glob, json, math, os, sys
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'siet'); A = sys.argv[1:]; K = float(A.pop(0)) if A and A[0].isdigit() else 400.; kx, ky = 73200 / 1e7, 111200 / 1e7; P = []
for f in sorted(glob.glob(D + '/*_*.json')):
    n = os.path.basename(f).split('_')[0]
    if 'všetko' not in A and n not in A: continue
    d = json.load(open(f)); G = []
    for e in d['e']:
        a = b = 0; q = []
        for i in range(0, len(e['p']), 2): a += e['p'][i]; b += e['p'][i + 1]; q.append((a, b))
        G.append(q)
    if 'všetko' in A:
        for x in d['x']:
            q = G[x[0] - d['g']] if 0 <= x[0] - d['g'] < len(G) else None
            if not q: continue
            L = [0.]
            for u, v in zip(q, q[1:]): L.append(L[-1] + math.hypot((v[0] - u[0]) * kx, (v[1] - u[1]) * ky))
            s = x[1] / 1e5 * L[-1]; i = next((i for i in range(1, len(L)) if L[i] >= s), len(L) - 1); t = (s - L[i - 1]) / ((L[i] - L[i - 1]) or 1); P.append((q[i - 1][0] + (q[i][0] - q[i - 1][0]) * t, q[i - 1][1] + (q[i][1] - q[i - 1][1]) * t))
    else:
        for q in G:
            for u, v in zip(q, q[1:]):
                n2 = max(1, int(math.hypot((v[0] - u[0]) * kx, (v[1] - u[1]) * ky) / 20))
                P += [(u[0] + (v[0] - u[0]) * t / n2, u[1] + (v[1] - u[1]) * t / n2) for t in range(n2 + 1)]
S = []; g = {}
for x, y in P:
    c = (int(x * kx // K), int(y * ky // K))
    if any(math.hypot((x - a) * kx, (y - b) * ky) < K * .8 for i in (-1, 0, 1) for j in (-1, 0, 1) for a, b in g.get((c[0] + i, c[1] + j), ())): continue
    g.setdefault(c, []).append((x, y)); S.append(f'{y / 1e7:.5f},{x / 1e7:.5f}')
print('\n'.join(S))
