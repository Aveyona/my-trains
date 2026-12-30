#!/usr/bin/env python3
"""My Trains: skutočne holá časť veľkých lomov. OpenStreetMap má ako lom často celé povolené územie, aj keď je väčšina les, a hra by celý kopec natrela na sivo (Strečno: 177 ha, holých asi štvrtina).
Použitie:  python3 tools/lomy.py [najmenej ha = 20] [najviac km od trate = 8]   zapíše assets/lomy.json, ktorý číta src/lomy.js; potom zvýš VER v src/lomy.js
Pred prvým použitím: python3 tools/kostoly/udaje.py rozbal (zoznam leteckých snímok). OBR=priečinok uloží náhľady na kontrolu okom (do gitu nepatria). LOM=šírka,dĺžka = len jeden lom, ostatné v súbore ostanú.
Výstup: [[obrys lomu z mapy: západ, juh, východ, sever], [holé plochy ako mnohouholníky lon, lat, … v 1e-5 stupňa]].
Zdroje: © prispievatelia OpenStreetMap (ODbL), Ortofotomozaika SR 1. cyklus © GKÚ Bratislava, NLC (CC BY 4.0). Treba numpy, opencv, shapely, scipy, pyproj, urllib3, mapbox-vector-tile."""
import glob, gzip, json, math, os, sys, collections, numpy as np, cv2
from concurrent.futures import ThreadPoolExecutor
KOR = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); W = os.environ.get('KOSTOLY', '/tmp/kostoly').rstrip('/') + '/'; MB = 2.; n = 4096
RUCNE = {(48.9750, 19.7554): 'mapa', (48.4146, 18.4448): 'mapa', (48.2274, 17.5408): 'nič'} # po kontrole okom: tmavý kameň sa od lesa farbou nelíši, ostáva obrys z mapy; na treťom mieste je lúka
def zoznam(ha, km):
    import urllib3, mapbox_vector_tile as mvt, shapely; from shapely.geometry import shape; from scipy.spatial import cKDTree
    ca = os.environ.get('SSL_CERT_FILE'); H = urllib3.ProxyManager(os.environ['HTTPS_PROXY'], maxsize=12, ca_certs=ca) if os.environ.get('HTTPS_PROXY') else urllib3.PoolManager(maxsize=12, ca_certs=ca)
    U = json.loads(H.request('GET', 'https://tiles.openfreemap.org/planet').data)['tiles'][0]; ty = lambda la: (1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2 * n
    K = cKDTree(np.array([(e['p'][0] / 1e7 * 73, e['p'][1] / 1e7 * 111.2) for f in glob.glob(KOR + '/assets/siet/*_*.json') for e in json.load(open(f))['e']]))
    def g(k):
        d = H.request('GET', U.format(z=12, x=k[0], y=k[1]), retries=3).data; d = gzip.decompress(d) if d[:2] == b'\x1f\x8b' else d
        f = lambda a: np.stack([(k[0] + a[:, 0] / 4096) / n * 360 - 180, np.degrees(np.arctan(np.sinh(np.pi * (1 - 2 * (k[1] + a[:, 1] / 4096) / n))))], 1)
        return [shapely.transform(shape(q['geometry']).buffer(0), f) for q in (mvt.decode(d, default_options={'y_coord_down': True}).get('landuse', {}).get('features', []) if d else []) if q['properties'].get('class') == 'quarry']
    T = [(x, y) for x in range(int((16.8 + 180) / 360 * n), int((22.6 + 180) / 360 * n) + 1) for y in range(int(ty(49.65)), int(ty(47.7)) + 1)]
    with ThreadPoolExecutor(12) as p: G = shapely.union_all([q.buffer(1e-5) for r in p.map(g, T) for q in r])
    return [q for q in G.geoms if q.area * 73 * 111.2 * 100 >= ha and K.query((q.centroid.x * 73, q.centroid.y * 111.2))[0] < km]
def main(ha=20, km=8):
    import shapely; from shapely.geometry import Polygon; sys.path.insert(0, KOR + '/tools'); import letecke as Q
    L = zoznam(float(ha), float(km)); J0 = os.environ.get('LOM'); L = [q for q in L if not J0 or math.dist((q.centroid.y, q.centroid.x), eval(J0)) < .02]; t = Q.tr(); E = {(k, m): v for k, m, v in json.load(open(W + 'tfw.json'))}; Z = json.load(open(W + 'zip.json')); S = []; T = collections.defaultdict(list)
    for i, q in enumerate(L):
        P = shapely.transform(q, lambda a: np.stack(t.transform(a[:, 0], a[:, 1]), 1)).buffer(25); x0, y0, x1, y1 = P.bounds; S.append((P, x0, y1, np.zeros((int((y1 - y0) / MB) + 1, int((x1 - x0) / MB) + 1, 3), np.uint8)))
        for k in Z:
            for l in Z[k]:
                v = E.get((k, l[0][:-4])) if l[0].endswith('.tif') else None
                if v and v[4] < x1 and v[4] + 2500 > x0 and v[5] > y0 and v[5] - 2000 < y1: T[k, l[0]].append((i, l, v))
    os.makedirs(W + 'lomy', exist_ok=True); print('lomov', len(L), 'snímok', len(T), flush=True)
    def sn(a):
        (k, _), J = a; c = W + 'lomy/' + a[0][1].replace('/', '_')[:-4] + '.png'
        if not os.path.exists(c): # celá snímka má vyše 100 MB, zmenšenina ostane v pracovnom priečinku
            for _ in range(3):
                try: im = cv2.imdecode(np.frombuffer(Q.clen(k, J[0][1]), np.uint8), cv2.IMREAD_REDUCED_COLOR_8); cv2.imwrite(c, im); break
                except Exception as e: print(a[0][1], str(e)[:80], flush=True)
        im = cv2.imread(c)
        if im is None: return print('snímka sa nedá čítať', a[0])
        for i, l, v in J:
            P, x0, y1, O = S[i]; g = v[0] * 8; yy, xx = np.mgrid[0:O.shape[0], 0:O.shape[1]]; c = (x0 + (xx + .5) * MB - v[4]) / g; d = (v[5] - y1 + (yy + .5) * MB) / g; m = (c >= 0) & (c < im.shape[1]) & (d >= 0) & (d < im.shape[0]) & ~O.any(2); O[m] = im[d[m].astype(int), c[m].astype(int)]
    with ThreadPoolExecutor(6) as p: list(p.map(sn, T.items()))
    R = []; el = lambda r: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1, 2 * r + 1))
    for q, (P, x0, y1, O) in zip(L, S):
        c, s = q.centroid, q.area * 73 * 111.2 * 100
        v = next((v for (la, lo), v in RUCNE.items() if math.dist((la, lo), (c.y, c.x)) < .004), None)
        if v == 'mapa': continue
        if v == 'nič': R.append([[round(v * 1e5) for v in q.bounds], []]); continue
        if (O.any(2)).mean() < .95: print('%.4f,%.4f bez snímky, ostáva podľa mapy' % (c.y, c.x)); continue
        b, g, r = cv2.split(cv2.GaussianBlur(O, (5, 5), 0).astype(np.float32)); m = np.zeros(O.shape[:2], np.uint8)
        for p in getattr(P, 'geoms', [P]): cv2.fillPoly(m, [np.array([((x - x0) / MB, (y1 - y) / MB) for x, y in p.exterior.coords]).round().astype(np.int32)], 1)
        h = ((r > .86 * g) & (.3 * r + .6 * g + .1 * b > 100)).astype(np.uint8) * m # holá skala a štrk nie sú zelené
        h = cv2.morphologyEx(cv2.morphologyEx(h, cv2.MORPH_OPEN, el(2)), cv2.MORPH_CLOSE, el(14)) # tieň pod etážami patrí k lomu
        h = cv2.morphologyEx(h, cv2.MORPH_OPEN, el(4)); C, hi = cv2.findContours(h, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE); M = []; A = 0
        for k in C:
            a = cv2.contourArea(k) * MB * MB / 1e4
            if a < .4: continue
            k = cv2.approxPolyDP(k, 2.2, True)[:, 0].astype(float)
            if len(k) < 3: continue
            A += a; lo, la = t.transform(x0 + (k[:, 0] + .5) * MB, y1 - (k[:, 1] + .5) * MB, direction='INVERSE'); M.append([int(v) for v in np.stack([lo, la], 1).__mul__(1e5).round().ravel()])
        R.append([[round(v * 1e5) for v in q.bounds], M]); print('%.4f,%.4f mapa %d ha, holých %d ha' % (c.y, c.x, s, A))
        if os.environ.get('OBR'): cv2.drawContours(O, C, -1, (0, 0, 255), 3); cv2.polylines(O, [np.array([((x - x0) / MB, (y1 - y) / MB) for x, y in p.exterior.coords]).round().astype(np.int32) for p in getattr(P, 'geoms', [P])], True, (0, 255, 255), 2); cv2.imwrite(os.environ['OBR'] + '/%.4f_%.4f.jpg' % (c.y, c.x), O)
    if J0 and os.path.exists(KOR + '/assets/lomy.json'): U = {tuple(q[0]) for q in R}; R = [q for q in json.load(open(KOR + '/assets/lomy.json')) if tuple(q[0]) not in U] + R
    json.dump(R, open(KOR + '/assets/lomy.json', 'w'), separators=(',', ':')); print('zapísaných', len(R))
if __name__ == '__main__': main(*sys.argv[1:])
