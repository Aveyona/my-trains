#!/usr/bin/env python3
"""My Trains: skutočné výšky hál a skladov, ktorým tools/laser.py nameral priveľmi strmú strechu (nízky prístavok vzal ako odkvap a vysokú halu ako hrebeň).
Použitie:  python3 tools/vysky-hal.py hladaj    nájde ich v assets/okraj, pôdorysy vezme z tiles.openfreemap.org, zoznam dlaždíc dá do /tmp/orto/li
           python3 tools/kostoly/index.py (časť po DMP1.npz a li.py) a v /tmp/orto/li: PYTHONPATH=. python3 <tools>/vysky.py beh DMP1 10
           python3 tools/vysky-hal.py zmeraj    výšky podľa DMP 1.0 (© ÚGKK SR, CC BY 4.0) do tools/vysky-hal.json
           hladaj západ juh východ sever   vezme všetky haly a sklady v obdĺžniku a budovy bez výšky; zmeraj potom určí aj tvar strechy a doterajšie merania inde nechá
           python3 tools/vysky-hal.py zapis     zapíše ich do assets/okraj; spúšťa sa po okraj.py, dá sa opakovať, potom zvýš VER v src/okraj.js
vysky-hal.json: [lon, lat, tvar strechy, odkvap dm, strecha dm]. Treba numpy, opencv, pyproj, urllib3, mapbox-vector-tile."""
import collections, glob, json, math, os, sys, numpy as np
KOR = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); J = os.environ.get('VYSTUP') or os.path.join(KOR, 'tools/vysky-hal.json'); W = '/tmp/vysky-hal/'; LI = '/tmp/orto/li/'; n = 2 ** 14; X0, Y0, NX = -591662, -1132310, -(-426914 // 128)
def dlazdice():
    for f in sorted(glob.glob(os.path.join(KOR, 'assets/okraj/*.json'))):
        d = json.load(open(f)); b = d['b']; X, Y = d['o']; L = []
        for j in range(0, len(b), 10): X += b[j]; Y += b[j + 1]; L.append((j, X / 1e6, Y / 1e6))
        yield f, d, L
def podorysy(z):
    import mapbox_vector_tile as mvt, gzip, cv2
    k, d, Q = z; d = gzip.decompress(d) if d[:2] == b'\x1f\x8b' else d; t = mvt.decode(d, default_options={'y_coord_down': True}).get('building'); C = []; o = []
    for g in t['features'] if t else []:
        g = g['geometry']
        for p in [g['coordinates']] if g['type'] == 'Polygon' else g['coordinates'] if g['type'] == 'MultiPolygon' else []: C.append(np.array(p[0], float) / t['extent'])
    if not C: return []
    M = np.array([(p.min(0) + p.max(0)) / 2 for p in C]); V = np.array([p[:-1].mean(0) for p in C]); s = 40075016 / n * math.cos(math.atan(math.sinh(math.pi * (1 - 2 * (k[1] + .5) / n))))
    for lo, la, r, x, y, vr in Q:
        d = np.minimum(np.hypot(*(M - (x, y)).T), np.hypot(*(V - (x, y)).T)) * s; j = int(d.argmin())
        if d[j] > 5 or r / 10 <= .9 * min(cv2.minAreaRect((C[j] * s).astype(np.float32))[1]) / 2: continue
        o.append([lo, la, [[(k[0] + u) / n * 360 - 180, math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (k[1] + v) / n))))] for u, v in C[j]], vr])
    return o
