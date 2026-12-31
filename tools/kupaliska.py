#!/usr/bin/env python3
"""My Trains: podklady k areálom kúpalísk (src/modely/stavby/kupaliska.js). Pracovný priečinok je v premennej KUPALISKA (/tmp/kupaliska).

  python3 tools/kupaliska.py mapa       obrysy budov, bazénov, ciest a parkovísk z OpenFreeMap (© prispievatelia OpenStreetMap, ODbL)
  python3 tools/kupaliska.py dlazdice   zoznam dlaždíc povrchu DMP 1.0; najprv treba DMP1.npz a li.py zo začiatku tools/kostoly/index.py,
                                        potom v /tmp/orto/li: python3 <tools>/vysky.py beh DMP1 8
  python3 tools/kupaliska.py vysky      výška každej budovy nad terénom a terén areálu m n. m. (© ÚGKK SR, CC BY 4.0)
  python3 tools/kupaliska.py snimky     letecká snímka areálu s obrysmi na kontrolu (© GKÚ Bratislava, NLC, CC BY 4.0), do hry ani gitu nepatrí
Osi: x = metre na východ, z = metre na juh od stredu areálu. Treba numpy, opencv, pyproj, shapely, mapbox-vector-tile a curl."""
import concurrent.futures as cf, gzip, json, lzma, math, os, subprocess, sys
import numpy as np
T_ = os.path.dirname(os.path.abspath(__file__)); W = os.environ.get('KUPALISKA', '/tmp/kupaliska').rstrip('/') + '/'; os.makedirs(W, exist_ok=True)
# id: názov, stred lon, lat, polomer m
K = {
 'poprad': ('AquaCity Poprad', 20.3072, 49.0598, 230), 'podhajska': ('Termálne kúpalisko Podhájska', 18.3389, 48.0991, 230),
 'turciantep': ('Spa & Aquapark Turčianske Teplice', 18.8585, 48.8603, 170), 'rajtep': ('Kúpele Rajecké Teplice', 18.6822, 49.1286, 190),
 'kubin': ('AquaRelax Dolný Kubín', 19.2834, 49.2086, 170), 'dstreda': ('Thermalpark Dunajská Streda', 17.6080, 47.9840, 230),
 'nzamky': ('Termálne kúpalisko Štrand Nové Zámky', 18.1853, 47.9991, 210), 'senec': ('Aquapark Senec', 17.4150, 48.2219, 200),
 'sturovo': ('Vadaš Thermal Resort Štúrovo', 18.7160, 47.8025, 330), 'tatralandia': ('Tatralandia', 19.5710, 49.1068, 300),
 'vmeder': ('Thermal Corvinus Veľký Meder', 17.7592, 47.8465, 260)}
KY = 111200; kx = lambda la: 111320 * math.cos(math.radians(la))
def xy(lo, la, n=2 ** 14): return (lo + 180) / 360 * n, (1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2 * n
def ll(X, Y, n=2 ** 14): return X / n * 360 - 180, math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * Y / n))))
curl = lambda u: subprocess.check_output(['curl', '-fsS', '--retry', '3', '-m', '40', u])

