#!/usr/bin/env python3
"""Cesty, ktoré na mape idú cez koľaj v úrovni a hra tam nemá priecestie.

Použitie: python3 tools/priecestia-chyba.py <priečinok na dlaždice> [výstup.json]
Porovná koľaje z assets/siet s cestami z tiles.openfreemap.org (tie isté kreslí hra; © prispievatelia OpenStreetMap, ODbL). Miesto sa ráta, keď cesta pre autá
nie je na moste ani v tuneli, koľaj tam nie je na moste ani v tuneli a do 25 m nie je na tej istej koľaji priecestie. Blízke miesta na susedných koľajach tej istej cesty sú jedna skupina.
S tretím argumentom "zapis" doplní priecestia do assets/siet (len výstražný kríž, na väčších cestách a hlavných tratiach svetlá). Dopĺňa cesty, po ktorých v hre jazdia autá,
a poľné cesty zo zoznamu POLNE, kde je prejazd vidno na leteckej snímke. Uhol pod 10° je cesta popri trati, tá sa vynechá.
Treba: urllib3, mapbox-vector-tile, shapely, numpy."""
import collections, glob, gzip, json, math, os, sys
from concurrent.futures import ThreadPoolExecutor
import mapbox_vector_tile as MVT, numpy as np, urllib3
from shapely.geometry import LineString, Point
from shapely.strtree import STRtree
KOR = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); T = sys.argv[1]; os.makedirs(T, exist_ok=True); n = 2 ** 14; KX, KY = 73200., 111200.
AUTA = {'motorway', 'trunk', 'primary', 'secondary', 'tertiary', 'minor', 'service', 'track'}
E, X, L = {}, collections.defaultdict(list), []
for f in glob.glob(KOR + '/assets/siet/*_*.json'):
    if os.path.basename(f).startswith(('bana', 'kor_')): continue
    d = json.load(open(f))
    for i, e in enumerate(d['e']):
        p = np.array(e['p'], float).reshape(-1, 2).cumsum(0) / 1e7 * (KX, KY); g = LineString(p); E[d['g'] + i] = (g, e); L.append(d['g'] + i)
    for x in d['x']: X[x[0]].append(x)
