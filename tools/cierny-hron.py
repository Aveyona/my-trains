#!/usr/bin/env python3
"""My Trains: doplnky k dnešnej mape Čiernohronskej železnice, zapíše tools/cierny-hron.json, z ktorého číta tools/uzkorozchodne.py --chz.

Použitie: python3 -I tools/cierny-hron.py <priečinok na dlaždice> [obrázok.png]
1. stará trasa z filmu Nevera po slovensky (zrušená 1982): od dnešného konca vo Vydrovskej doline hore do Prostrednej doliny po sklad dreva.
   Miesta záberov: https://www.filmovamista.cz/2791-1--Nevera (48.72165,19.62400; 48.70984,19.60923; 48.69998,19.59285). Trať viedla dnom doliny, kde je dnes lesná cesta;
   presná os sa nezachovala. Preto je ODHAD: os ide po rovnom dne podľa lidarových výšok (Mapterhorn z16) na strane potoka, 3,6 až 9 m od osi dnešnej cesty.
2. obchádzka koľaje pri sklade dreva (na nakládku a objetie vlaku): ODHAD, záber ukazuje viac koľají, dĺžka nie je doložená.
3. ulica v Hronci, kde mapa koľaj na 160 m vynecháva (úsek mimo prevádzky): spojené popri ceste.
"""
import heapq, json, math, os, subprocess, sys, collections
import numpy as np, mapbox_vector_tile as MVT
from PIL import Image
from scipy.ndimage import gaussian_filter1d as hlad
from shapely.geometry import LineString, box
ST_ = box(0, 0, 4096, 4096)
def orez(c): q = LineString(c).intersection(ST_); return [list(g.coords) for g in getattr(q, 'geoms', [q]) if g.geom_type == 'LineString' and not g.is_empty]
T = sys.argv[1]; Z = 14; n = 2 ** Z; KX, KY = 73480.0, 111210.0; LO, LA = 19.63, 48.72; XY = lambda lo, la: ((lo - LO) * KX, (la - LA) * KY); LL = lambda p: (LO + p[0] / KX, LA + p[1] / KY)
ty = lambda la: (1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2
URL = None; os.makedirs(T + '/dem16', exist_ok=True)
def stiahni(f, u):
    if not os.path.exists(f): subprocess.run(['curl', '-fsS', '--compressed', '--retry', '4', '-o', f, u], check=True)
CES = []; POT = []
for x in range(9078, 9087):
    for y in range(5641, 5651):
        f = f'{T}/{x}_{y}.pbf'
        if not os.path.exists(f):
            URL = URL or json.loads(subprocess.check_output(['curl', '-fsS', 'https://tiles.openfreemap.org/planet']))['tiles'][0]; stiahni(f, URL.format(z=Z, x=x, y=y))
        d = MVT.decode(open(f, 'rb').read(), default_options={'y_coord_down': True}); P = lambda p: XY(360 * (x + p[0] / 4096) / n - 180, math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (y + p[1] / 4096) / n)))))
        for l, o in (('transportation', CES), ('waterway', POT)):
            for q in d.get(l, {'features': []})['features']:
                g = q['geometry']; p = q['properties']
                if l == 'transportation' and p['class'] not in ('track', 'service', 'minor'): continue
                for c in [g['coordinates']] if g['type'] == 'LineString' else g['coordinates'] if g['type'] == 'MultiLineString' else []: o += [[P(v) for v in w] for w in orez(c)]
kl = lambda p: (round(p[0] / 1.5), round(p[1] / 1.5)); adj = collections.defaultdict(dict); pos = {}
for c in CES:
    for a, b in zip(c, c[1:]):
        k, m = kl(a), kl(b); pos.setdefault(k, a); pos.setdefault(m, b)
        if k != m: d = math.dist(a, b); adj[k][m] = min(d, adj[k].get(m, 1e9)); adj[m][k] = adj[k][m]
uz = list(pos)
for i, a in enumerate(uz):  # švy dlaždíc
    if len(adj[a]) == 1:
        for b in uz:
            if b != a and math.dist(pos[a], pos[b]) < 4: adj[a][b] = adj[b][a] = math.dist(pos[a], pos[b])
naj = lambda lo, la: min(uz, key=lambda k: math.dist(pos[k], XY(lo, la)))
def cesta(a, b):
    h, D = [(0, a, None)], {}
    while h:
        d, k, z = heapq.heappop(h)
        if k in D: continue
        D[k] = z
        if k == b: break
        for m, w in adj[k].items(): heapq.heappush(h, (d + w, m, k))
    o = [b]
    while D[o[-1]]: o.append(D[o[-1]])
    return [pos[k] for k in o[::-1]]
