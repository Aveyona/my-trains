#!/usr/bin/env python3
"""My Trains: povrch areálov pri trati (tráva, asfalt, svetlý betón a štrk) podľa leteckých snímok a parkoviská z OpenStreetMap.
Použitie:  python3 tools/kostoly/udaje.py rozbal          zoznam leteckých snímok do /tmp/kostoly (zip.json, tfw.json)
           python3 tools/arealy-plochy.py uzemie     areály do 150 m od koľají z tiles.openfreemap.org (tie isté kreslí hra)
           python3 tools/arealy-plochy.py beh [s]    prečíta z Ortofotomozaiky SR len potrebné časti listov a určí povrch; dá sa prerušiť a spustiť znova
           python3 tools/arealy-plochy.py zapis      zapíše assets/arealy, potom zvýšiť VER v src/arealy-povrch.js
Zdroje: © prispievatelia OpenStreetMap (ODbL), Ortofotomozaika SR © GKÚ Bratislava, NLC (CC BY 4.0). Snímky do hry ani do gitu nejdú. Treba numpy, opencv, shapely, pyproj, urllib3, mapbox-vector-tile a gcc.
Výstup: assets/arealy/x_y.json (dlaždice 11): o = začiatok v 1/200000 stupňa, p = [[druh, [dx, dy, …] obrys, diery…], …], posuny idú za sebou cez celú dlaždicu; druh 1 tráva, 2 asfalt, 3 svetlý betón alebo štrk, 4 hlina"""
import collections, glob, gzip, json, math, os, pickle, sys, numpy as np
KOR = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); W = '/tmp/arealy/'; n = 2 ** 14; KX, KY = 73000., 111200.; PAS = 150
DOPLNKY = [(48.4458, 17.7790, 480), (48.3555, 17.6430, 1000)] # areály ďalej od trate, ktoré majú povrch tiež mať [šírka, dĺžka, polomer m]: pevnosť Leopoldov, dodávatelia automobilky v Trnave; k nim areály na kúpu
DOPLNKY += [(q['la'], q['lo'], 3000 if q['id'] == 'haniska' else 1600 if 'Automobilka' in q['n'] else 900) for q in json.load(open(KOR + '/data/priemysel.json'))['p']]
DR = ('industrial', 'commercial', 'retail', 'railway', 'bus_station')
def uzemie():
    import urllib3, shapely, mapbox_vector_tile as mvt; from concurrent.futures import ThreadPoolExecutor; from shapely.geometry import LineString, shape; from shapely import STRtree
    ca = os.environ.get('SSL_CERT_FILE'); H = urllib3.ProxyManager(os.environ['HTTPS_PROXY'], maxsize=14, ca_certs=ca) if os.environ.get('HTTPS_PROXY') else urllib3.PoolManager(maxsize=14, ca_certs=ca); U = json.loads(H.request('GET', 'https://tiles.openfreemap.org/planet').data)['tiles'][0]; L = []; Tz = set()
    for f in glob.glob(KOR + '/assets/siet/*_*.json'):
        for e in json.load(open(f))['e']: p = np.array(e['p'], float).reshape(-1, 2).cumsum(0) / 1e7 * (KX, KY); L.append(LineString(p))
    for q in L:
        for x, y in shapely.get_coordinates(q.segmentize(100)):
            for a in (-PAS, 0, PAS):
                for b in (-PAS, 0, PAS): Tz.add((int(((x + a) / KX + 180) / 360 * n), int((1 - math.asinh(math.tan(math.radians((y + b) / KY))) / math.pi) / 2 * n)))
    def g(k):
        d = H.request('GET', U.format(z=14, x=k[0], y=k[1]), retries=4, timeout=40).data; d = gzip.decompress(d) if d[:2] == b'\x1f\x8b' else d; u = []
        if not d: return u
        t = mvt.decode(d, default_options={'y_coord_down': True}); M = lambda a: np.stack([((k[0] + a[:, 0] / 4096) / n * 360 - 180) * KX, np.degrees(np.arctan(np.sinh(np.pi * (1 - 2 * (k[1] + a[:, 1] / 4096) / n)))) * KY], 1)
        for l, C in (('landuse', DR), ('landcover', None)):
            for q in t.get(l, {}).get('features', []):
                if C is None or q['properties'].get('class') in C:
                    if q['geometry']['type'].endswith('Polygon'): u.append((q['properties'].get('class') if C else '-', shapely.transform(shape(q['geometry']).buffer(0), M)))
        return u
    def bud(k):
        d = H.request('GET', U.format(z=14, x=k[0], y=k[1]), retries=4, timeout=40).data; d = gzip.decompress(d) if d[:2] == b'\x1f\x8b' else d; t = mvt.decode(d, default_options={'y_coord_down': True}) if d else {}; M = lambda a: np.stack([((k[0] + a[:, 0] / 4096) / n * 360 - 180) * KX, np.degrees(np.arctan(np.sinh(np.pi * (1 - 2 * (k[1] + a[:, 1] / 4096) / n)))) * KY], 1)
        return [shapely.transform(shape(q['geometry']).buffer(0), M) for q in t.get('building', {}).get('features', []) if q['geometry']['type'].endswith('Polygon')]
    with ThreadPoolExecutor(14) as p: R = [q for r in p.map(g, sorted(Tz)) for q in r]
    P = shapely.union_all([q[1] for q in R if q[0] != '-']); LC = shapely.union_all([q[1] for q in R if q[0] == '-']); print('dlaždíc', len(Tz), 'areálov km2', round(P.area / 1e6))
    S = shapely.union_all([q.simplify(5).buffer(PAS, quad_segs=3) for q in L] + [shapely.Point(o * KX, a * KY).buffer(r) for a, o, r in DOPLNKY]); A = P.intersection(S).difference(LC); print('v páse bez porastu km2', round(A.area / 1e6, 1)); os.makedirs(W, exist_ok=True); TA = STRtree([q for q in A.geoms if q.area > 60]); B = []
    with ThreadPoolExecutor(14) as p:
        for r in p.map(bud, sorted(Tz)): B += [r[i] for i in np.unique(TA.query(r, predicate='intersects')[0])] if r else []
    pickle.dump((P, A, B), open(W + 'uzemie.pkl', 'wb')); print('budov', len(B))
    print({k: round(sum(q[1].intersection(S).area for q in R if q[0] == k) / 1e6, 1) for k in DR})