tx = lambda lo: (lo + 180) / 360 * n; ty = lambda la: (1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2 * n
S = {(int(tx(x / KX)), int(ty(y / KY))) for g, _ in E.values() for x, y in np.array(g.segmentize(150).coords)}
ca = os.environ.get('SSL_CERT_FILE'); H = urllib3.ProxyManager(os.environ['HTTPS_PROXY'], maxsize=10, ca_certs=ca) if os.environ.get('HTTPS_PROXY') else urllib3.PoolManager(maxsize=10, ca_certs=ca)
U = json.loads(H.request('GET', 'https://tiles.openfreemap.org/planet').data)['tiles'][0]
def stiahni(q):
    c = f'{T}/{q[0]}_{q[1]}.pbf'
    if not os.path.exists(c):
        r = H.request('GET', U.replace('{z}', '14').replace('{x}', str(q[0])).replace('{y}', str(q[1])))
        if r.status != 200: return
        open(c, 'wb').write(r.data)
with ThreadPoolExecutor(10) as P: list(P.map(stiahni, S))
print('koľaje', len(E), 'dlaždice', len(S), 'stiahnuté', sum(os.path.exists(f'{T}/{a}_{b}.pbf') for a, b in S))
G = [E[i][0] for i in L]; ST = STRtree(G); V = []; tr = collections.Counter()
for a, b in S:
    if not os.path.exists(f'{T}/{a}_{b}.pbf'): continue
    r = open(f'{T}/{a}_{b}.pbf', 'rb').read(); r = gzip.decompress(r) if r[:2] == b'\x1f\x8b' else r; d = MVT.decode(r, default_options={'y_coord_down': True}).get('transportation', {'features': []})
    for f in d['features']:
        q = f['properties']
        if q.get('class') not in AUTA or q.get('brunnel') in ('bridge', 'tunnel') or f['geometry']['type'] not in ('LineString', 'MultiLineString'): continue
        for c in [f['geometry']['coordinates']] if f['geometry']['type'] == 'LineString' else f['geometry']['coordinates']:
            c = np.array(c, float)
            if len(c) < 2: continue
            c = np.stack([((a + c[:, 0] / 4096) / n * 360 - 180) * KX, np.degrees(np.arctan(np.sinh(np.pi * (1 - 2 * (b + c[:, 1] / 4096) / n)))) * KY], 1); g = LineString(c)
            for k in ST.query(g, predicate='intersects'):
                e, w = E[L[k]]; pt = g.intersection(G[k])
                for z in getattr(pt, 'geoms', [pt]):
                    if z.geom_type != 'Point': continue
                    if not (0 <= (z.x / KX + 180) / 360 * n - a < 1 and 0 <= ty(z.y / KY) - b < 1): continue
                    s = e.project(z) / e.length * 1e5; tr['spolu'] += 1
                    if any(p - 3e2 <= s <= q2 + 3e2 for k2 in ('br', 'tu') for p, q2 in w.get(k2, [])): tr['most alebo tunel koľaje'] += 1; continue
                    if any(abs(x[1] - s) / 1e5 * e.length < 25 for x in X[L[k]]) or any(z.distance(E[o][0].interpolate(x[1] / 1e5, True)) < 14 for o in {L[i] for i in ST.query(z.buffer(14))} for x in X[o]): tr['má priecestie'] += 1; continue
                    m = g.project(z); p, r2 = g.interpolate(max(0, m - 8)), g.interpolate(min(g.length, m + 8)); l = math.hypot(r2.x - p.x, r2.y - p.y) or 1; t1, t2 = e.interpolate(max(0, s / 1e5 * e.length - 5)), e.interpolate(min(e.length, s / 1e5 * e.length + 5)); lk = math.hypot(t2.x - t1.x, t2.y - t1.y) or 1
                    V.append(dict(e=L[k], s=round(s), lon=round(z.x / KX, 6), lat=round(z.y / KY, 6), u=[round((r2.x - p.x) / l, 3), round(-(r2.y - p.y) / l, 3)], uhol=round(math.degrees(math.asin(min(1, abs((r2.x - p.x) * (t2.y - t1.y) - (r2.y - p.y) * (t2.x - t1.x)) / l / lk)))), trieda=q['class'], pod=q.get('subclass') or q.get('service') or '', povrch=q.get('surface', ''), m=w.get('m', 0), hi=w.get('hi', 0), rz=w.get('rz', 1435), okraj=round(min(m, g.length - m), 1), pristup=q.get('access', '')))
print(dict(tr), 'chýba', len(V)); print(collections.Counter(v['trieda'] for v in V), 'hlavná trať', sum(1 for v in V if v['m']), 'zrušená', sum(1 for v in V if v['hi']))
K = []
for v in sorted(V, key=lambda v: (v['lon'], v['lat'])):
    for k in K[-60:]:
        if any(math.hypot((v['lon'] - o['lon']) * KX, (v['lat'] - o['lat']) * KY) < 25 for o in k): k.append(v); break
    else: K.append([v])
print('miest', len(K), 'z toho aspoň jedna hlavná koľaj', sum(any(v['m'] for v in k) for k in K)); json.dump(K, open(sys.argv[2] if len(sys.argv) > 2 else T + '/chyba.json', 'w'))
POLNE = [(48.784672, 18.162112), (49.44493, 18.730294), (49.157881, 20.287132), (48.590397, 20.389389)]; SIR = {'motorway': 8, 'trunk': 8, 'primary': 8, 'secondary': 7, 'tertiary': 6.5, 'minor': 5.5, 'service': 4.5, 'track': 3.5}
if len(sys.argv) > 3 and sys.argv[3] == 'zapis':
    N = collections.defaultdict(list); mi = set()
    for i, k in enumerate(K):
        for v in k:
            t = v['trieda'] == 'track'
            if v['hi'] or v['pristup'] == 'no' or v['uhol'] < 10 or t and not any(abs(v['lat'] - a) < 2e-4 and abs(v['lon'] - b) < 2e-4 for a, b in POLNE): continue
            if any(abs(v['s'] - x[1]) / 1e5 * E[v['e']][0].length < 4 for x in N[v['e']]): continue
            z = [v['e'], v['s'], *v['u'], SIR[v['trieda']], int(t), 0]; mi.add(i); N[v['e']].append(z if v['m'] or v['trieda'] in ('primary', 'secondary', 'tertiary') else z + [1])
    for f in glob.glob(KOR + '/assets/siet/*_*.json'):
        if os.path.basename(f).startswith(('bana', 'kor_')): continue
        d = json.load(open(f)); p = [x for i in range(len(d['e'])) for x in N.get(d['g'] + i, [])]
        if p: d['x'] += p; open(f, 'w').write(json.dumps(d, separators=(',', ':'), ensure_ascii=False))
    print('doplnené priecestia', sum(map(len, N.values())), 'na miestach', len(mi), '; zmeniť "uprava" v assets/siet/index.json')