def hladaj(*OB):
    OB = [float(q) for q in OB]
    import urllib3; from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor; from pyproj import CRS, Transformer; from pyproj.aoi import AreaOfInterest
    ca = os.environ.get('SSL_CERT_FILE'); H = urllib3.ProxyManager(os.environ['HTTPS_PROXY'], maxsize=12, ca_certs=ca) if os.environ.get('HTTPS_PROXY') else urllib3.PoolManager(maxsize=12, ca_certs=ca)
    U = json.loads(H.request('GET', 'https://tiles.openfreemap.org/planet').data)['tiles'][0]; T = collections.defaultdict(list)
    for f, d, L in dlazdice():
        b = d['b']
        for j, lo, la in L:
            if (OB[0] < lo < OB[2] and OB[1] < la < OB[3] and (b[j + 2] in (4, 5) or not b[j + 8])) if OB else b[j + 2] in (4, 5) and b[j + 4] in (2, 3, 4) and b[j + 8] > 15 and b[j + 9] >= 35: x, y = (lo + 180) / 360 * n, (1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2 * n; T[int(x), int(y)].append((lo, la, 999 if OB else b[j + 9], x % 1, y % 1, 999 if OB else (b[j + 8] + b[j + 9]) / 10))
    with ThreadPoolExecutor(12) as p: D = list(p.map(lambda k: (k, H.request('GET', U.format(z=14, x=k[0], y=k[1]), timeout=30, retries=3).data, T[k]), T))
    with ProcessPoolExecutor() as p: R = [r for o in p.map(podorysy, D, chunksize=8) for r in o]
    t = Transformer.from_crs(CRS.from_epsg(4326), CRS.from_epsg(8353), always_xy=True, area_of_interest=AreaOfInterest(16.8, 47.7, 22.6, 49.6)); S = set()
    for q in R:
        P = np.stack(t.transform([p[0] for p in q[2]], [p[1] for p in q[2]]), 1); lo, hi = P.min(0) - 14, P.max(0) + 14; q[2] = P.tolist()
        S |= {r * NX + c for c in range(int(lo[0] - X0) // 128, int(hi[0] - X0) // 128 + 1) for r in range(int(Y0 - hi[1]) // 128, int(Y0 - lo[1]) // 128 + 1)}
    m = np.load(LI + 'DMP1.npz')['off'].size if os.path.exists(LI + 'DMP1.npz') else 1e12; S = {q for q in S if 0 <= q < m} # za hranicou údaje nie sú
    os.makedirs(W, exist_ok=True); os.makedirs(LI, exist_ok=True); json.dump(R, open(W + 'pod.json', 'w')); json.dump(len(OB), open(W + 'obl.json', 'w')); np.save(LI + 'DMP1_idx.npy', np.array(sorted(S))); print('budov', len(R), 'dlaždíc', len(S))
def zmeraj():
    import cv2; OB = json.load(open(W + 'obl.json')); S = np.load(LI + 'DMP1_idx.npy'); SI = {int(q): i for i, q in enumerate(S)}; ok = np.load(LI + 'DMP1_ok.npy'); D = np.memmap(LI + 'DMP1.dat', np.uint16, 'r', shape=(len(S), 128, 128)); k3 = np.ones((3, 3), np.uint8); C = collections.Counter(); Z = []
    def okno(x, y, w, h):
        o = np.full((h, w), np.nan, np.float32); c0, r0 = x - X0, Y0 - y
        for r in range(r0 // 128, (r0 + h - 1) // 128 + 1):
            for c in range(c0 // 128, (c0 + w - 1) // 128 + 1):
                i = SI.get(r * NX + c)
                if i is None or not ok[i]: continue
                a, b, e, d = max(c0, c * 128), max(r0, r * 128), min(c0 + w, c * 128 + 128), min(r0 + h, r * 128 + 128); v = D[i, b - r * 128:d - r * 128, a - c * 128:e - c * 128].astype(np.float32) / 20; v[(v < 50) | (v > 2700)] = np.nan; # mimo Slovenska sú prázdne hodnoty
                o[b - r0:d - r0, a - c0:e - c0] = v
        return o
    for lon, lat, P, vrch in json.load(open(W + 'pod.json')):
        P = np.array(P); lo = np.floor(P.min(0) - 13).astype(int); hi = np.ceil(P.max(0) + 13).astype(int); w, h = map(int, hi - lo); A = okno(int(lo[0]), int(hi[1]), w, h)
        if np.isnan(A).mean() > .3: C['bez údajov'] += 1; continue
        p = (P - (lo[0], hi[1])) * (1, -1); m = np.zeros((h, w), np.uint8); cv2.fillPoly(m, [np.round((p - .5) * 16).astype(np.int32)], 1, shift=4)
        H = A - float(np.nanpercentile(A[cv2.dilate(m, k3, iterations=11) > cv2.dilate(m, k3, iterations=3)], 15)) # terén = najnižšie miesta v páse okolo budovy
        vy = (np.nan_to_num(H) > 1.8).astype(np.float32); V = m - .6 * (cv2.dilate(m, np.ones((5, 5), np.uint8)) - m); _, dx, dy = max((float((np.roll(vy, (-dy, -dx), (0, 1)) * V).sum()) - (abs(dx) + abs(dy)) * .03 * m.sum(), dx, dy) for dy in range(-3, 4) for dx in range(-3, 4)); H = np.roll(H, (-dy, -dx), (0, 1)) # pôdorys býva posunutý
        (cx, cy), (a, b), g = cv2.minAreaRect(p.astype(np.float32)); g = math.radians(g)
        if a < b: a, b = b, a; g += math.pi / 2
        r, c = np.nonzero(m); x, y = c + .5 - cx, r + .5 - cy; u, v = x * math.cos(g) + y * math.sin(g), -x * math.sin(g) + y * math.cos(g); q = H[r, c]; o = (cv2.distanceTransform(m, cv2.DIST_L2, 3)[r, c] > 1.2) & ~np.isnan(q); q, u, v = q[o], u[o], v[o]
        if len(q) < 12: C['malé'] += 1; continue
        M = float(np.median(q)); od = lambda e: float(np.sqrt(np.mean(np.clip(np.abs(e), 0, 3) ** 2))); T = []
        for x in (b / 2 - np.abs(v), a / 2 - np.abs(u), np.minimum(b / 2 - np.abs(v), a / 2 - np.abs(u))): s = np.polyfit(x, q, 1); T.append((od(q - np.polyval(s, x)), *map(float, s)))
        e, s, z = min(T)
        if not OB and e < .8 and e < .8 * od(q - M) and .35 < s < 1.6 and z > 1.5: C['strmá strecha je skutočná'] += 1; continue
        if OB: # v obdĺžniku sa zapíše aj skutočný tvar: 2 = sedlo, 4 = sedlo naprieč, 3 = valba
            e, s, z, tv, po = min((*T[i], (2, 4, 3)[i], (b, a, min(a, b))[i] / 2) for i in range(3))
            if M < 2.2: C['v čase merania nestála'] += 1; continue
            if M > 60: C['komín alebo veža, ostáva'] += 1; continue
            if 19.42 < lon < 19.45 and 49.09 < lat < 49.112: C['Bešeňová, ručne'] += 1; continue
            if e < 1 and e < .75 * od(q - M) and .03 < s < 1.6 and s * po >= 1 and z > 1.5: C['šikmá'] += 1; Z.append([lon, lat, tv, round(z * 10), round(s * po * 10), round(1 - e / max(.01, od(q - M)), 2)]); continue
        if M < 2.2: C['v čase merania nestála'] += 1; Z.append([lon, lat, 1, 0, 0]); continue
        s = np.sort(q); k = np.searchsorted(s, s + 2, 'right') - np.arange(len(s)); i = int(k.argmax()) # najväčšia časť strechy v jednej výške (do 2 m)
        if k[i] >= .4 * len(s): C['plochá'] += 1; M = float(np.median(s[i:i + k[i]]))
        else: C['členitá'] += 1; M = min(M, vrch) # viac úrovní alebo komín na okraji: stredná výška, nie nad pôvodne nameraný vrch
        Z.append([lon, lat, 1, 0, 0] if M < 2.2 else [lon, lat, 1, round(M * 10), 0, round(float(k[i] / len(s)), 2)]) # posledné číslo = ako dobre tvar sedí
    if OB: U = {(q[0], q[1]) for q in Z}; Z = [q for q in (json.load(open(J)) if os.path.exists(J) else []) if (q[0], q[1]) not in U] + Z
    json.dump(Z, open(J, 'w'), separators=(',', ':')); print(dict(C))
def zapis():
    G = {(round(q[0] * 1e6), round(q[1] * 1e6)): q[2:5] for q in json.load(open(J))}; N = 0
    for f, d, L in dlazdice():
        z = 0
        for j, lo, la in L:
            q = G.get((round(lo * 1e6), round(la * 1e6)))
            if q: b = d['b']; b[j + 4], b[j + 8], b[j + 9] = q; z += 1
        if z: json.dump(d, open(f, 'w'), separators=(',', ':')); N += z
    print('zapísaných', N, 'z', len(G))
if __name__ == '__main__': {'hladaj': hladaj, 'zmeraj': zmeraj, 'zapis': zapis}[sys.argv[1]](*sys.argv[2:])
