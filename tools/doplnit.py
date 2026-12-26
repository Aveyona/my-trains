#!/usr/bin/env python3
"""My Trains: doplní do hotovej siete koľaj z OSM, ktorá v nej chýba, bez zmeny čísel existujúcich hrán.
Použitie: python3 tools/doplnit.py assets/siet <priečinok pre dlaždice> <názov štvorca> <číslo cesty OSM> [ďalšie]
Koľaj sa rozdelí tam, kde sa jej dotýkajú slepé konce existujúcich koľají, a prepojí sa s nimi. Nové hrany idú do vlastného súboru."""
import collections, json, math, os, subprocess, sys
import numpy as np
from PIL import Image
D, CACHE, NM, WAYS = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4:]; os.makedirs(CACHE, exist_ok=True)
ix = json.load(open(os.path.join(D, 'index.json'))); C, E = {}, {}
assert all(c[0] != NM for c in ix['c']), 'štvorec už existuje'
for nm, *_ in ix['c']:
    c = C[nm] = json.load(open(os.path.join(D, nm + '.json')))
    for q, e in enumerate(c['e']):
        a = b = 0; p = []
        for k in range(0, len(e['p']), 2):
            a += e['p'][k]; b += e['p'][k + 1]; p.append((a, b))
        E[c['g'] + q] = (nm, e, p)
r = subprocess.run(['curl', '-fsS', '-m', '90', 'https://overpass.freemap.sk/api/interpreter', '--data-urlencode', 'data=[out:json][timeout:80];way(id:%s)->.w;.w out;node(w.w);out;way(bn)["highway"];(._;>;);out;' % ','.join(WAYS)], capture_output=True, check=True)
O = json.loads(r.stdout)['elements']; N = {o['id']: o for o in O if o['type'] == 'node'}; W = {o['id']: o for o in O if o['type'] == 'way'}
LA = N[W[int(WAYS[0])]['nodes'][0]]['lat']; KY = 111132.95 - 559.85 * math.cos(2 * math.radians(LA)); KX = 111412.88 * math.cos(math.radians(LA)) - 93.5 * math.cos(3 * math.radians(LA))
XY = lambda q: (q[0] / 1e7 * KX, -q[1] / 1e7 * KY); LL = lambda p: (round(p[0] / KX * 1e7), round(-p[1] / KY * 1e7)); P = lambda n: (N[n]['lon'] * KX, -N[n]['lat'] * KY)
nrm = lambda x, z: (x / (math.hypot(x, z) or 1), z / (math.hypot(x, z) or 1))
def along(p, d):
    for a, b in zip(p, p[1:]):
        l = math.dist(a, b)
        if d <= l: return (a[0] + (b[0] - a[0]) * d / l, a[1] + (b[1] - a[1]) * d / l) if l else a
        d -= l
    return p[-1]