W = [(19.62318, 48.72090), (19.60923, 48.70984), (19.59285, 48.69998), (19.5923, 48.6988)]; C = [naj(*w) for w in W]; R = []
for a, b in zip(C, C[1:]): R += cesta(a, b)[1 if R else 0:]
S = np.r_[0, np.cumsum([math.dist(a, b) for a, b in zip(R, R[1:])])]; s = np.arange(0, S[-1], 8); R = np.c_[np.interp(s, S, [p[0] for p in R]), np.interp(s, S, [p[1] for p in R])]
t = np.gradient(np.c_[hlad(R[:, 0], 2), hlad(R[:, 1], 2)], axis=0); t /= np.hypot(*t.T)[:, None]; N = np.c_[-t[:, 1], t[:, 0]]  # vľavo od smeru hore dolinou je potok (juhovýchod)
DM = {}
def vyska(p):
    lo, la = LL(p); u = (lo + 180) / 360 * 2 ** 16 * 512 - .5; v = ty(la) * 2 ** 16 * 512 - .5; i, j = int(u), int(v); k = (i // 512, j // 512)
    if k not in DM: f = f'{T}/dem16/{k[0]}_{k[1]}.webp'; stiahni(f, f'https://tiles.mapterhorn.com/16/{k[0]}/{k[1]}.webp'); a = np.asarray(Image.open(f).convert('RGB')).astype(float); DM[k] = a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
    return DM[k][j % 512, i % 512]
O = np.arange(3.6, 9.1, .6); cena = np.zeros((len(R), len(O)))
for i, (p, m) in enumerate(zip(R, N)):
    h = np.array([vyska(p + m * o) for o in np.arange(0, 11, .6)]); dno = np.median(h[4:12])
    for k, o in enumerate(O): q = h[int(o / .6) - 2:int(o / .6) + 3]; cena[i, k] = min(3, np.ptp(q) * 2) + min(3, abs(np.median(q) - dno) * 2) + .12 * (o - 3.6)
D = cena[0].copy(); Bk = []  # plynulý posun: medzi bodmi najviac 0,6 m
for i in range(1, len(R)): M = np.array([[D[a] + abs(a - b) * 1.2 if abs(a - b) < 2 else 1e9 for a in range(len(O))] for b in range(len(O))]); Bk.append(M.argmin(1)); D = M.min(1) + cena[i]
k = int(D.argmin()); o = [k]
for b in Bk[::-1]: k = int(b[k]); o.append(k)
off = hlad(O[np.array(o[::-1])], 3); H = R + N * off[:, None]; H = np.c_[hlad(H[:, 0], 1.2), hlad(H[:, 1], 1.2)]
zac = [XY(19.62485, 48.72254), XY(19.6241, 48.72195), XY(19.6237, 48.72148)]; H = [tuple(p) for p in H if math.dist(p, zac[-1]) > 25 and p[1] < zac[-1][1]]; A = zac + H
dl = sum(math.dist(a, b) for a, b in zip(A, A[1:])); sk = XY(19.59266, 48.69986); d = [math.dist(p, sk) for p in A]; i0 = int(np.argmin(d)); print('stará trasa %.0f m, pri sklade dreva %.1f m od bodu 48.69986,19.59266 (%s), výška %.0f až %.0f m' % (dl, d[i0], '%.5f,%.5f' % LL(A[i0])[::-1], vyska(A[0]), vyska(A[-1])))
v = [vyska(p) for p in A]; g = [abs(b - a) / (8 * 12) for a, b in zip(hlad(v, 3), hlad(v, 3)[12:])]; print('najväčší sklon dna na 100 m: %.0f promile' % (max(g) * 1000), '| odstup od cesty %.1f až %.1f m' % (off.min(), off.max()))
# obchádzka pri sklade: 7 bodov pred skladom až po 6 bodov za ním, 3,4 m vedľa hlavnej koľaje k potoku (východ, vľavo od smeru jazdy hore); nakladá sa na hlavnej koľaji pri kopách
a, b = i0 - 10, min(len(A) - 3, i0 + 7); Q = [A[a]]
for i in range(a + 1, b): p, q = A[i - 1], A[i + 1]; l = math.dist(p, q); w = min(1, (i - a) / 3, (b - i) / 3) * 3.4; Q.append((A[i][0] - (q[1] - p[1]) / l * w, A[i][1] + (q[0] - p[0]) / l * w))
Q.append(A[b]); print('obchádzka pri sklade %.0f m' % sum(math.dist(x, y) for x, y in zip(Q, Q[1:])))
kod = lambda L: [[round(v, 7) for v in LL(p)] for p in L]
json.dump(dict(hist=kod(A), obch=kod(Q), hronec=[[19.5813, 48.79712], [19.58138, 48.79703], [19.58168, 48.79676], [19.5820, 48.79632], [19.58243, 48.79588], [19.58252, 48.79545]], zliev=[[19.57991, 48.79842], [19.58014, 48.79837]]), open(os.path.dirname(os.path.abspath(__file__)) + '/cierny-hron.json', 'w'), separators=(',', ':'))
