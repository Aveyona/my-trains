#!/usr/bin/env python3
"""Zaoblí zlomy sklonu na úzkych tratiach, aj cez spoje a výhybky: python3 -I tools/vyhlad-sklon.py assets/siet tez [najviac ‰] [na ozubnici ‰] [najväčší posun m]     (treba numpy a scipy)
Mení len výšky „h“ do 120 m od miest, kde sa sklon na jednom úseku (asi 10 m) zmení o viac než zadaných ‰ (ozubnica smie viac, inak by sa trať priveľmi vzdialila od terénu). Zvyšok trate stojí. Potom tools/zlomy-uzke.py."""
import sys, json, math
import numpy as np, scipy.sparse as sp, scipy.sparse.linalg as sl
D, PR = sys.argv[1:3]; NAJ = float(sys.argv[3]) if len(sys.argv) > 3 else 6; OZ = float(sys.argv[4]) if len(sys.argv) > 4 else 12; POS = float(sys.argv[5]) if len(sys.argv) > 5 else .3
ix = json.load(open(D + '/index.json')); C = {c[0]: json.load(open(f'{D}/{c[0]}.json')) for c in ix['c'] if c[0].startswith(PR + '_')}; E = {c['g'] + q: e for c in C.values() for q, e in enumerate(c['e'])}
P, par = {}, {}
def kor(a):
    while par.setdefault(a, a) != a: a = par[a]
    return a
for i, e in E.items():
    p = np.cumsum(np.array(e['p'], float).reshape(-1, 2), 0) / 1e7; l = np.hypot(*(np.diff(p, axis=0) * [111320 * math.cos(math.radians(p[0, 1])), 111200]).T).sum(); P[i] = (np.cumsum(e['h']) / 100, l / (len(e['h']) - 1))
    for c in (0, 1):
        for u in e.get('ab'[c]) or []:
            if u >> 1 in E: par[kor(i * 2 + c)] = kor(u)
uz, H, CH = {}, [], {}
def uzol(t, h):
    k = kor(t)
    if k not in uz: uz[k] = len(H); H.append(h)
    return uz[k]
for i, (h, d) in P.items():
    a = [uzol(i * 2, h[0])]
    for v in h[1:-1]: a.append(len(H)); H.append(v)
    CH[i] = a + [uzol(i * 2 + 1, h[-1])]
H = np.array(H); N = len(H); T = []  # trojice susedných bodov: a, b, c, vzdialenosti
for i, a in CH.items():
    T += [(a[k], a[k + 1], a[k + 2], P[i][1], P[i][1], OZ if E[i].get('oz') else NAJ) for k in range(len(a) - 2)]
    for c in (0, 1):
        for u in E[i].get('ab'[c]) or []:
            if u >> 1 in E and u > i * 2 + c: b = CH[u >> 1]; T.append((a[-2] if c else a[1], a[-1] if c else a[0], b[-2] if u & 1 else b[1], P[i][1], P[u >> 1][1], OZ if E[i].get('oz') or E[u >> 1].get('oz') else NAJ))
A = np.array([t[:3] for t in T]); d1, d2, LIM = np.array([t[3:] for t in T]).T; n = np.arange(len(T)); M = sp.csr_matrix((np.r_[1000 / d1, -1000 / d1 - 1000 / d2, 1000 / d2], (np.r_[n, n, n], A.T.ravel())), (len(T), N))
z0 = np.abs(M @ H); zle = np.zeros(N); zle[A[z0 > LIM].ravel()] = 1; su = sp.csr_matrix((np.ones(2 * len(T)), (np.r_[A[:, 0], A[:, 1]], np.r_[A[:, 1], A[:, 2]])), (N, N)); su = ((su + su.T) > 0).astype(float) + sp.eye(N)
for _ in range(12): zle = su @ zle
W = np.where(zle > 0, 1e-3, 1e6); V = np.ones(len(T)) * .02
for _ in range(60):
    Y = sl.spsolve((M.T @ sp.diags(V) @ M + sp.diags(W)).tocsc(), W * H); z = np.abs(M @ Y); V = np.where(z > LIM * .9, V * 1.5, V); d = np.abs(Y - H); W = np.where((d > POS) & (zle > 0), W * 3, W)
print(PR, 'zlomov nad %.0f ‰ (ozubnica %.0f ‰): %d, potom %d, najväčší %.1f a %.1f ‰, výška sa zmenila najviac o %.2f m' % (NAJ, OZ, (z0 > LIM).sum(), (z > LIM).sum(), z0.max(), z.max(), np.abs(Y - H).max()))
for i, a in CH.items():
    if zle[a].any(): r = np.rint(Y[a] * 100).astype(int); E[i]['h'] = [int(r[0]), *np.diff(r).tolist()]
for nm, c in C.items(): open(f'{D}/{nm}.json', 'w').write(json.dumps(c, ensure_ascii=False, separators=(',', ':')))
