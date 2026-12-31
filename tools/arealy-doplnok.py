#!/usr/bin/env python3
"""Doplní povrch areálu ďalej než 150 m od trate podľa leteckej snímky (tráva, asfalt, betón, hlina) do assets/arealy, ostatné plochy nemení.
Použitie:  python3 tools/kostoly/udaje.py rozbal   (raz, zoznam snímok)
           python3 tools/arealy-doplnok.py šírka dĺžka polomer_m       potom zvýšiť VER v src/arealy-povrch.js
Miesto pridaj aj do DOPLNKY v tools/arealy-plochy.py, aby ho nestratila nová výroba celej vrstvy. Zdroje a knižnice ako tools/arealy-plochy.py."""
import gzip, importlib.util, json, math, os, pickle, shutil, sys, numpy as np, shapely, urllib3, mapbox_vector_tile as mvt
from shapely.geometry import shape, Point
TU = os.path.dirname(os.path.abspath(__file__)); s = importlib.util.spec_from_file_location('ap', TU + '/arealy-plochy.py'); ap = importlib.util.module_from_spec(s); s.loader.exec_module(ap)
KX, KY, n = ap.KX, ap.KY, ap.n; la, lo, R = map(float, sys.argv[1:4]); ap.W = '/tmp/arealy-doplnok/'; shutil.rmtree(ap.W, ignore_errors=True); os.makedirs(ap.W)
H = urllib3.ProxyManager(os.environ['HTTPS_PROXY'], ca_certs=os.environ.get('SSL_CERT_FILE')) if os.environ.get('HTTPS_PROXY') else urllib3.PoolManager()
U = json.loads(H.request('GET', 'https://tiles.openfreemap.org/planet').data)['tiles'][0]; X = lambda o: int((o + 180) / 360 * n); Y = lambda a: int((1 - math.asinh(math.tan(math.radians(a))) / math.pi) / 2 * n); P, LC, B = [], [], []
for x in range(X(lo - R / KX), X(lo + R / KX) + 1):
    for y in range(Y(la + R / KY), Y(la - R / KY) + 1):
        d = H.request('GET', U.format(z=14, x=x, y=y), retries=4, timeout=40).data; d = gzip.decompress(d) if d[:2] == b'\x1f\x8b' else d; t = mvt.decode(d, default_options={'y_coord_down': True})
        M = lambda a: np.stack([((x + a[:, 0] / 4096) / n * 360 - 180) * KX, np.degrees(np.arctan(np.sinh(np.pi * (1 - 2 * (y + a[:, 1] / 4096) / n)))) * KY], 1)
        for l, V in (('landuse', P), ('landcover', LC), ('building', B)):
            for q in t.get(l, {}).get('features', []):
                if q['geometry']['type'].endswith('Polygon') and (l != 'landuse' or q['properties'].get('class') in ap.DR): V.append(shapely.transform(shape(q['geometry']).buffer(0), M))
def stare(f):
    d = json.load(open(f)); z = np.array(d['o']); O = []
    for i, *r in d['p']:
        q = []
        for a in r: b = np.array(a).reshape(-1, 2).cumsum(0) + z; z = b[-1]; q.append(b / 2e5 * (KX, KY))
        O.append(shapely.make_valid(shapely.Polygon(q[0], q[1:])))
    return d, z, O
mies = Point(lo * KX, la * KY).buffer(R); Z = {(x >> 3, y >> 3) for x in range(X(lo - R / KX), X(lo + R / KX) + 1) for y in range(Y(la + R / KY), Y(la - R / KY) + 1)}; S = {k: stare(f) for k in Z if os.path.exists(f := ap.KOR + '/assets/arealy/%d_%d.json' % k)}
A = shapely.union_all(P).intersection(mies).difference(shapely.union_all([g for g in LC if g.is_valid])).difference(shapely.union_all([p for _, _, O in S.values() for p in O if p.intersects(mies)])).buffer(-1).buffer(1)
A = shapely.MultiPolygon([g for g in getattr(A, 'geoms', [A]) if g.geom_type == 'Polygon' and g.area > 60]); print('nová plocha m2', round(A.area)); pickle.dump((None, A, [b for b in B if b.intersects(A)]), open(ap.W + 'uzemie.pkl', 'wb')); ap.beh()
N = [(i, R) for f in sorted(os.listdir(ap.W + 'listy')) if f.endswith('.json') for i, R in json.load(open(ap.W + 'listy/' + f))]; sc = {}
for i, r in N: # nové plochy idú na koniec súboru, posuny nadväzujú na posledný bod
    p = shapely.make_valid(shapely.Polygon(np.array(r[0]).reshape(-1, 2) / 1e6, [np.array(q).reshape(-1, 2) / 1e6 for q in r[1:]])); sc[i] = sc.get(i, 0) + p.area * KX * KY
    for k, (d, z, _) in list(S.items()):
        L = lambda x: x / 2048 * 360 - 180; T = lambda y: math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * y / 2048)))); q = p.intersection(shapely.box(L(k[0]), T(k[1] + 1), L(k[0] + 1), T(k[1])))
        for g in getattr(q, 'geoms', [q]):
            if g.geom_type != 'Polygon' or g.area * KX * KY < 20: continue
            u = [i]
            for c in (g.exterior, *g.interiors):
                a = np.round(np.array(c.coords)[:-1] * 2e5).astype(int); a = a[np.any(a != np.roll(a, 1, 0), 1)]
                if len(a) > 2: u.append(np.diff(a, axis=0, prepend=z[None]).ravel().tolist()); z = a[-1]
                elif len(u) == 1: break
            if len(u) > 1: d['p'].append(u)
        S[k] = (d, z, None)
for k, (d, _, _) in S.items(): json.dump(d, open(ap.KOR + '/assets/arealy/%d_%d.json' % k, 'w'), separators=(',', ':'))
print('pribudlo m2 podľa druhu (1 tráva, 2 asfalt, 3 betón, 4 hlina)', {i: round(v) for i, v in sorted(sc.items())}, 'dlaždice', sorted(S))