def mapa():
    import warnings; warnings.simplefilter('ignore')
    import mapbox_vector_tile as V
    from shapely.geometry import shape, Point
    from shapely.ops import unary_union, transform
    U = json.loads(curl('https://tiles.openfreemap.org/planet'))['tiles'][0]
    def tile(x, y):
        f = f'{W}t_{x}_{y}.pbf'
        if not os.path.exists(f): d = curl(U.format(z=14, x=x, y=y)); open(f, 'wb').write(gzip.decompress(d) if d[:2] == b'\x1f\x8b' else d)
        return V.decode(open(f, 'rb').read(), default_options={'y_coord_down': True})
    for i, (n, lo, la, R) in K.items():
        X, Y = xy(lo, la); r = R * 1.3 / (40075016 * math.cos(math.radians(la)) / 2 ** 14); q = [(a, b) for a in range(int(X - r), int(X + r) + 1) for b in range(int(Y - r), int(Y + r) + 1)]
        G = {}; okruh = Point(0, 0).buffer(R)
        for (a, b) in q:
            D = tile(a, b); f_ = lambda u, v, z=None: tuple(np.array([((p[0] - lo) * kx(la), (la - p[1]) * KY) for p in (ll(a + s / 4096, b + t / 4096) for s, t in zip(np.atleast_1d(u), np.atleast_1d(v)))]).T)
            for vr in ('building', 'water', 'transportation', 'landuse', 'landcover', 'poi', 'waterway'):
                for e in D.get(vr, {}).get('features', []):
                    p = e['properties']; k = {'building': f"b|{p.get('render_height', 0)}", 'water': 'v|' + str(p.get('class')), 'transportation': f"c|{p.get('class')}|{p.get('subclass', '')}|{p.get('service', '')}", 'landuse': 'p|' + str(p.get('class')), 'landcover': 'z|' + str(p.get('subclass')), 'poi': f"m|{p.get('name', '')}|{p.get('subclass', '')}", 'waterway': 'v|tok'}[vr]
                    try: g = transform(f_, shape(e['geometry'])).buffer(0) if 'Polygon' in e['geometry']['type'] else transform(f_, shape(e['geometry']))
                    except Exception: continue
                    if g.intersects(okruh): G.setdefault(k, []).append(g)
        o = {'n': n, 'b': [], 'v': [], 'c': [], 'p': [], 'z': [], 'm': []}
        for k, L in G.items():
            t, *x = k.split('|'); u = unary_union([g.buffer(.05) for g in L]).buffer(-.05) if t in 'bv' and x[0] != 'tok' else unary_union(L)
            for g in getattr(u, 'geoms', [u]):
                g = g.simplify(.25) if t != 'm' else g
                if g.is_empty or not g.intersects(okruh) or (g.geom_type == 'Polygon' and g.area < 3): continue
                P = g.exterior.coords[:-1] if g.geom_type == 'Polygon' else g.coords
                z = {'k': x, 'p': [[round(a, 1), round(b, 1)] for a, b in P]}
                if g.geom_type == 'Polygon': z['S'] = round(g.area); z['d'] = [[[round(a, 1), round(b, 1)] for a, b in h.coords[:-1]] for h in g.interiors]
                o[t].append(z)
        json.dump(o, open(W + i + '.json', 'w'), ensure_ascii=False); print(i, {k: len(v) for k, v in o.items() if k != 'n'}, 'bazény', [z['S'] for z in o['v'] if z['k'][0] == 'swimming_pool'])

def tr(kod):
    from pyproj import CRS, Transformer
    from pyproj.aoi import AreaOfInterest
    return Transformer.from_crs(CRS.from_epsg(4326), CRS.from_epsg(kod), always_xy=True, area_of_interest=AreaOfInterest(16.8, 47.7, 22.6, 49.6))
def mriezka(i, mp, t):
    """súradnice bodov mriežky areálu: riadky = z, stĺpce = x"""
    n, lo, la, R = K[i]; a = np.arange(-R, R, mp) + mp / 2; x, z = np.meshgrid(a, a); return t.transform(lo + x / kx(la), la - z / KY)
