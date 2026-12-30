#!/usr/bin/env python3
"""Kde sa dá v stanici nakladať: python3 -I tools/kolaje-nakladka.py výstup.json "Dunajská Streda" Kysak …     (treba numpy a scipy)
Nájde koľaje do 2,5 km od stanice, vedľa ktorých ide v osovej vzdialenosti 3,9 až 6,5 m druhá koľaj pre nakladací stroj. Ku každej stanici dá najviac 6 úsekov:
hrana, od a do (podiel dĺžky hrany), dĺžka úseku v m, strana, osová vzdialenosť, stred (šírka, dĺžka), vzdialenosť od stanice, hlavná = 1 alebo 2, d = koľaj sa dá prejsť z hlavnej trate."""
import sys, json, math, collections
import numpy as np
from scipy.spatial import cKDTree
OUT, *S = sys.argv[1:]; ix = json.load(open('assets/siet/index.json')); E = {}; ST = {s[0]: (s[1] / 1e7, s[2] / 1e7) for s in ix['st']}
for nm, *_ in ix['c']:
    c = json.load(open(f'assets/siet/{nm}.json'))
    for q, e in enumerate(c['e']): E[c['g'] + q] = (e, np.cumsum(np.array(e['p'], float).reshape(-1, 2), 0) / 1e7)
V = {}
for n in S:
    K = np.array([111412.88 * math.cos(math.radians(ST[n][1])), 111200.]); o = np.array(ST[n]); B = {}
    for i, (e, p) in E.items():
        if np.abs((p[[0, len(p) // 2, -1]] - o) * K).max(1).min() > 9000: continue
        P = (p - o) * K; s = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]; g = np.linspace(0, s[-1], max(2, int(s[-1] / 4) + 1)); Q = np.stack([np.interp(g, s, P[:, 0]), np.interp(g, s, P[:, 1])], 1)
        if np.hypot(*Q.T).min() < 3000: B[i] = (g / s[-1], Q, s[-1])
    H = np.concatenate([np.stack([np.interp(np.arange(0, L, .5), g * L, Q[:, c]) for c in (0, 1)], 1) for g, Q, L in B.values()]); T = cKDTree(H)
    hl = [i for i in B if E[i][0].get('m')]; dos = set(hl); f = list(hl)
    while f:
        i = f.pop()
        for k in 'ab':
            for t in E[i][0].get(k) or []:
                if t >> 1 in B and t >> 1 not in dos: dos.add(t >> 1); f.append(t >> 1)
    U = []
    for i, (g, Q, L) in B.items():
        t = np.gradient(Q, axis=0); t /= np.maximum(1e-9, np.hypot(*t.T))[:, None]
        for sd in (1, -1):
            N = np.stack([t[:, 1], -t[:, 0]], 1) * sd; D = np.stack([T.query(Q + N * v)[0] for v in np.arange(3.9, 6.6, .2)]); kt = D.argmin(0); ok = (D.min(0) < .32) & (np.hypot(*Q.T) < 2500); a = None
            for k in range(len(ok) + 1):
                if k < len(ok) and ok[k]: a = k if a is None else a; continue
                if a is not None and k - a > 8:
                    m = (a + k) // 2; q = Q[m] / K + o; U.append(dict(hrana=i, od=round(float(g[a]), 4), do=round(float(g[k - 1]), 4), m=int((g[k - 1] - g[a]) * L), strana=sd, os=round(float(3.9 + .2 * np.median(kt[a:k])), 1), stred=[round(float(q[1]), 6), round(float(q[0]), 6)], od_stanice=int(np.hypot(*Q[m])), hlavna=E[i][0].get('m', 0), d=int(i in dos)))
                a = None
    U = [u for u in U if u['d']]; U.sort(key=lambda u: -(min(u['m'], 350) - u['od_stanice'] / 6 - 60 * (u['hlavna'] > 0))); W = []; uz = collections.Counter()
    for u in U:
        if uz[u['hrana']] or len(W) == 6: continue
        uz[u['hrana']] += 1; W.append(u)
    V[n] = W; print(f'{n}: ' + ('; '.join(f"{u['m']} m, {u['od_stanice']} m od stanice{', hlavná' if u['hlavna'] else ''}" for u in W[:3]) or 'NIČ'))
json.dump(V, open(OUT, 'w'), ensure_ascii=False, indent=1)
