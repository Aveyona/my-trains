#!/usr/bin/env python3
"""My Trains: skutočné hranice polí a plodiny (assets/parcely) z evidencie Hranice užívania, Pôdohospodárska platobná agentúra, CC0.

Použitie: python3 tools/parcely.py <sk.parquet>   (https://source.coop/ftw/harmonized-field-data/sk, najnovší ročník; treba duckdb, shapely, pyproj, numpy)
Výstup: assets/parcely/x_y.json, dlaždice 11 ako assets/polia. Po zmene zvýšiť VER v src/parcely.js.
Potom spustiť python3 tools/parcely-opravy.py zapis (ručné opravy podľa snímok, tools/parcely-opravy/).
{"o": [lon, lat v 1e-5 stupňa], "p": [[id, plodina, smer riadkov v stupňoch, [obrys ako rozdiely], [diera]...]...], "c": [obrys časti dlaždice za hranicou štátu]}
Do dlaždice patria len obrábané polia. Lúky, pasienky, úhory a biopásy ostávajú trávou.
"""
import collections, glob, json, math, os, shutil, sys
import duckdb, numpy as np, pyproj, shapely
from shapely.ops import transform
KOREN = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); CIEL = os.path.join(KOREN, 'assets', 'parcely')
# poradie plodín je v src/paint.js (PLODINY): 0 pšenica, 1 jačmeň, 2 kukurica, 3 repka, 4 strukoviny, 6 slnečnica, 7 zemiaky a zelenina, 9 krmoviny
SLOVA = [('repkov', 3), ('repic', 3), ('horčica', 3), ('kukuric', 2), ('cirok', 2), ('slnečnic', 6), ('pšenica', 0), ('raž', 0), ('tritikale', 0), ('jačmeň', 1), ('ovos', 1), ('proso', 1), ('miešank', 1),
         ('sója', 4), ('hrach', 4), ('bôb', 4), ('šošovic', 4), ('fazuľ', 4), ('cícer', 4), ('vik', 4), ('lupin', 4), ('zemiak', 7), ('repa', 7), ('tekvic', 7), ('zelenin', 7), ('kapust', 7), ('cibuľ', 7), ('mak', 7), ('jahod', 7), ('mrkv', 7), ('cuket', 7),
         ('lucern', 9), ('ďatelin', 9), ('tráv', 9), ('facéli', 9)]
def plodina(n):
    n = n.lower()
    if any(k in n for k in ('úhor', 'biopás', 'biodiverz', 'zatrávnen', 'krajinn')): return None
    return next((v for k, v in SLOVA if k in n), 4)
tx = lambda lo: (lo + 180) / 360 * 2048
ty = lambda la: (1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2 * 2048
def main(f):
    chc = {tuple(map(int, os.path.basename(p)[:-4].split('_'))) for p in glob.glob(KOREN + '/assets/polia/11/*.png')}; c = duckdb.connect()
    T = pyproj.Transformer.from_crs(5514, 4326, always_xy=True); D = collections.defaultdict(list); n = 0
    r = c.execute(f"""select "crop:name", geometry from '{f}' where crop_group = 'Orná pôda' and "metrics:area" > 2500""")
    while True:
        R = r.fetchmany(5000)
        if not R: break
        for nz, g in R:
            k = plodina(nz or '')
            if k is None: continue
            g = shapely.from_wkb(bytes(g)) if not isinstance(g, str) else shapely.from_wkt(g)
            g = shapely.force_2d(g).simplify(2.2)
            for q in (g.geoms if hasattr(g, 'geoms') else [g]):
                if q.is_empty or q.area < 2000: continue
                o = np.array(shapely.minimum_rotated_rectangle(q).exterior.coords); e = np.diff(o[:3], axis=0); e = e[np.argmax((e ** 2).sum(1))]
                rs = []; w = None
                for i, u in enumerate([q.exterior, *q.interiors]):
                    if i and shapely.Polygon(u).area < 400: continue
                    a = np.array(u.coords); lo, la = T.transform(a[:, 0], a[:, 1]); a = np.column_stack([np.round(np.array(lo) * 1e5), np.round(np.array(la) * 1e5)]).astype(int); rs.append(a)
                    if not i: # smer dlhšej strany v mape hry: x = východ, z = juh
                        x, y = T.transform([o[0][0], o[0][0] + e[0]], [o[0][1], o[0][1] + e[1]]); w = round(math.degrees(math.atan2(-(y[1] - y[0]) * 111200, (x[1] - x[0]) * 73000)) % 180)
                a = rs[0]; n += 1
                for X in range(int(tx(a[:, 0].min() / 1e5)), int(tx(a[:, 0].max() / 1e5)) + 1):
                    for Y in range(int(ty(a[:, 1].max() / 1e5)), int(ty(a[:, 1].min() / 1e5)) + 1):
                        if (X, Y) in chc: D[X, Y].append((n, k, w, rs))
    shutil.rmtree(CIEL, ignore_errors=True); os.makedirs(CIEL); b = 0
    h = json.load(open(KOREN + '/assets/mapa-sr.json'))['h']; SR = shapely.Polygon(np.cumsum(np.array(h).reshape(-1, 2), axis=0) / 1e4).buffer(0) # hranica štátu, za ňou údaje nie sú
    lon = lambda x: x / 2048 * 360 - 180; lat = lambda y: math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * y / 2048))))
    for (X, Y), L in D.items():
        O = L[0][3][0][0]; P = []; po = O.copy(); C = shapely.box(lon(X), lat(Y + 1), lon(X + 1), lat(Y)).difference(SR)
        cudz = [[int(round(v * 1e5)) for q in u.exterior.coords[:-1] for v in q] for u in (C.geoms if hasattr(C, 'geoms') else [C]) if not u.is_empty and u.area > 1e-6]
        for i, k, w, rs in L:
            z = [i, k, w]
            for a in rs: a = a[:-1]; z.append([int(v) for v in np.vstack([a[0] - po, np.diff(a, axis=0)]).ravel()]); po = a[-1]
            P.append(z)
        p = f'{CIEL}/{X}_{Y}.json'; json.dump({'o': [int(O[0]), int(O[1])], 'c': cudz, 'p': P}, open(p, 'w'), separators=(',', ':')); b += os.path.getsize(p)
    json.dump(sorted(f'{x}_{y}' for x, y in D), open(KOREN + '/src/parcely-zoznam.json', 'w'), separators=(',', ':'))
    print('polí', n, 'dlaždíc', len(D), round(b / 1e6, 1), 'MB')
main(sys.argv[1])
