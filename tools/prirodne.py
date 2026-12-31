#!/usr/bin/env python3
"""My Trains: športové areály bez koseného trávnika (motokros, strelnice, letiská modelov, jazdiarne). Mapa ich vedie ako ihrisko a hra ich natierala farbou futbalového trávnika.
Použitie:  python3 tools/prirodne.py zoznam.json [šírka,dĺžka]   zoznam vyrobí tools/prirodne-zoznam.mjs; zapíše assets/prirodne.json, ktorý číta src/prirodne.js; potom zvýš VER v src/prirodne.js
Pred prvým použitím: python3 tools/kostoly/udaje.py rozbal (zoznam leteckých snímok). OBR=priečinok uloží náhľady na kontrolu okom (do gitu nepatria). Dá sa prerušiť a spustiť znova.
Výstup: [[obrys areálu: západ, juh, východ, sever v 1e-6 stupňa], [[farba holej zeme, obvod, diera…] …]], body sú rozdiely voči predošlému bodu (prvý voči juhozápadnému rohu). Dráhy a holá zem sú z leteckej snímky.
Zdroje: © prispievatelia OpenStreetMap (ODbL), Ortofotomozaika SR 1. cyklus © GKÚ Bratislava, NLC (CC BY 4.0). Treba numpy, opencv, shapely, pyproj, rasterio."""
import json, math, os, sys, numpy as np, cv2, shapely
from concurrent.futures import ThreadPoolExecutor
from shapely.geometry import Polygon
KOR = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); W = os.environ.get('KOSTOLY', '/tmp/kostoly').rstrip('/') + '/'; sys.path.insert(0, KOR + '/tools'); import letecke as Q
MB = .5; NAJM = 900 # m na bod, najmenšia plocha areálu v m²
LUKA = [(48.3369, 17.9896), (48.3749, 18.2864)] # po kontrole okom: strnisko, nie holá zem
t = Q.tr(); E = {(k, m): v for k, m, v in json.load(open(W + 'tfw.json'))}; Z = json.load(open(W + 'zip.json')); C = W + 'prirodne/'; os.makedirs(C, exist_ok=True)
def snimka(x0, y0, x1, y1, w, h, c):
    if os.path.exists(c): return cv2.imread(c)
    O = np.zeros((h, w, 3), np.uint8); x, y = (x0 + x1) / 2, (y0 + y1) / 2
    for k in Z:
        for l in Z[k]:
            v = E.get((k, l[0][:-4])) if l[0].endswith('.tif') else None
            if not v or not (v[4] < x1 and v[4] + 2500 > x0 and v[5] > y0 and v[5] - 2000 < y1): continue
            q = [k, l, v[4] - v[0] / 2, v[5] - v[3] / 2, v[0]]; K = [(a, b) for a in np.arange(x0, x1 + 80, 80) for b in np.arange(y0, y1 + 80, 80)]
            for _ in range(3):
                try:
                    im = Q.pas(k, l, q, {'k': K, 'b': {}})
                    if im is None: im = cv2.imdecode(np.frombuffer(Q.clen(k, l), np.uint8), 1)
                    break
                except Exception as e: im = None; print(l[0], str(e)[:80], flush=True)
            if im is None: continue
            yy, xx = np.mgrid[0:h, 0:w]; a = ((x0 + (xx + .5) * MB - q[2]) / q[4]).astype(int); b = ((q[3] - y1 + (yy + .5) * MB) / q[4]).astype(int); im = cv2.blur(im, (2, 2)); m = (a >= 0) & (a < im.shape[1]) & (b >= 0) & (b < im.shape[0]) & ~O.any(2); O[m] = im[b[m], a[m]]
    if O.any(2).mean() > .9: cv2.imwrite(c, O)
    return O
