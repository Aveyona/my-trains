#!/usr/bin/env python3
"""My Trains: napätie troleja pre každú hranu siete z OpenStreetMap (značky electrified a voltage).
Použitie: python3 -I tools/napatie.py el.json assets/siet assets/napatie.json   (po trat.py a opravy.py)
el.json stiahne tools/stiahni-osm.sh. Výstup: h = dĺžky po sebe idúcich hrán s rovnakým kódom [kód, počet, …], st = kód v stanici.
Kódy: 0 bez troleja, 1 = 3 kV =, 2 = 25 kV 50 Hz, 3 = 15 kV 16,7 Hz (pohraničie Rakúska)."""
import json, math, os, sys, collections
SRC, D, OUT = sys.argv[1:4]; d = json.load(open(SRC)); KOD = {'3000': 1, '25000': 2, '15000': 3}
if isinstance(d, dict):
    d = [[w['tags'].get('voltage', ''), w['tags'].get('electrified', ''), [[round(p['lon'] * 1e6), round(p['lat'] * 1e6)] for p in w['geometry'] if p]] for w in d['elements'] if w['tags'].get('railway') == 'rail']
KX, KY = 0.0732, 0.1112; R = 3.0; G = collections.defaultdict(list); B = 40
for v, el, P in d:
    k = 0 if el != 'contact_line' else KOD.get(v, 9)  # 9 = trolej bez údaja o napätí
    for a, b in zip(P, P[1:]):
        s = (a[0] * KX, a[1] * KY, b[0] * KX, b[1] * KY, k); n = max(1, int(math.hypot(s[2] - s[0], s[3] - s[1]) / 20) + 1); hot = set()
        for i in range(n + 1):
            c = (int((s[0] + (s[2] - s[0]) * i / n) // B), int((s[1] + (s[3] - s[1]) * i / n) // B))
            if c not in hot:
                hot.add(c); G[c].append(s)
def blizko(x, z):
    best = (R, None); cx, cz = int(x // B), int(z // B)
    for i in (-1, 0, 1):
        for j in (-1, 0, 1):
            for s in G.get((cx + i, cz + j), ()):
                dx, dz = s[2] - s[0], s[3] - s[1]; l = dx * dx + dz * dz or 1e-9; t = max(0, min(1, ((x - s[0]) * dx + (z - s[1]) * dz) / l)); q = math.hypot(s[0] + dx * t - x, s[1] + dz * t - z)
                if q < best[0]:
                    best = (q, s[4])
    return best[1]
ix = json.load(open(os.path.join(D, 'index.json'))); N = {}; EL = {}; LK = {}; ST = collections.defaultdict(collections.Counter); LEN = {}
for nm, *_ in ix['c']:
    c = json.load(open(os.path.join(D, nm + '.json')))
    for q, e in enumerate(c['e']):
        i = c['g'] + q; P = []; a = b = 0
        for k in range(0, len(e['p']), 2):
            a += e['p'][k]; b += e['p'][k + 1]; P.append((a / 10 * KX, b / 10 * KY))
        L = [0]
        for u, v in zip(P, P[1:]):
            L.append(L[-1] + math.hypot(v[0] - u[0], v[1] - u[1]))
        cnt = collections.Counter()
        for f in (.1, .3, .5, .7, .9):
            s = L[-1] * f; k = next((k for k in range(1, len(L)) if L[k] >= s), len(L) - 1); t = (s - L[k - 1]) / (L[k] - L[k - 1] or 1); r = blizko(P[k - 1][0] + (P[k][0] - P[k - 1][0]) * t, P[k - 1][1] + (P[k][1] - P[k - 1][1]) * t)
            cnt[r] += 1
        N[i] = cnt.most_common(1)[0][0]; EL[i] = e.get('el', 0); LEN[i] = L[-1]; LK[i] = [x >> 1 for x in e.get('a', []) + e.get('b', [])]
        for s, _ in e.get('st', []):
            ST[s][i] += 1
print('hrán', len(N), 'bez zhody v mape', sum(v is None for v in N.values()), 'bez napätia', sum(v == 9 for v in N.values()))
for i, v in N.items():
    if v is None:
        N[i] = 9 if EL[i] else 0
for _ in range(60):  # napätie doplní susedná koľaj
    zm = 0
    for i, v in N.items():
        if v == 9:
            s = collections.Counter(N[j] for j in LK[i] if N.get(j) in (1, 2, 3))
            if s:
                N[i] = s.most_common(1)[0][0]; zm += 1
    if not zm:
        break
N = {i: (2 if v == 9 else v) for i, v in N.items()}
kr = 0  # krátka medzera v údajoch medzi dvoma koľajami s trolejom
for i, v in list(N.items()):
    s = {N[j] for j in LK[i]}
    if not v and LEN[i] < 80 and len(LK[i]) > 1 and 0 not in s and len(s) == 1:
        N[i] = s.pop(); kr += 1
print('doplnené medzery', kr, 'zmena oproti el', sum(bool(N[i]) != bool(EL[i]) for i in N)); km = collections.Counter()
for i, v in N.items():
    km[v] += LEN[i] / 1000
print('km koľají', {k: round(v) for k, v in km.items()})
H = []
for i in range(max(N) + 1):
    v = N.get(i, 0)
    if H and H[-2] == v:
        H[-1] += 1
    else:
        H += [v, 1]
json.dump({'h': H, 'st': [max((N[i] for i in ST[s]), default=0) for s in range(len(ix['st']))]}, open(OUT, 'w'), separators=(',', ':')); print('zápis', os.path.getsize(OUT), 'B')
hr = [(i, j) for i in N for j in LK[i] if i < j and N[i] and N[j] and N[i] != N[j]]; print('hranice napätí', len(hr)); print('Teraz spusti tools/napatie-useky.py, doplní úseky bez troleja medzi stanicami.')