def povrch(im, uz, bu):
    """trieda povrchu po metroch: 1 tráva, 2 asfalt, 3 svetlý betón alebo štrk, 4 hlina; tieň a budovy dostanú triedu okolia"""
    import cv2; s = cv2.medianBlur(im, 5).astype(np.float32); B, G, R = s[..., 0], s[..., 1], s[..., 2]; l = s.mean(2) + 8; ex, w, gb = (2 * G - R - B) / l, (R - B) / l, (G - B) / l
    zl, rg = ((R + G) / 2 - B) / l, (R - G) / l; c = np.full(l.shape, 2, np.uint8); c[l > 150] = 3; c[((zl > .13) & (rg > .03) | (w > .17)) & (l > 75)] = 4; c[(ex > .27) | ((ex > .2) & (gb > .22)) | ((zl > .1) & (rg <= .02) & (ex > .12))] = 1 # aj suchá tráva je žltšia než betón
    sv = (ex < .12) & (s.max(2) > 3); ti = max(62, .56 * np.median(l[sv])) if sv.sum() > 500 else 62
    c[(l < ti) & (w < -.08) & (ex < .24)] = 0; c[(l < 62) & (c != 1) | (w < -.22) & (l < 112) & (ex < .2)] = 0; c[bu > 0] = 0; c[s.max(2) < 3] = 0 # tieň je modrastý
    z = c == 0
    if z.all(): return c * 0
    _, L = cv2.distanceTransformWithLabels(z.astype(np.uint8), cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL); m = np.zeros(L.max() + 1, np.uint8); m[L[~z]] = c[~z]; c = m[L]
    V = np.stack([cv2.GaussianBlur((c == i).astype(np.float32), (0, 0), 2.2) for i in range(1, 5)]); c = (V.argmax(0) + 1).astype(np.uint8); c[uz == 0] = 0; return c
