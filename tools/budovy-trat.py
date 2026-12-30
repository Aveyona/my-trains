#!/usr/bin/env python3
"""My Trains: budovy do 100 m od koľají podľa merania. Budove, ktorú assets/okraj nepozná alebo nemá jej výšku, doplní druh, výšku a tvar strechy; panelákom, úžitkovým budovám a obchodom výšku a strechu overí.
Použitie:  python3 tools/budovy-trat.py hladaj    prejde pôdorysy z tiles.openfreemap.org (tie isté kreslí hra) a pripraví zoznam na meranie
           v /tmp/orto/li: rm -f DMP1.dat DMP1_ok.npy; PYTHONPATH=. python3 <tools>/vysky.py beh DMP1 10    (prvá príprava je v tools/vysky-hal.py)
           VYSTUP=/tmp/budovy-trat/m.json python3 tools/vysky-hal.py zmeraj
           python3 tools/budovy-trat.py vyber     vyberie zmeny do tools/budovy-trat.json: [lon, lat, druh nového záznamu alebo 0, strecha, odkvap dm, strecha dm]
           python3 tools/budovy-trat.py zapis     zapíše ich do assets/okraj (dá sa opakovať); potom fasady.py, odhad-farieb.py, stromy-polia.py zapis a zvýšiť VER v src/okraj.js
Zdroje: © prispievatelia OpenStreetMap (ODbL), DMP 1.0 © ÚGKK SR (CC BY 4.0). Treba numpy, scipy, shapely, pyproj, urllib3, mapbox-vector-tile."""
import collections, glob, gzip, json, math, os, pickle, sys, numpy as np
KOR = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); J = KOR + '/tools/budovy-trat.json'; W = '/tmp/budovy-trat/'; LI = '/tmp/orto/li/'; n = 2 ** 14; KX, KY = 73000., 111200.
DOM, GARAZ, PANELAK, HALA, SKLAD, BUDA, UZITOK, OBCHOD = 1, 2, 3, 4, 5, 7, 11, 10
def zaznamy():
    for f in sorted(glob.glob(KOR + '/assets/okraj/*.json')):
        d = json.load(open(f)); b = d['b']; X, Y = d['o']; L = []
        for j in range(0, len(b), 10): X += b[j]; Y += b[j + 1]; L.append((X, Y, j))
        yield f, d, L
