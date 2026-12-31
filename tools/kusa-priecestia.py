#!/usr/bin/env python3
"""Priecestia, pri ktorých sa kusá koľaj končí na ceste alebo tesne za ňou: python3 -I tools/kusa-priecestia.py [najviac metrov od konca = 25]
Vypíše vzdialenosť konca koľaje od stredu priecestia, uhol cesty a koľaje, šírku cesty, číslo hrany a polohu."""
import glob, json, math, os, sys
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'siet'); N = float(sys.argv[1]) if len(sys.argv) > 1 else 25; kx, ky = .0073200, .0111200; E = {}; X = []; K = {}
for f in sorted(glob.glob(D + '/*_*.json')):
    d = json.load(open(f))
    for i, e in enumerate(d['e']):
        a = b = 0; q = []
        for j in range(0, len(e['p']), 2): a += e['p'][j]; b += e['p'][j + 1]; q.append((a, b))
        L = [0.]
        for u, v in zip(q, q[1:]): L.append(L[-1] + math.hypot((v[0] - u[0]) * kx, (v[1] - u[1]) * ky))
        E[d['g'] + i] = (e, q, L); K[q[0]] = K.get(q[0], 0) + 1; K[q[-1]] = K.get(q[-1], 0) + 1
    for x in d['x']: X.append((x, os.path.basename(f)))
O = []
for x, f in X:
    if x[0] not in E: continue
    e, q, L = E[x[0]]; s = x[1] / 1e5 * L[-1]
    for konec, r in ((q[0], s), (q[-1], L[-1] - s)):
        if K[konec] > 1 or r > N: continue
        i = next((i for i in range(1, len(L)) if L[i] >= s), len(L) - 1); a, b = q[i - 1], q[i]; dx, dy = (b[0] - a[0]) * kx, (b[1] - a[1]) * ky; l = math.hypot(dx, dy) or 1; ux, uy = x[2], x[3]; h = math.hypot(ux, uy) or 1
        O.append((round(r, 1), round(math.degrees(math.acos(min(1, abs(dx * ux - dy * uy) / l / h)))), x, f, f'{konec[1] / 1e7:.6f},{konec[0] / 1e7:.6f}'))
for o in sorted(O, key=lambda o: o[0]): print(*o)
print(len(O), 'miest z', len(X), 'priecestí', file=sys.stderr)
