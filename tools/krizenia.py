#!/usr/bin/env python3
"""My Trains: mimoúrovňové križovania koľají. Trať na moste dostane skutočnú výšku nad traťou pod ním, s plynulým nábehom.

Použitie: python3 -I tools/krizenia.py assets/siet <priečinok pre výškové dlaždice>   (po trat.py, perony.py a opravy.py)
          python3 -I tools/krizenia.py assets/siet --kontrola                          (len vypíše križovania s malou výškou; nula = v poriadku)
Mení len výšky (h) a dĺžky mostov (br) hrán do 2,6 km od križovaní; polohy, čísla hrán a všetko ostatné ostáva.
"""
import collections, json, math, os, subprocess, sys
D, CACHE = sys.argv[1], sys.argv[2]; KONTR = CACHE == '--kontrola'
VYSKA, TUN, SKLON, OKOLIE = 7.6, 8.6, 0.020, 2600.0   # rozdiel temien koľajníc nad sebou, pri tuneli, sklon nábehu, dosah úprav
ix = json.load(open(os.path.join(D, 'index.json'))); C, E = {}, {}
LAT = 48.7; KY = 111132.95 - 559.85 * math.cos(2 * math.radians(LAT)); KX = 111412.88 * math.cos(math.radians(LAT))
for nm, *_ in ix['c']:
    c = C[nm] = json.load(open(os.path.join(D, nm + '.json')))
    for q, e in enumerate(c['e']):
        a = b = 0; P = []; S = [0.0]; h = []; v = 0; R = []
        for k in range(0, len(e['p']), 2):
            a += e['p'][k]; b += e['p'][k + 1]; R.append((a, b)); P.append((a / 1e7 * KX, b / 1e7 * KY))
        for p, r in zip(P, P[1:]):
            S.append(S[-1] + math.dist(p, r))
        for d in e['h']:
            v += d; h.append(v / 100)
        L = S[-1]; f = lambda l: [[x / 1e5 * L, y / 1e5 * L] for x, y in l]
        E[c['g'] + q] = dict(nm=nm, e=e, P=P, S=S, h=h, L=L, a=R[0], b=R[-1], br=f(e.get('br', [])), tu=f(e.get('tu', [])))
def Y(o, s):
    m = len(o['h']) - 1; f = max(0, min(m - 1e-6, s / o['L'] * m)); k = int(f); return o['h'][k] + (o['h'][k + 1] - o['h'][k]) * (f - k)
def at(o, s):
    k = 1
    while k < len(o['S']) - 1 and o['S'][k] < s:
        k += 1
    l = o['S'][k] - o['S'][k - 1] or 1e-9; t = (s - o['S'][k - 1]) / l; p, q = o['P'][k - 1], o['P'][k]
    return p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, (q[0] - p[0]) / l, (q[1] - p[1]) / l