def hladaj():
    import urllib3, shapely, mapbox_vector_tile as mvt; from concurrent.futures import ThreadPoolExecutor; from shapely.geometry import Polygon, LineString, shape; from shapely import STRtree; from scipy.spatial import cKDTree
    from pyproj import CRS, Transformer; from pyproj.aoi import AreaOfInterest
    ca = os.environ.get('SSL_CERT_FILE'); H = urllib3.ProxyManager(os.environ['HTTPS_PROXY'], maxsize=14, ca_certs=ca) if os.environ.get('HTTPS_PROXY') else urllib3.PoolManager(maxsize=14, ca_certs=ca); U = json.loads(H.request('GET', 'https://tiles.openfreemap.org/planet').data)['tiles'][0]; L = []; Tz = set()
    for f in glob.glob(KOR + '/assets/siet/*_*.json'):
        for e in json.load(open(f))['e']: p = np.array(e['p'], float).reshape(-1, 2).cumsum(0) / 1e7 * (KX, KY); L.append(LineString(p))
    for q in L:
        for x, y in shapely.get_coordinates(q.segmentize(100)):
            for a in (-120, 0, 120):
                for b in (-120, 0, 120): Tz.add((int(((x + a) / KX + 180) / 360 * n), int((1 - math.asinh(math.tan(math.radians((y + b) / KY))) / math.pi) / 2 * n)))
    def g(k):
        d = H.request('GET', U.format(z=14, x=k[0], y=k[1]), retries=4, timeout=40).data; d = gzip.decompress(d) if d[:2] == b'\x1f\x8b' else d; o = []; u = []
        if not d: return o, u
        t = mvt.decode(d, default_options={'y_coord_down': True}); M = lambda a: np.stack([((k[0] + a[:, 0] / 4096) / n * 360 - 180) * KX, np.degrees(np.arctan(np.sinh(np.pi * (1 - 2 * (k[1] + a[:, 1] / 4096) / n)))) * KY], 1)
        for q in t.get('building', {}).get('features', []):
            G = q['geometry']
            for r in [G['coordinates']] if G['type'] == 'Polygon' else G['coordinates'] if G['type'] == 'MultiPolygon' else []: a = np.array(r[0], float); o.append((Polygon(M(a)).buffer(0), q['properties'].get('render_height') or 0, a.min() <= -63 or a.max() >= 4159))
        for q in t.get('landuse', {}).get('features', []):
            if q['properties'].get('class') in ('industrial', 'railway', 'quarry', 'commercial', 'retail', 'residential'): u.append((q['properties']['class'], shapely.transform(shape(q['geometry']).buffer(0), M)))
        return o, u
    with ThreadPoolExecutor(14) as p: R = list(p.map(g, Tz))
    B = [q for r in R for q in r[0] if not q[0].is_empty]; LU = [q for r in R for q in r[1]]; Z = [q for q in B if q[2]]; B = [q for q in B if not q[2]]; P = [q[0] for q in Z]; par = list(range(len(Z)))
    def fi(i):
        while par[i] != i: par[i] = par[par[i]]; i = par[i]
        return i
    for i, j in zip(*STRtree(P).query(P, predicate='intersects')): # budova na hranici dlaždíc je v mape rozrezaná, hra ju spája
        if i < j and Z[i][1] == Z[j][1] and P[i].intersection(P[j]).area > 1: par[fi(j)] = fi(i)
    G = collections.defaultdict(list)
    for i in range(len(Z)): G[fi(i)].append(i)
    for v in G.values(): u = shapely.union_all([P[i] for i in v]); u = max(u.geoms, key=lambda q: q.area) if hasattr(u, 'geoms') else u; B.append((u, Z[v[0]][1], True))
    T = STRtree(L); S = {}; i, D = T.query_nearest([q[0] for q in B], return_distance=True, all_matches=False); i = i[0]
    for k, dd in zip(i, D):
        q = B[k][0]; q = max(q.geoms, key=lambda r: r.area) if hasattr(q, 'geoms') else q
        if dd < 100 and q.area >= 6: x0, y0, x1, y1 = q.bounds; S[round((x0 + x1) / 2), round((y0 + y1) / 2)] = (q, B[k][1], float(dd))
    E = [(X, Y, *d['b'][j + 2:j + 10]) for f, d, l in zaznamy() for X, Y, j in l]; A = np.array([(q[0] / 1e6 * KX, q[1] / 1e6 * KY) for q in E]); K = cKDTree(A); TL = STRtree([q[1] for q in LU]); O = []; C = collections.Counter()
    t = Transformer.from_crs(CRS.from_epsg(4326), CRS.from_epsg(8353), always_xy=True, area_of_interest=AreaOfInterest(16.8, 47.7, 22.6, 49.6))
    for (q, h, dd) in S.values():
        x0, y0, x1, y1 = q.bounds; c = ((x0 + x1) / 2, (y0 + y1) / 2); D, i = K.query(c); a = q.area
        if D <= min(4, .9 + math.hypot(x1 - x0, y1 - y0) * .12): # rovnaké pravidlo má budova() v src/okraj.js
            e = E[i]
            if e[2 + 6] and e[2] not in (PANELAK, UZITOK, OBCHOD): continue
            key = (e[0], e[1]); k = 0; C['bez výšky' if not e[8] else 'overiť'] += 1; st = [e[4], e[8], e[9]]
        else:
            I = [E[j][2] for j in K.query_ball_point(c, math.hypot(x1 - x0, y1 - y0) / 2) if q.contains(shapely.Point(A[j]))]; r = q.representative_point(); lu = {LU[j][0] for j in TL.query(r, predicate='within')}; pr = lu & {'industrial', 'quarry', 'railway'}
            k = collections.Counter(I).most_common(1)[0][0] if I else (HALA if pr and a > 900 else SKLAD if pr and a > 45 else BUDA if a < 45 else HALA if a > 1500 else UZITOK if a > 400 or 'commercial' in lu or 'retail' in lu else DOM)
            key = (round(c[0] / KX * 1e6), round(c[1] / KY * 1e6)); C['bez záznamu'] += 1; st = None
        P_ = np.array(q.exterior.coords) / (KX, KY); O.append([key[0] / 1e6, key[1] / 1e6, np.stack(t.transform(P_[:, 0], P_[:, 1]), 1).tolist(), 999, k, st, round(a), round(dd, 1)])
    X0, Y0, NX = -591662, -1132310, -(-426914 // 128); Q = set(); m = np.load(LI + 'DMP1.npz')['off'].size
    for o in O:
        P_ = np.array(o[2]); lo, hi = P_.min(0) - 14, P_.max(0) + 14; Q |= {r * NX + c for c in range(int(lo[0] - X0) // 128, int(hi[0] - X0) // 128 + 1) for r in range(int(Y0 - hi[1]) // 128, int(Y0 - lo[1]) // 128 + 1)}
    os.makedirs(W, exist_ok=True); os.makedirs('/tmp/vysky-hal', exist_ok=True); json.dump([o[4:] + o[:2] for o in O], open(W + 'z.json', 'w')); json.dump([o[:4] for o in O], open('/tmp/vysky-hal/pod.json', 'w')); json.dump(4, open('/tmp/vysky-hal/obl.json', 'w')); np.save(LI + 'DMP1_idx.npy', np.array(sorted(q for q in Q if 0 <= q < m)))
    pickle.dump((S, L), open(W + 'pas.pkl', 'wb')); print('budov v páse', len(S), dict(C), 'dlaždíc', len(Q))
def vyber():
    M = {(q[0], q[1]): q[2:] for q in json.load(open(W + 'm.json'))}; R = []; C = collections.Counter()
    for k, st, a, dd, lo, la in json.load(open(W + 'z.json')):
        m = M.get((lo, la)); ok = m and m[1] > 0
        if k: # nová budova: druh sa ešte upraví podľa výšky
            if ok and k == UZITOK and m[1] >= 140 and m[0] == 1: k = PANELAK
            if ok and k in (DOM, BUDA) and m[1] > 45 + 8.5 * math.sqrt(a): ok = False # laser zmeral strom
            if ok or k not in (DOM, BUDA): R.append([lo, la, k, *(m[:3] if ok else (0, 0, 0))]); C['nová zmeraná' if ok else 'nová bez merania'] += 1
        elif not ok: C['nezmeraná'] += 1
        elif not st[1]: R.append([lo, la, 0, *m[:3]]); C['doplnená výška'] += 1
        else:
            s, t = st[1] + (st[2] if st[0] in (2, 3, 4) else 0), m[1] + (m[2] if m[0] in (2, 3, 4) else 0); ps, pt = st[0] in (2, 3, 4), m[0] in (2, 3, 4)
            if m[3] < .6 or abs(s - t) <= 15 and ps == pt or ps and not pt and (m[3] < .85 or abs(s - t) < 8): C['sedí alebo neisté'] += 1; continue
            R.append([lo, la, 0, *m[:3]]); C['opravená'] += 1
    json.dump(R, open(J, 'w'), separators=(',', ':')); print(dict(C))
def zapis():
    Z = json.load(open(J)); G = {(round(q[0] * 1e6), round(q[1] * 1e6)): q[2:] for q in Z}; dl = lambda lo, la: (int((lo + 180) / 360 * 2048), int((1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2 * 2048)); N = collections.defaultdict(list); C = collections.Counter()
    for q in Z:
        if q[2]: N['%d_%d' % dl(q[0], q[1])].append(q)
    for f, d, L in zaznamy():
        b = d['b']; z = 0; mam = set()
        for X, Y, j in L:
            mam.add((X, Y)); q = G.get((X, Y))
            if q and (not q[0] or q[2]): b[j + 4], b[j + 8], b[j + 9] = q[1:4]; z += 1
        X, Y = L[-1][:2] if L else d['o']
        for lo, la, k, s, h, r in N.pop(os.path.basename(f)[:-5], []):
            x, y = round(lo * 1e6), round(la * 1e6)
            if (x, y) in mam: continue
            b += [x - X, y - Y, k, 0, s, 0, 0, 0, h, r]; X, Y = x, y; C['nové'] += 1; z += 1
        C['zapísané'] += z
        if z: json.dump(d, open(f, 'w'), separators=(',', ':'))
    print(dict(C), 'mimo dlaždíc', sum(map(len, N.values())))
if __name__ == '__main__': {'hladaj': hladaj, 'vyber': vyber, 'zapis': zapis}[sys.argv[1]]()
