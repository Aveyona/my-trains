#!/usr/bin/env python3
"""Vyradí z assets/okraj zmerané stromy, ktoré uprostred poľa v skutočnosti nie sú. Letecké meranie tam za strom označilo aj stĺp, stroj alebo plodinu.
Strom zmizne, len keď súhlasia dva nezávislé zdroje: satelit (assets/polia) tam aj všade dookola (3 × 3 body) vidí pole a mapa výšky porastov (© Meta a World Resources Institute, CC BY 4.0) nemá do 5 m porast aspoň 2 m vysoký.
Stromy z mapy OSM, budovy a ploty nemení. Dá sa spustiť znova, napríklad po novej výrobe okolia tratí; po zmene zvýšiť VER v src/okraj.js.
Použitie: python3 tools/stromy-polia.py [zapis] [vyradene.json]      bez „zapis“ len spočíta. Treba numpy, opencv, pillow a rasterio, trvá asi minútu."""
import os, sys, json, glob, math, collections, concurrent.futures as cf, importlib.util, numpy as np
from PIL import Image
T = os.path.dirname(os.path.abspath(__file__)); s = importlib.util.spec_from_file_location('koruny', T + '/koruny.py'); K = importlib.util.module_from_spec(s); s.loader.exec_module(K)
A = sys.argv[1:]; ZAPIS = 'zapis' in A; VON = next((a for a in A if a.endswith('.json')), None); N, ZP, W, M = 1024, 11, 256, 8
def satelit(k): # 1 = pole
    f = T + '/../assets/polia/%d/%d_%d.png' % (ZP, *k); return (np.asarray(Image.open(f).convert('RGB'))[..., 0] > 127) if os.path.exists(f) else None
F = sorted(glob.glob(T + '/../assets/okraj/*.json')); D = {}; P = []
for f in F:
    d = json.load(open(f)); s = np.array(d['s'], np.int64).reshape(-1, 4); D[f] = d
    if not len(s): continue
    lo = (d['o'][0] + np.cumsum(s[:, 0])) / 1e6; la = (d['o'][1] + np.cumsum(s[:, 1])) / 1e6; i = np.nonzero(s[:, 2] > 96)[0]; P += [(f, int(a), lo[a], la[a], int(s[a, 2]), int(s[a, 3])) for a in i]
lo = np.array([p[2] for p in P]); la = np.radians([p[3] for p in P]); X = np.floor((lo + 180) / 360 * 2 ** ZP * N).astype(int); Y = np.floor((1 - np.arcsinh(np.tan(la)) / math.pi) / 2 * 2 ** ZP * N).astype(int)
pole = np.ones(len(P), bool); G = {}
for a in (-1, 0, 1):
    for b in (-1, 0, 1):
        x, y = X + a, Y + b; kl = (x >> 10) * 4096 + (y >> 10)
        for k in np.unique(kl):
            m = kl == k; t = (int(k) // 4096, int(k) % 4096)
            if t not in G: G[t] = satelit(t)
            pole[m] &= G[t][y[m] & 1023, x[m] & 1023] if G[t] is not None else False
C = (np.radians(lo) * K.R + K.O) / K.PX; R = (K.O - np.log(np.tan(math.pi / 4 + la / 2)) * K.R) / K.PX; O = collections.defaultdict(list)
for i in np.nonzero(pole)[0]: O[int(C[i]) // W, int(R[i]) // W].append(int(i))
print('zmeraných', len(P), 'uprostred polí', int(pole.sum()), 'okien', len(O), flush=True)
def okno(k):
    for _ in range(4):
        try: H = K.vyrez(k[0] * W - M, k[1] * W - M, W + 2 * M, W + 2 * M); break
        except Exception: K.T.__dict__.pop('m', 0)
    else: return None
    o = []
    for i in O[k]:
        c, r = int(C[i]) - k[0] * W + M, int(R[i]) - k[1] * W + M
        if H[max(0, r - 6):r + 7, max(0, c - 6):c + 7].max() < 2: o.append(i)
    return o
prec = []; zle = 0
with cf.ThreadPoolExecutor(24) as p:
    for o in p.map(okno, sorted(O)):
        if o is None: zle += 1
        else: prec += o
print('bez porastu', len(prec), 'z toho kríky a malé stromy do 3 m', sum(P[i][5] < 300 / 10 for i in prec), '| neprečítané okná', zle)
if VON: json.dump([[round(P[i][2], 6), round(P[i][3], 6), P[i][4], P[i][5]] for i in prec], open(VON, 'w'))
if ZAPIS:
    if zle: sys.exit('Niektoré okná sa neprečítali, nič sa nezapísalo. Spusti to znova.')
    U = collections.defaultdict(set)
    for i in prec: U[P[i][0]].add(P[i][1])
    for f, u in U.items():
        s = D[f]['s']; n = []; dx = dy = 0
        for i in range(len(s) // 4):
            a, b, t, h = s[4 * i:4 * i + 4]; dx += a; dy += b
            if i not in u: n += [dx, dy, t, h]; dx = dy = 0
        D[f]['s'] = n; json.dump(D[f], open(f, 'w'), separators=(',', ':'), ensure_ascii=False)
    print('zapísané súbory', len(U))