length = lambda p: sum(math.dist(a, b) for a, b in zip(p, p[1:]))
von = lambda p: (lambda q: nrm(q[0] - p[0][0], q[1] - p[0][1]))(along(p, min(14, length(p))))
KE = collections.defaultdict(list)                        # konce existujúcich hrán
for i, (nm, e, p) in E.items():
    for k in (0, 1):
        q = p[-1 if k else 0]; KE[(q[0] // 300, q[1] // 200)].append((i, k, q))
def konce(n):
    q = LL(P(n)); c = (q[0] // 300, q[1] // 200)
    return [(i, k) for u in (-1, 0, 1) for v in (-1, 0, 1) for i, k, r in KE.get((c[0] + u, c[1] + v), ()) if math.dist(XY(r), P(n)) < .35]
TS, n2 = 512, 2 ** 13 * 512; T = {}
def dem(p):
    lat, lon = -p[1] / KY, p[0] / KX; u = (lon + 180) / 360 * n2 - .5; v = (1 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2 * n2 - .5; i, j = int(u), int(v); s = 0
    for a, b, w in ((i, j, (1 - u + i) * (1 - v + j)), (i + 1, j, (u - i) * (1 - v + j)), (i, j + 1, (1 - u + i) * (v - j)), (i + 1, j + 1, (u - i) * (v - j))):
        k = (a // TS, b // TS)
        if k not in T:
            f = os.path.join(CACHE, '13_%d_%d.webp' % k)
            if not os.path.exists(f): subprocess.run(['curl', '-fsS', '-m', '60', '-o', f, 'https://tiles.mapterhorn.com/13/%d/%d.webp' % k], check=True)
            m = np.asarray(Image.open(f).convert('RGB')).astype(np.float32); T[k] = m[..., 0] * 256 + m[..., 1] + m[..., 2] / 256 - 32768
        s += T[k][b % TS, a % TS] * w
    return s
hr = lambda i, k: (E[i][1]['h'][0] if not k else sum(E[i][1]['h'])) / 100
G = max(E) + 1; nove, x = [], []
for w in map(int, WAYS):
    nd = W[w]['nodes']; t = W[w].get('tags', {}); rez = [0] + [k for k in range(1, len(nd) - 1) if konce(nd[k])] + [len(nd) - 1]; pts = [P(n) for n in nd]
    # výšky spolu pre celú koľaj: vyhladený terén bez hrbov (násypy ciest nad koľajou), v bodoch napojenia blízko existujúcich koľají
    S = [0.0]
    for a, b in zip(pts, pts[1:]): S.append(S[-1] + math.dist(a, b))
    n = round(S[-1] / 10); st = S[-1] / n; g = np.array([dem(along(pts, k * st)) + .25 for k in range(n + 1)]); B = np.zeros((n + 1, n + 1)); R0 = np.zeros(n + 1); wg = np.ones(n + 1)
    for k in range(1, n): v = np.zeros(n + 1); v[k - 1:k + 2] = (1, -2, 1); B += 60000 * np.outer(v, v)
    for k in rez:
        for i, z in konce(nd[k]): f = min(S[k] / st, n - 1e-6); q = int(f); v = np.zeros(n + 1); v[q] = 1 - (f - q); v[q + 1] = f - q; B += 60 * np.outer(v, v); R0 += 60 * hr(i, z) * v
    for _ in range(25): H = np.linalg.solve(B + np.diag(wg), R0 + wg * g); wg = 1 / np.maximum(1, np.abs(H - g) / .3) ** 2
    hh = lambda s: float(np.interp(s / st, range(n + 1), H)); print(w, 'dĺžka %.0f m, sklon do %.1f ‰, od terénu do %.1f m' % (S[-1], np.abs(np.diff(H)).max() / st * 1000, np.abs(H - g).max()))
    for k in rez:                                         # konce existujúcich koľají plynulo dorovnať (najviac na 300 m)
        for i, z in konce(nd[k]):
            nm, e, p = E[i]; d = hh(S[k]) - hr(i, z); y = np.cumsum(e['h']) / 100; l = length([XY(c) for c in p]); m = len(y) - 1; r = min(l, 300)
            y = [c + d * max(0, 1 - (l * abs((m if z else 0) - c2) / m) / r) for c2, c in enumerate(y)]; y = [round(c * 100) for c in y]; e['h'] = [y[0]] + [c2 - c for c, c2 in zip(y, y[1:])]; print('  dorovnaná', i, '%.2f m' % d, 'sklon do %.1f ‰' % (max(abs(c) for c in e['h'][1:]) / 100 / (l / m) * 1000))
    for a, b in zip(rez, rez[1:]):
        p = pts[a:b + 1]; L = length(p); i = G + len(nove); t0, t1 = von(p), von(p[::-1])
        if a: d = nrm(pts[a + 1][0] - pts[a - 1][0], pts[a + 1][1] - pts[a - 1][1]); t0 = d
        if b < len(nd) - 1: d = nrm(pts[b - 1][0] - pts[b + 1][0], pts[b - 1][1] - pts[b + 1][1]); t1 = d
        m = max(2, round(L / 4)); h = L / m; q = [along(p, k * h) for k in range(m + 1)]; q[-1] = p[-1]
        F = np.array([(p[0][0] - t0[0] * h * k, p[0][1] - t0[1] * h * k) for k in range(5, 0, -1)] + q + [(p[-1][0] - t1[0] * h * k, p[-1][1] - t1[1] * h * k) for k in range(1, 6)])
        for _ in range(26): F[6:-6] = (F[5:-7] + F[7:-5]) * .25 + F[6:-6] * .5
        q = [tuple(z) for z in F[5:-5].tolist()]; o = []; u = v = 0
        for z in q: c = LL(z); o += [c[0] - u, c[1] - v]; u, v = c
        k = max(1, round(L / 20)); y = [round(hh(S[a] + L * z / k) * 100) for z in range(k + 1)]
        e = dict(p=o, h=[y[0]] + [d - c for c, d in zip(y, y[1:])], v=[[0, 40]]); nove.append((e, nd[a], nd[b], q))
        for z in range(a, b + (b == len(nd) - 1)):
            if N[nd[z]].get('tags', {}).get('railway') != 'level_crossing': continue
            ROAD = {'primary': 8, 'secondary': 7, 'tertiary': 6.5, 'unclassified': 5.5, 'residential': 5.5, 'service': 4.5, 'track': 3.5, 'living_street': 5}; c = []
            for o2 in W.values():
                hw = o2.get('tags', {}).get('highway')
                if hw in ROAD and nd[z] in o2['nodes']: f = o2['nodes'].index(nd[z]); aa, bb = P(o2['nodes'][max(0, f - 1)]), P(o2['nodes'][min(len(o2['nodes']) - 1, f + 1)]); c.append((math.dist(aa, bb), nrm(bb[0] - aa[0], bb[1] - aa[1]), ROAD[hw], hw))
            if c: _, u, wd, hw = max(c); x.append([i, round((S[z] - S[a]) / L * 1e5), round(u[0], 3), round(u[1], 3), wd, int(hw == 'track'), int(N[nd[z]]['tags'].get('crossing:barrier', 'no') != 'no')])
# prepojenie v uzloch: prejsť sa dá s odklonom do 28°
uz = collections.defaultdict(list)
for q, (e, a, b, p) in enumerate(nove): uz[a].append((G + q, 0, von(p))); uz[b].append((G + q, 1, von(p[::-1])))
zm = set(); hrana = lambda i: nove[i - G][0] if i >= G else E[i][1]
for n, l in uz.items():
    for i, k in konce(n): p = [XY(q) for q in E[i][2]]; l.append((i, k, von(p[::-1] if k else p)))
    for a in l:
        c = sorted((a[2][0] * b[2][0] + a[2][1] * b[2][1], b[0] * 2 + b[1]) for b in l if b is not a); c = [j for d, j in c if d < -.88]; s = 'ab'[a[1]]
        if c:
            hrana(a[0])[s] = c
            if a[0] < G: zm.add(E[a[0]][0])
    print('uzol', n, [(a[0], a[1], hrana(a[0]).get('ab'[a[1]])) for a in l])
s = [q for _, _, _, p in nove for q in p]; c = LL((sum(q[0] for q in s) / len(s), sum(q[1] for q in s) / len(s)))
C[NM] = dict(e=[q[0] for q in nove], pl=[], b=[], sg=[], x=x, g=G); ix['c'].append([NM, *c]); ix['r'] = ix.get('r', 0) + 1
for nm in zm | {NM}: json.dump(C[nm], open(os.path.join(D, nm + '.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
json.dump(ix, open(os.path.join(D, 'index.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':')); print('nových hrán', len(nove), 'priecestí', len(x), 'zmenené', zm)