def areal(a):
    g, druh, meno = a; c = g.centroid; P = shapely.transform(g, lambda u: np.stack(t.transform(u[:, 0], u[:, 1]), 1)); x0, y0, x1, y1 = P.buffer(4).bounds; w, h = int((x1 - x0) / MB) + 1, int((y1 - y0) / MB) + 1
    B = [round(v * 1e6) for v in g.bounds]; O = snimka(x0, y0, x1, y1, w, h, C + '%.5f_%.5f.png' % (c.y, c.x)); kde = '%.5f,%.5f %s %s %d m²' % (c.y, c.x, druh, meno, P.area)
    if O.any(2).mean() < .9: print(kde, 'bez snímky, len lúka', flush=True); return [B, []]
    if any(math.dist((c.y, c.x), q) < .001 for q in LUKA): return [B, []]
    m = np.zeros((h, w), np.uint8)
    for p in getattr(P, 'geoms', [P]): cv2.fillPoly(m, [np.array([((x - x0) / MB, (y1 - y) / MB) for x, y in p.exterior.coords]).round().astype(np.int32)], 1)
    b, z, r = cv2.split(cv2.GaussianBlur(O, (0, 0), 1.6).astype(np.float32)); el = lambda n: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * n + 1, 2 * n + 1))
    H = ((r > .935 * z) & (r > 1.06 * b) & (.3 * r + .6 * z + .1 * b > 118)).astype(np.uint8) * m; H = cv2.morphologyEx(cv2.morphologyEx(H, cv2.MORPH_CLOSE, el(3)), cv2.MORPH_OPEN, el(4)) # holá zem je svetlá a nie je zelená
    K, hi = cv2.findContours(H, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_SIMPLE); M = []; A = 0
    def kruh(k):
        k = cv2.approxPolyDP(k, 1.5, True)[:, 0].astype(float)
        if len(k) < 3: return None
        lo, la = t.transform(x0 + (k[:, 0] + .5) * MB, y1 - (k[:, 1] + .5) * MB, direction='INVERSE'); q = np.stack([lo, la], 1).__mul__(1e6).round().astype(int); return np.diff(q, axis=0, prepend=[B[:2]]).ravel().tolist()
    for i, k in enumerate(K):
        if hi[0][i][3] >= 0 or cv2.contourArea(k) * MB * MB < 40: continue
        o = kruh(k)
        if not o: continue
        D = [j for j in range(len(K)) if hi[0][j][3] == i and cv2.contourArea(K[j]) * MB * MB > 15]; s = np.zeros((h, w), np.uint8); cv2.drawContours(s, [k] + [K[j] for j in D], -1, 1, -1); f = np.median(O[(s & H) > 0], 0); f = f * (.8, .93, 1) * min(1, 138 / f[2]); A += cv2.contourArea(k) * MB * MB # snímky sú presvetlené a do zelena, hra má tmavšiu a hnedšiu zem
        M.append(['#%02x%02x%02x' % tuple(int(v) for v in f[::-1]), o] + [q for q in map(kruh, [K[j] for j in D]) if q])
    print(kde, 'holých', int((H > 0).sum() * MB * MB), 'm²', len(M), flush=True)
    if os.environ.get('OBR'): V = O.copy(); cv2.drawContours(V, K, -1, (0, 0, 255), 1); cv2.imwrite(os.environ['OBR'] + '/%s_%.4f_%.4f.jpg' % (druh.split(';')[0], c.y, c.x), np.hstack([O, V]))
    return [B, M]
def main(z, len_=None):
    J = json.load(open(z)); G = shapely.union_all([Polygon(q['R']).buffer(2e-6) for q in J['O']]); V = [Polygon(r).buffer(1e-6) for r in J['P']]; T = shapely.STRtree(V); L = []
    for g in getattr(G, 'geoms', [G]):
        q = next(q for q in J['O'] if g.intersects(Polygon(q['R']).buffer(0))); casti = [V[i] for i in T.query(g) if V[i].intersects(g)]; g = shapely.union_all([g] + [v for v in casti if v.centroid.within(g) or shapely.box(*g.bounds).touches(v)]); g = max(getattr(g, 'geoms', [g]), key=lambda u: u.area) # časť areálu v susednej dlaždici nemá druh
        if g.area * 111.2e3 * 73.9e3 >= NAJM: L.append((g, q['d'], q['m']))
    if len_: la, lo = map(float, len_.split(',')); L = [q for q in L if math.dist((q[0].centroid.y, q[0].centroid.x), (la, lo)) < .004]
    print('areálov', len(L), flush=True)
    with ThreadPoolExecutor(5) as p: R = list(p.map(areal, L))
    c = KOR + '/assets/prirodne.json'
    if len_ and os.path.exists(c): U = {tuple(q[0]) for q in R}; R = [q for q in json.load(open(c)) if tuple(q[0]) not in U] + R
    json.dump(R, open(c, 'w'), separators=(',', ':')); print('zapísaných', len(R), os.path.getsize(c) // 1024, 'kB')
if __name__ == '__main__': main(*sys.argv[1:])