LI = '/tmp/orto/li/'; X0, Y0, NX = -591662, -1132310, -(-426914 // 128)
def dlazdice():
    t = tr(8353); S = set()
    for i in K: x, y = mriezka(i, 20, t); S |= set((((Y0 - y) // 128).astype(int) * NX + ((x - X0) // 128).astype(int)).ravel().tolist())
    np.save(LI + 'DMP1_idx.npy', np.array(sorted(S))); print(len(S), 'dlaždíc')
def povrch(i, mp=1.0):
    S = np.load(LI + 'DMP1_idx.npy'); D = np.memmap(LI + 'DMP1.dat', np.uint16, 'r', shape=(len(S), 128, 128)); x, y = mriezka(i, mp, tr(8353)); c, r = (x - X0).astype(int), (Y0 - y).astype(int)
    k = r // 128 * NX + c // 128; j = np.minimum(np.searchsorted(S, k), len(S) - 1); A = D[j, r % 128, c % 128] / 20.; A[(S[j] != k) | (A < 50)] = np.nan; return A
def vysky():
    import cv2
    for i, (n, lo, la, R) in K.items():
        A = povrch(i); o = json.load(open(W + i + '.json')); m = lambda P, r=0: cv2.fillPoly(np.zeros(A.shape, np.uint8), [np.round((np.array(P) + R)).astype(np.int32)], 1); print('==', i, 'terén', np.nanpercentile(A, (5, 15, 30)).round(1), 'chýba', round(float(np.isnan(A).mean()), 2)); np.save(W + i + '_dmp.npy', A)
        for j, b in enumerate(o['b']):
            q = m(b['p']); h = cv2.dilate(q, np.ones((3, 3), np.uint8), iterations=8) - cv2.dilate(q, np.ones((3, 3), np.uint8), iterations=2); H = A[(q > 0)]
            if not len(H) or np.isnan(H).all() or not h.any(): continue
            t = float(np.nanpercentile(A[h > 0], 20)); b['t'] = round(t, 1); b['h'] = [round(float(v), 1) for v in np.nanpercentile(H, (10, 30, 50, 70, 90, 98)) - t]
            if b['S'] > 60: print(j, b['S'], 'm2', b['t'], b['h'], 'stred', np.mean(b['p'], 0).round().tolist())
        for b in o['v']:
            q = m(b['p']); b['t'] = round(float(np.nanmedian(A[q > 0])), 1) if q.any() and b.get('S') else None
        json.dump(o, open(W + i + '.json', 'w'), ensure_ascii=False)
def snimky(ktore=None):
    import cv2; sys.path.insert(0, T_); import letecke as Q
    U = json.load(lzma.open(T_ + '/kostoly/udaje.json.xz')); Z = U['zip.json'] if 'zip.json' in U else U['zip']; TF = {(k, n): v for k, n, v in (U.get('tfw.json') or U['tfw'])}; L = []
    for k in Z:
        for l in Z[k]:
            v = TF.get((k, l[0][:-4]))
            if l[0].endswith('.tif') and v: L.append([k, l, v[4] - v[0] / 2, v[5] - v[3] / 2, v[0]])
    t = tr(5514)
    def jeden(i):
        n, lo, la, R = K[i]; mp = .25; x, y = mriezka(i, mp, t); I = np.zeros(x.shape + (3,), np.uint8)
        for q in L:
            m = (x >= q[2]) & (x < q[2] + 2500) & (y <= q[3]) & (y > q[3] - 2000)
            if not m.any(): continue
            a = np.stack([x[m][::1500], y[m][::1500]], 1); im = Q.pas(q[0], q[1], q, {'k': [tuple(v) for v in a], 'b': {}})
            if im is None: im = cv2.imdecode(np.frombuffer(Q.clen(q[0], q[1]), np.uint8), 1)
            c = np.minimum(im.shape[1] - 1, ((x[m] - q[2]) / q[4]).astype(int)); r = np.minimum(im.shape[0] - 1, ((q[3] - y[m]) / q[4]).astype(int)); I[m] = im[r, c]
        cv2.imwrite(W + i + '_cista.jpg', I, [1, 90]); kresli(i, I); print(i, I.shape, round(float((I.sum(2) == 0).mean()), 2), flush=True)
    with cf.ThreadPoolExecutor(4) as p: list(p.map(jeden, ktore or list(K)))
def kresli(i, I):
    import cv2
    R = K[i][3]; o = json.load(open(W + i + '.json')); I = I.copy()
    for z in o['b'] + o['v']:
        if z.get('S'): cv2.polylines(I, [np.round((np.array(z['p']) + R) * 4).astype(np.int32)], True, (0, 0, 255) if z in o['b'] else (255, 180, 0), 2)
    for v in range(-R // 50 * 50, R, 50):
        p = int((v + R) * 4); cv2.line(I, (p, 0), (p, len(I)), (255, 255, 255), 1); cv2.line(I, (0, p), (len(I), p), (255, 255, 255), 1); cv2.putText(I, str(v), (p + 3, 20), 0, .7, (0, 255, 255), 2); cv2.putText(I, str(v), (3, p - 4), 0, .7, (0, 255, 255), 2)
    for j, b in enumerate(o['b']):
        if b['S'] > 60: c = np.mean(b['p'], 0); cv2.putText(I, str(j), tuple(int((v + R) * 4) for v in c), 0, .7, (0, 0, 255), 2)
    cv2.imwrite(W + i + '.jpg', I, [1, 88])
if __name__ == '__main__' and sys.argv[1] in ('mapa', 'vysky') and sys.argv[2:]: K = {k: K[k] for k in sys.argv[2:]}
if __name__ == '__main__': {'mapa': mapa, 'dlazdice': dlazdice, 'vysky': vysky, 'snimky': lambda: snimky(sys.argv[2:])}[sys.argv[1]]()