def plochy(c):
    import cv2; O = []
    for i in range(1, 5):
        C, H = cv2.findContours((c == i).astype(np.uint8), cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
        for j in range(len(C)):
            if H[0][j][3] >= 0 or cv2.contourArea(C[j]) < 90: continue
            r = []; k = H[0][j][2]; J = [j]
            while k >= 0: J.append(k); k = H[0][k][0]
            for k in J:
                if k != j and cv2.contourArea(C[k]) < 60: continue
                q = cv2.approxPolyDP(C[k], 1.3, True)[:, 0]
                if len(q) > 2: r.append(q)
            if r and len(r[0]) > 2: O.append((i, r))
    return O
def beh(lim=1e9):
    import concurrent.futures as cf, threading, time, cv2, shapely; sys.path.insert(0, KOR + '/tools'); import letecke as T; cv2.setNumThreads(1); K = '/tmp/kostoly/'; P, A, B = pickle.load(open(W + 'uzemie.pkl', 'rb')); t = T.tr(); ti = T.tr(True); os.makedirs(W + 'listy', exist_ok=True); t0 = time.time()
    M = lambda a: np.stack(t.transform(a[:, 0] / KX, a[:, 1] / KY), 1); A = [shapely.transform(shapely.segmentize(q, 200), M) for q in A.geoms if q.area > 60]; B = [shapely.transform(b, M) for b in B]; SA, SB = shapely.STRtree(A), shapely.STRtree(B)
    TF = {(k, m): v for k, m, v in json.load(open(K + 'tfw.json'))}; Q = []
    for k, z in json.load(open(K + 'zip.json')).items():
        for l in z:
            v = TF.get((k, l[0][:-4])) if l[0].endswith('.tif') else None
            if v:
                q = [k, l, v[4] - v[0] / 2, v[5] - v[3] / 2, v[0]]; I = SA.query(shapely.box(q[2], q[3] - 2000, q[2] + 2500, q[3]), predicate='intersects')
                if len(I): Q.append((q, I))
    me = lambda q: W + 'listy/' + os.path.basename(q[1][0])[:-4] + '_' + q[0][:4] + '.json'; print('listov', len(Q), flush=True); Q = [q for q in Q if not os.path.exists(me(q[0]))]; h = [0, 0]; zam = threading.Semaphore(3); Q = Q[::-1] if os.environ.get('ODZADU') else Q
    def ras(L, q, val=1):
        m = np.zeros((2000, 2500), np.uint8)
        for g in L:
            for p in getattr(g, 'geoms', [g]):
                if p.geom_type == 'Polygon': cv2.fillPoly(m, [np.round((np.array(r.coords) - (q[2], q[3])) * (1, -1)).astype(np.int32) for r in (p.exterior, *p.interiors)], val)
        return m
    def u(z):
        q, I = z
        if time.time() - t0 > float(lim) or os.path.exists(me(q)): return
        try:
            uz = ras([A[i] for i in I], q); y, x = np.nonzero(cv2.resize(uz, (50, 40), interpolation=cv2.INTER_AREA) + (cv2.dilate(uz, np.ones((9, 9), np.uint8))[25::50, 25::50] > 0) > 0); d = {'k': [(q[2] + 50 * a + 25, q[3] - 50 * b - 25) for a, b in zip(x, y)], 'b': {}}
            if not uz.any(): O = []
            else:
                o = me(q)[:-5] + '.png'; im = cv2.imread(o) if os.path.exists(o) else None # zmenšenina na 1 m ostáva len v pracovnom priečinku, aby sa dal výpočet zopakovať
                if im is None:
                    im = T.pas(q[0], q[1], q, d); im = cv2.imdecode(np.frombuffer(T.clen(q[0], q[1]), np.uint8), 1) if im is None else im
                    im = cv2.resize(im[:8000, :10000], (2500, 2000), interpolation=cv2.INTER_AREA); im[cv2.dilate(uz, np.ones((9, 9), np.uint8)) == 0] = 0; cv2.imwrite(o, im)
                with zam: O = [(i, [np.round(np.stack(ti.transform(q[2] + r[:, 0] + .5, q[3] - r[:, 1] - .5), 1) * 1e6).astype(int).ravel().tolist() for r in R]) for i, R in plochy(povrch(im, uz, ras([B[i] for i in SB.query(shapely.box(q[2], q[3] - 2000, q[2] + 2500, q[3]))], q)))]
            json.dump(O, open(me(q) + '~', 'w'), separators=(',', ':')); os.rename(me(q) + '~', me(q)); h[0] += 1
        except Exception as e: h[1] += 1; h[1] < 6 and print(q[1][0], repr(e)[:200], flush=True)
        if h[0] % 20 == 0: print(h, '/', len(Q), round(time.time() - t0), 's', flush=True)
    with cf.ThreadPoolExecutor(6) as p: list(p.map(u, Q))
    print('KONIEC', h, len(Q), flush=True)
def zapis():
    import shapely; D = collections.defaultdict(list); C = collections.Counter(); os.makedirs(KOR + '/assets/arealy', exist_ok=True); lon = lambda x: x / 2048 * 360 - 180; lat = lambda y: math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * y / 2048)))); tx = lambda lo: int((lo + 180) / 360 * 2048); ty = lambda la: int((1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2 * 2048)
    for f in sorted(glob.glob(W + 'listy/*.json')):
        for i, R in json.load(open(f)):
            p = shapely.make_valid(shapely.Polygon(np.array(R[0]).reshape(-1, 2) / 1e6, [np.array(r).reshape(-1, 2) / 1e6 for r in R[1:]])); x0, y0, x1, y1 = p.bounds; C[i] += 1
            for a in range(tx(x0), tx(x1) + 1):
                for b in range(ty(y1), ty(y0) + 1): # plocha cez hranicu dlaždice sa rozdelí
                    q = p if tx(x0) == tx(x1) and ty(y0) == ty(y1) else p.intersection(shapely.box(lon(a), lat(b + 1), lon(a + 1), lat(b)))
                    for g in getattr(q, 'geoms', [q]):
                        if g.geom_type == 'Polygon' and g.area * KX * KY > 20: D['%d_%d' % (a, b)].append((i, [np.array(r.coords)[:-1] for r in (g.exterior, *g.interiors)]))
    for f in glob.glob(KOR + '/assets/arealy/*.json'): os.remove(f)
    for k, L in D.items():
        x, y = map(int, k.split('_')); o = [round(lon(x) * 2e5), round(lat(y + 1) * 2e5)]; O = []; z = np.array(o)
        for i, R in L:
            u = [i]
            for r in R:
                a = np.round(r * 2e5).astype(int); a = a[np.any(a != np.roll(a, 1, 0), 1)]
                if len(a) > 2: u.append(np.diff(a, axis=0, prepend=z[None]).ravel().tolist()); z = a[-1]
                elif len(u) == 1: break
            if len(u) > 1: O.append(u)
        json.dump({'o': o, 'p': O}, open(KOR + '/assets/arealy/%s.json' % k, 'w'), separators=(',', ':'))
    json.dump(sorted(D), open(KOR + '/src/arealy-zoznam.json', 'w'), separators=(',', ':')); print(dict(C), 'dlaždíc', len(D), 'MB', round(sum(os.path.getsize(f) for f in glob.glob(KOR + '/assets/arealy/*.json')) / 1e6, 1))
if __name__ == '__main__': {'uzemie': uzemie, 'beh': beh, 'zapis': zapis}[sys.argv[1]](*sys.argv[2:])