v = lambda l, s, t=3: any(a - t <= s <= b + t for a, b in l)
G = collections.defaultdict(set)
for i, o in E.items():
    for k in range(1, len(o['P'])):
        a, b = o['P'][k - 1], o['P'][k]; n = int(math.dist(a, b) / 25) + 1
        for t in range(n + 1):
            G[(int((a[0] + (b[0] - a[0]) * t / n) // 50), int((a[1] + (b[1] - a[1]) * t / n) // 50))].add((i, k))
def krizenia():
    uz, X = set(), []
    for L in G.values():
        L = sorted(L)
        for x in range(len(L)):
            for y in range(x):
                j, i = L[x], L[y]
                if i[0] == j[0] or (i, j) in uz:
                    continue
                uz.add((i, j)); A, B = E[i[0]], E[j[0]]; p, q = A['P'][i[1] - 1:i[1] + 1]; r, t = B['P'][j[1] - 1:j[1] + 1]
                dx, dy, ex, ey = q[0] - p[0], q[1] - p[1], t[0] - r[0], t[1] - r[1]; w = dx * ey - dy * ex
                if abs(w) < 1e-9:
                    continue
                u = ((r[0] - p[0]) * ey - (r[1] - p[1]) * ex) / w; z = ((r[0] - p[0]) * dy - (r[1] - p[1]) * dx) / w
                if not (0 <= u <= 1 and 0 <= z <= 1):
                    continue
                si = A['S'][i[1] - 1] + u * math.hypot(dx, dy); sj = B['S'][j[1] - 1] + z * math.hypot(ex, ey)
                if min(si, A['L'] - si) < 3 and min(sj, B['L'] - sj) < 3:
                    continue
                bi, bj, ti, tj = v(A['br'], si), v(B['br'], sj), v(A['tu'], si), v(B['tu'], sj)
                if (bi and not bj) or (tj and not ti):
                    X.append((i[0], si, j[0], sj, TUN if tj else VYSKA, tj))
                elif (bj and not bi) or (ti and not tj):
                    X.append((j[0], sj, i[0], si, TUN if ti else VYSKA, ti))
                else:
                    print('úrovňové alebo nejasné križovanie', i[0], j[0])
    return X   # horná hrana, poloha, dolná hrana, poloha, výška, tunel
X = krizenia(); zle = [(round(Y(E[i], a) - Y(E[j], b), 2), i, j) for i, a, j, b, g, t in X if Y(E[i], a) - Y(E[j], b) < g - 0.4]
print('križovaní', len(X), 'nízkych', len(zle), sorted(zle)[:8])
if KONTR or not zle:
    sys.exit(1 if zle else 0)

import concurrent.futures
import numpy as np
from PIL import Image
from scipy.sparse import coo_matrix, diags
from scipy.sparse.linalg import spsolve
KP = [at(E[i], a)[:2] for i, a, *_ in X]; kd = lambda p: min(math.hypot(p[0] - q[0], p[1] - q[1]) for q in KP)
okol = {i for i, o in E.items() if min(kd(o['P'][0]), kd(o['P'][-1]), kd(o['P'][len(o['P']) // 2])) < OKOLIE + 1500}
uzol, smp, pos = {}, {}, []
for i in sorted(okol):
    o = E[i]; m = len(o['h']) - 1; ids = []
    for k in range(m + 1):
        if k in (0, m):
            q = o['a' if k == 0 else 'b']
            if q not in uzol:
                uzol[q] = len(pos); pos.append((i, k))
            ids.append(uzol[q])
        else:
            ids.append(len(pos)); pos.append((i, k))
    smp[i] = ids
n = len(pos); XY = [at(E[i], E[i]['L'] * k / (len(E[i]['h']) - 1)) for i, k in pos]; H0 = np.array([E[i]['h'][k] for i, k in pos]); dk = np.array([kd(p[:2]) for p in XY])
# terén z dlaždíc Mapterhorn
os.makedirs(CACHE, exist_ok=True); Z, TS = 13, 512; nn = 2 ** Z * TS
lon = np.array([p[0] / KX for p in XY]); lat = np.array([p[1] / KY for p in XY]); U = (lon + 180) / 360 * nn - .5; V = (1 - np.arcsinh(np.tan(np.radians(lat))) / math.pi) / 2 * nn - .5
def tile(k):
    f = os.path.join(CACHE, '%d_%d_%d.webp' % ((Z,) + k))
    for _ in range(3):
        if os.path.exists(f):
            break
        if subprocess.run(['curl', '-fsS', '-m', '60', '-o', f + '.t', 'https://tiles.mapterhorn.com/%d/%d/%d.webp' % ((Z,) + k)], capture_output=True).returncode == 0:
            os.rename(f + '.t', f)
    if not os.path.exists(f):
        return k, None
    im = np.asarray(Image.open(f).convert('RGB')).astype(np.float32); return k, im[..., 0] * 256 + im[..., 1] + im[..., 2] / 256 - 32768
I, J = np.floor(U).astype(int), np.floor(V).astype(int); fu, fv = U - I, V - J; T = np.zeros(n); W = np.zeros(n); pt = collections.defaultdict(list)
for a, b, w in ((0, 0, (1 - fu) * (1 - fv)), (1, 0, fu * (1 - fv)), (0, 1, (1 - fu) * fv), (1, 1, fu * fv)):
    for q in range(n):
        pt[((I[q] + a) // TS, (J[q] + b) // TS)].append((q, (J[q] + b) % TS, (I[q] + a) % TS, w[q]))
with concurrent.futures.ThreadPoolExecutor(8) as ex:
    for k, t in ex.map(tile, [(int(a), int(b)) for a, b in pt]):
        if t is not None:
            for q, y, x, w in pt[k]:
                T[q] += t[y, x] * w; W[q] += w
T = np.where(W > .99, T + .25, H0)
blizko = np.clip((OKOLIE - dk) / 700, 0, 1); TG = H0 + (T - H0) * blizko; vaha = np.where(blizko < 1, 8.0, 1.0); vaha[dk > OKOLIE] = 1e4
for q, (i, k) in enumerate(pos):
    o = E[i]; s = o['L'] * k / (len(o['h']) - 1)
    if blizko[q] == 1 and (v(o['br'], s, 12) or v(o['tu'], s, 12)):
        vaha[q] = 0.0
rows, cols, vals, m = [], [], [], 0
def eq(ids, co, w):
    global m
    for a, b in zip(ids, co):
        rows.append(m); cols.append(a); vals.append(b * w)
    m += 1
for i, ids in smp.items():
    h = E[i]['L'] / (len(ids) - 1)
    for k in range(1, len(ids) - 1):
        eq(ids[k - 1:k + 2], (1, -2, 1), 30 * (20 / h) ** 1.5)
    for k, key in ((0, 'a'), (1, 'b')):   # plynulosť cez uzol
        for z in E[i]['e'].get(key) or []:
            j, l = z // 2, z % 2
            if j in smp and (i, k) < (j, l):
                A, B = smp[i], smp[j]
                if (A[0] if k == 0 else A[-1]) == (B[0] if l == 0 else B[-1]):
                    eq((A[1] if k == 0 else A[-2], A[0] if k == 0 else A[-1], B[1] if l == 0 else B[-2]), (1, -2, 1), 22)
def pri(i, o, s, r):   # rovnobežné koľaje do vzdialenosti r
    x, y, tx, ty = at(o, s); uz = {}
    for a in (-1, 0, 1):
        for b in (-1, 0, 1):
            for j, k in G.get((int(x // 50) + a, int(y // 50) + b), ()):
                if j == i:
                    continue
                O = E[j]; p, q = O['P'][k - 1], O['P'][k]; dx, dy = q[0] - p[0], q[1] - p[1]; l = math.hypot(dx, dy) or 1e-9; t = max(0, min(1, ((x - p[0]) * dx + (y - p[1]) * dy) / l / l)); d = math.hypot(p[0] + dx * t - x, p[1] + dy * t - y)
                if .5 < d < r and abs(dx * tx + dy * ty) / l > .985 and d < uz.get(j, (9e9,))[0]:
                    uz[j] = (d, O['S'][k - 1] + l * t)
    return uz
pary = {(min(i, j), max(i, j)) for i, a, j, b, g, t in X}
for q, (i, k) in enumerate(pos):   # susedné koľaje v rovnakej výške, okrem dvojíc, ktoré sa krížia
    if dk[q] > OKOLIE:
        continue
    o = E[i]
    for j, (d, s) in pri(i, o, o['L'] * k / (len(o['h']) - 1), 6.2).items():
        if j in smp and (min(i, j), max(i, j)) not in pary:
            M = len(smp[j]) - 1; f = min(M - 1e-6, s / E[j]['L'] * M); z = int(f); eq((q, smp[j][z], smp[j][z + 1]), (1, -(1 - (f - z)), -(f - z)), 1.0)
rad = lambda i, s: (lambda M, f: ((smp[i][int(f)], 1 - f % 1), (smp[i][int(f) + 1], f % 1)))(len(smp[i]) - 1, min(len(smp[i]) - 1 - 1e-6, max(0, s / E[i]['L'] * (len(smp[i]) - 1))))
R = coo_matrix((vals, (rows, cols)), shape=(m, n)).tocsr(); RR = R.T @ R
A_ = np.concatenate([s[:-1] for s in smp.values()]); B_ = np.concatenate([s[1:] for s in smp.values()]); DL = np.concatenate([[E[i]['L'] / (len(s) - 1)] * (len(s) - 1) for i, s in smp.items()])
LIM = np.maximum(SKLON, np.abs(H0[B_] - H0[A_]) / DL * 1.02)
Kr = coo_matrix(([c for k, x in enumerate(X) for c in (rad(x[0], x[1])[0][1], rad(x[0], x[1])[1][1], -rad(x[2], x[3])[0][1], -rad(x[2], x[3])[1][1])], ([k for k in range(len(X)) for _ in range(4)], [c for x in X for c in (rad(x[0], x[1])[0][0], rad(x[0], x[1])[1][0], rad(x[2], x[3])[0][0], rad(x[2], x[3])[1][0])])), shape=(len(X), n)).tocsr()
gap = np.array([x[4] for x in X]); kw = np.zeros(len(X)); st, tg = np.zeros(len(A_)), np.zeros(len(A_)); H, w = H0.copy(), vaha.copy()
for it in range(26):
    S_ = coo_matrix((np.concatenate([st, st, -st, -st]), (np.concatenate([A_, B_, A_, B_]), np.concatenate([A_, B_, B_, A_]))), shape=(n, n)).tocsr()
    rhs = (w + 1e-5) * TG; np.add.at(rhs, B_, st * tg); np.add.at(rhs, A_, -st * tg); rhs += Kr.T @ (kw * (gap + .05))
    H = spsolve((RR + S_ + Kr.T @ diags(kw) @ Kr + diags(w + 1e-5)).tocsc(), rhs)
    w = np.where(vaha > 1, vaha, vaha / np.maximum(1, np.abs(H - TG) / .5) ** 1.3)
    g = Kr @ H; kw = np.where(g < gap - .02, np.clip(np.maximum(kw * 3, 20), 0, 4e4), kw)
    dh = H[B_] - H[A_]; ov = np.abs(dh) > LIM * DL; st = np.where(ov, np.clip(np.maximum(st * 2.5, 5), 0, 3e4), st); tg = np.where(ov, np.sign(dh) * LIM * DL * .98, tg)
g = Kr @ H; print('najmenšia výška po úprave %.2f m; najväčší sklon %.1f promile; najväčšia zmena %.1f m' % ((g - gap).min() + VYSKA, (np.abs(H[B_] - H[A_]) / DL)[dk[A_] < OKOLIE].max() * 1000, np.abs(H - H0).max()))
zmena = set()
for i, ids in smp.items():
    hh = [round(H[q] * 100) for q in ids]; ho = [round(x * 100) for x in E[i]['h']]
    if max(abs(a - b) for a, b in zip(hh, ho)) > 2:
        E[i]['e']['h'] = [hh[0]] + [b - a for a, b in zip(hh, hh[1:])]; E[i]['h'] = [x / 100 for x in hh]; zmena.add(E[i]['nm'])
# most siaha tak ďaleko, aby násyp nábehu neležal na koľaji pod ním
for i, a, j, b, *_t in X:
    if _t[1]:
        continue
    o, O = E[i], E[j]
    for r in o['br']:
        if not r[0] - 3 <= a <= r[1] + 3:
            continue
        for k, sg in ((0, -1), (1, 1)):
            s = r[k]; kon = 80
            while kon > 0 and 0 < s < o['L']:
                x, y, *_ = at(o, s); d = min(math.hypot(at(O, u)[0] - x, at(O, u)[1] - y) for u in np.linspace(max(0, b - 200), min(O['L'], b + 200), 101))
                if d > 16:
                    break
                s += sg * 2; kon -= 2
            r[k] = min(o['L'], max(0, s))
    o['br'].sort(); M = []
    for r in o['br']:
        if M and r[0] <= M[-1][1] + 1:
            M[-1][1] = max(M[-1][1], r[1])
        else:
            M.append(list(r))
    o['br'] = M; o['e']['br'] = [[round(x / o['L'] * 1e5), round(y / o['L'] * 1e5)] for x, y in M]; zmena.add(o['nm'])
for nm in zmena:
    json.dump(C[nm], open(os.path.join(D, nm + '.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
ix['r'] = ix.get('r', 0) + 1; json.dump(ix, open(os.path.join(D, 'index.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print('upravené štvorce', len(zmena), 'križovania:', ' '.join('%.1f' % q for q in g))
