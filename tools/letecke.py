#!/usr/bin/env python3
"""My Trains: strechy a stromy pri trati z leteckých snímok Ortofotomozaiky SR, 1. cyklus 2017-2019, 25 cm (© GKÚ Bratislava, NLC, CC BY 4.0).
Číta priamo z verejných súborov ZIP na opendata.skgeodesy.sk, a to len mapové listy, cez ktoré vedie trať. Snímky sa neukladajú.

Použitie:  python3 tools/letecke.py zoznam <praca>                                          obsah súborov ZIP a poloha listov
           python3 tools/letecke.py priprava <praca> stvorce.json.gz stromy.json            stvorce z tools/orto.py priprava, stromy z tools/koruny.py spoj
           python3 tools/letecke.py beh <praca> [sekundy]                                   dá sa prerušiť a spustiť znova
           python3 tools/letecke.py jeden <praca> <list> obrazok.jpg x y                    kontrolný výrez okolo bodu S-JTSK
Výsledok listu: f = {budova: [r, g, b osvetlenej strechy, podiel svetla polovíc pozdĺž a naprieč × 100]}, c = [poradie stromu zo stromy.json, r, g, b]
Treba numpy, opencv, rasterio, pyproj, urllib3 a gcc.
"""
import collections, concurrent.futures as cf, gzip, json, math, os, pickle, struct, sys, threading, time, zlib, warnings
import cv2, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
B = 'https://opendata.skgeodesy.sk/static/Ortofotomozaika_SR/1_cyklus_2017-2019/Ortofoto_%s_jtsk.zip'; CASTI = ('2017_zapad', '2018_stred', '2019_vychod'); R = 6378137.0; A = 750.0
_H = None
def rd(u, a, n):
    global _H
    if not _H: import urllib3; o = dict(maxsize=16, retries=False, timeout=urllib3.Timeout(connect=20, read=60), ca_certs=os.environ.get('SSL_CERT_FILE')); _H = urllib3.ProxyManager(os.environ['HTTPS_PROXY'], **o) if os.environ.get('HTTPS_PROXY') else urllib3.PoolManager(**o)
    for i in range(10):
        try:
            r = _H.request('GET', u, headers={'Range': 'bytes=%d-%d' % (a, a + n - 1), 'User-Agent': 'my-trains (hedlajner.sk)'})
            if r.status == 206 and len(r.data) == n: return r.data
            err = r.status
        except Exception as e: err = repr(e)[:90]
        time.sleep(.5 + 2 * i)
    raise RuntimeError('nedá sa čítať: %s' % err)
def clen(k, l):
    d = rd(B % k, l[4], l[2] + 400); n, x = struct.unpack('<HH', d[26:30]); s = d[30 + n + x:30 + n + x + l[2]]; return zlib.decompressobj(-15).decompress(s) if l[1] == 8 else s
_so = None
def okno(d): # rozbalí deflate od ľubovoľného miesta (tools/zipokno.c); neznáme bajty majú hodnotu 256
    global _so
    if not _so:
        import ctypes, subprocess, tempfile
        c = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'zipokno.c'); o = os.path.join(tempfile.gettempdir(), 'zipokno.so')
        if not os.path.exists(o): subprocess.run(['gcc', '-O3', '-shared', '-fPIC', c, '-o', o], check=True)
        _so = ctypes.CDLL(o); _so.zosync.restype = ctypes.c_int64; _so.zosync.argtypes = [ctypes.c_char_p, ctypes.c_int64, ctypes.c_void_p, ctypes.c_int64, ctypes.c_void_p, ctypes.c_void_p]
    import ctypes
    m = len(d) * 2 + 70000; o = np.empty(m, np.uint16); k = ctypes.c_int64(); e = ctypes.c_int64(0); n = _so.zosync(d, len(d), o.ctypes.data, m, ctypes.byref(k), ctypes.byref(e)); return (o[:n], k.value) if n > 0 else (None, 0)
def pas(k, l, q, d):
    """prečíta z listu len dlaždice, ktoré treba; vráti obraz BGR (ostatné je čierne) alebo None"""
    u = B % k; h = rd(u, l[4], 90000); n, x = struct.unpack('<HH', h[26:30]); st = l[4] + 30 + n + x; b = zlib.decompressobj(-15).decompress(h[30 + n + x:]); io, = struct.unpack('<I', b[4:8]); T = {}
    if b[:4] != b'II*\0' or io > 40000: return None
    c, = struct.unpack('<H', b[io:io + 2])
    for i in range(c): t, y, n, v = struct.unpack('<HHII', b[io + 2 + 12 * i:io + 14 + 12 * i]); T[t] = (y, n, v)
    W, H = T[256][2] & 0xffffffff, T[257][2]; nx, ny = -(-W // 256), -(-H // 256); r = lambda t: np.frombuffer(b[T[t][2]:T[t][2] + 4 * T[t][1]], '<u4').astype(np.int64)
    if T[324][1] != nx * ny or T[325][2] + 4 * nx * ny > len(b): return None
    of, le = r(324), r(325); tab = b[T[347][2]:T[347][2] + T[347][1]]; m = np.zeros((H // 16 + 1, W // 16 + 1), np.uint8); f = lambda a, e: (int((a - q[2]) / q[4] / 16), int((q[3] - e) / q[4] / 16))
    for a, e in d['k']: cv2.circle(m, f(a, e), 21, 1, -1)
    for P in d['b'].values(): a, e = P.min(0), P.max(0); cv2.rectangle(m, (f(a[0], e[1])[0] - 1, f(a[0], e[1])[1] - 1), (f(e[0], a[1])[0] + 1, f(e[0], a[1])[1] + 1), 1, -1)
    J = [j for j in range(nx * ny) if m[j // nx * 16:j // nx * 16 + 16, j % nx * 16:j % nx * 16 + 16].any()]; im = np.zeros((H, W, 3), np.uint8); J.sort(key=lambda j: of[j]); R_ = []
    for j in J:
        if R_ and of[j] - of[R_[-1][-1]] < 330000: R_[-1].append(j)
        else: R_.append([j])
    if sum(of[r_[-1]] - of[r_[0]] + 170000 for r_ in R_) > l[2] * .8: return None
    for r_ in R_:
        a, e = int(of[r_[0]]), int(of[r_[-1]] + le[r_[-1]]); ok = False
        for po in range(5):
            z = 90000 + 130000 * po; c0 = max(0, int(a * l[2] / l[3]) - z - 90000); c1 = min(l[2], int(e * l[2] / l[3]) + z // 2)
            if c0 < 200000: o = np.frombuffer(zlib.decompressobj(-15).decompress(rd(u, st, c1)), np.uint8).astype(np.uint16); p = 0
            else:
                o, _ = okno(rd(u, st + c0, c1 - c0))
                if o is None: continue
                C = np.nonzero((o[:-2] == 255) & (o[1:-1] == 216) & (o[2:] == 255))[0]; ou = c0 * l[3] / l[2]; i, j = np.searchsorted(of, [ou - 900000, ou + len(o) + 900000]); D = (of[i:j][None] - C[:, None]).ravel(); D = D[np.abs(D - ou) < 900000]
                if not len(D): continue
                v, n = np.unique(D, return_counts=True); p = None
                for w_ in v[np.argsort(-n)[:12]]: # na čakaných miestach musia dlaždice naozaj začínať
                    i, j = np.searchsorted(of, [w_ + 40000, w_ + len(o) - 4])
                    if j - i >= 2 and np.isin(of[i:j] - w_, C).mean() > .95: p = int(w_); break
                if p is None: continue
            if p > a or p + len(o) < e or (o[a - p:e - p] > 255).any(): continue
            for j in r_:
                g = o[of[j] - p:of[j] - p + le[j]].astype(np.uint8).tobytes(); t = cv2.imdecode(np.frombuffer(tab[:-2] + g[2:], np.uint8), 1)
                if t is not None: y, x = j // nx * 256, j % nx * 256; t = t[:H - y, :W - x]; im[y:y + len(t), x:x + t.shape[1]] = t
            ok = True; break
        if not ok: return None
    return im
def tr(naspat=False):
    from pyproj import CRS, Transformer
    from pyproj.aoi import AreaOfInterest
    a, b = CRS.from_epsg(4326), CRS.from_epsg(5514); return Transformer.from_crs(*((b, a) if naspat else (a, b)), always_xy=True, area_of_interest=AreaOfInterest(16.8, 47.7, 22.6, 49.6))
def priprava(w, stv, stro):
    Z = json.load(open(w + '/zip.json')); T = {(k, n): v for k, n, v in json.load(open(w + '/tfw.json'))}; LI = []; G = collections.defaultdict(list)
    for k in Z:
        for l in Z[k]:
            if l[0].endswith('.tif') and (k, l[0][:-4]) in T: v = T[k, l[0][:-4]]; q = [k, l, v[4] - v[0] / 2, v[5] - v[3] / 2, v[0]]; [G[x, y].append(len(LI)) for x in range(int(q[2] // 2500), int((q[2] + 2499) // 2500) + 1) for y in range(int((q[3] - 1999) // 2000), int(q[3] // 2000) + 1)]; LI.append(q)
    t = tr(); O = collections.defaultdict(lambda: {'k': [], 'b': {}, 'c': []})
    def kde(X, Y):
        for i in G.get((int(X // 2500), int(Y // 2000)), []):
            q = LI[i]
            if q[2] <= X < q[2] + 2500 and q[3] - 2000 < Y <= q[3]: yield i
    ll = lambda x, y: (np.degrees(x / R), np.degrees(2 * np.arctan(np.exp(y / R)) - np.pi / 2))
    for x, y, K, Bu in json.load(gzip.open(stv, 'rt')):
        if K:
            P = np.array(K, float) + (x * A, y * A); X, Y = t.transform(*ll(P[:, 0], P[:, 1])); [O[i]['k'].append((round(a), round(b))) for a, b in zip(X, Y) for i in kde(a, b)]
        if Bu:
            I = list(Bu); n = [len(Bu[i]) // 2 for i in I]; P = np.array([v for i in I for v in Bu[i]], float).reshape(-1, 2) + (x * A, y * A); X, Y = t.transform(*ll(P[:, 0], P[:, 1])); s = 0
            for i, m in zip(I, n): p = np.stack([X[s:s + m], Y[s:s + m]], 1); s += m; [O[j]['b'].__setitem__(i, p.astype(np.float64)) for j in kde(*p.mean(0))]
    S = json.load(open(stro))['s']; P = np.array([q[:2] for q in S]); X, Y = t.transform(P[:, 0], P[:, 1])
    for n, (a, b) in enumerate(zip(X, Y)): [O[i]['c'].append((n, a, b)) for i in kde(a, b)]
    pickle.dump([(LI[i], dict(q)) for i, q in sorted(O.items())], open(w + '/praca.pkl', 'wb')); print('listov', len(O), 'GB', round(sum(LI[i][1][2] for i in O) / 1e9, 1), 'budov', len({b for q in O.values() for b in q['b']}))
def spracuj(b, q, d, ukaz=None):
    import rasterio; warnings.simplefilter('ignore'); cv2.setNumThreads(1)
    if not isinstance(b, bytes): im = b
    else:
      with rasterio.MemoryFile(b) as m, m.open() as r: im = cv2.cvtColor(np.moveaxis(r.read(), 0, 2), cv2.COLOR_RGB2BGR)
    x0, y0, mp = q[2:5]; h, w = im.shape[:2]; f = {}; H = cv2.resize(im, (w // 2, h // 2), interpolation=cv2.INTER_AREA); hm = np.zeros(H.shape[:2], np.uint8); gr = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY)
    for i, P in d['b'].items():
        p = np.stack([(P[:, 0] - x0) / mp, (y0 - P[:, 1]) / mp], 1); cv2.fillPoly(hm, [np.round(p / 2).astype(np.int32)], 1); a = np.maximum(0, np.floor(p.min(0)).astype(int) - 1); e = np.minimum((w, h), np.ceil(p.max(0)).astype(int) + 2)
        if min(e - a) < 6: continue
        m = np.zeros((e[1] - a[1], e[0] - a[0]), np.uint8); cv2.fillPoly(m, [np.round(p - a).astype(np.int32)], 1); m2 = cv2.erode(m, np.ones((5, 5), np.uint8)); m = m2 if m2.sum() > 40 else m; Yi, Xi = np.nonzero(m)
        if len(Yi) < 30: continue
        c = im[a[1]:e[1], a[0]:e[0]][Yi, Xi].astype(np.float32); l = c.mean(1)
        if l.mean() > 252 or l.mean() < 4: continue # okraj mozaiky
        z = c[l >= np.percentile(l, 40)]; o = np.median(z, 0); D = np.stack([Xi, Yi], 1) - np.array([Xi.mean(), Yi.mean()]); (_, _), (rw, rh), ug = cv2.minAreaRect(p.astype(np.float32)); ug = math.radians(ug); u = np.array([math.cos(ug), math.sin(ug)]); u = u if rw >= rh else np.array([-u[1], u[0]]); s = D @ u; t = D @ np.array([-u[1], u[0]])
        po = lambda v: int(100 * (np.median(l[v > 1]) - np.median(l[v < -1])) / max(20, l.mean())) if (v > 1).sum() > 9 and (v < -1).sum() > 9 else 0
        f[i] = [int(o[2]), int(o[1]), int(o[0]), po(t), po(s)]
    ok = np.full(H.shape[:2], 255, np.uint8)
    for a, e in d['k']: ok[min(h // 2 - 1, max(0, int((y0 - e) / mp / 2))), min(w // 2 - 1, max(0, int((a - x0) / mp / 2)))] = 0
    dk = cv2.distanceTransform(ok, cv2.DIST_L2, 3) * mp * 2; Bl = cv2.blur(H, (5, 5)); S = []; T = []
    if d.get('pas'): V = H.copy(); V[(dk > 130) & (cv2.dilate(hm, np.ones((25, 25), np.uint8)) == 0)] = 0; cv2.imwrite(d['pas'], V, [cv2.IMWRITE_JPEG_QUALITY, 88]) # dočasný pás 0,5 m na farby korún
    C = [[n, *map(int, Bl[min(h // 2 - 1, max(0, int((y0 - b) / mp / 2))), min(w // 2 - 1, max(0, int((a - x0) / mp / 2)))][::-1])] for n, a, b in d['c']]
    if ukaz:
        X, Y = int((ukaz[1] - x0) / mp), int((y0 - ukaz[2]) / mp); v = im.copy()
        for i, P in d['b'].items(): cv2.polylines(v, [np.round(np.stack([(P[:, 0] - x0) / mp, (y0 - P[:, 1]) / mp], 1)).astype(np.int32)], True, tuple(f[i][2::-1]) if i in f else (0, 0, 255), 3)
        for a, b, r in T: cv2.circle(v, (int(a * 2), int(b * 2)), int(r / mp), (0, 255, 255), 1)
        for n, a, b in d['c']: cv2.circle(v, (int((a - x0) / mp), int((y0 - b) / mp)), 4, (255, 0, 255), -1)
        cv2.imwrite(ukaz[0], v[max(0, Y - 500):Y + 500, max(0, X - 700):X + 700])
    return {'f': f, 's': S, 'c': C}
_VYP = threading.Semaphore(1) # vyhodnotenie potrebuje veľa pamäte
def cely(q, d):
    im = pas(q[0], q[1], q, d); im = clen(q[0], q[1]) if im is None else im
    with _VYP: return spracuj(im, q, d)
def beh(w, lim=1e9):
    os.makedirs(w + '/listy', exist_ok=True); L = pickle.load(open(w + '/praca.pkl', 'rb')); me = lambda q: w + '/listy/' + os.path.basename(q[1][0])[:-4] + '_' + q[0][:4] + '.json'; L = [q for q in L if not os.path.exists(me(q[0]))]; t0 = time.time(); h = [0, 0]; zam = threading.Semaphore(12)
    with cf.ThreadPoolExecutor(int(os.environ.get("VLAKNA", 6))) as p:
        def u(z):
            if time.time() - t0 > float(lim): return
            with zam:
                try:
                    q, d = z; d['pas'] = me(q)[:-5] + '.jpg'; r = cely(q, d); json.dump(r, open(me(q) + '~', 'w'), separators=(',', ':')); os.rename(me(q) + '~', me(q)); h[0] += 1
                except Exception as e: h[1] += 1; h[1] < 6 and print(z[0][1][0], repr(e)[:200], flush=True)
            if h[0] % 20 == 0: print(h, '/', len(L), round(time.time() - t0), 's', flush=True)
        list(p.map(u, L))
    print('KONIEC', h, len(L), flush=True)
if __name__ == '__main__':
    a = sys.argv[1:]
    if a[0] == 'priprava': priprava(*a[1:4])
    elif a[0] == 'beh': beh(*a[1:3])
    elif a[0] == 'jeden':
        q, d = next(z for z in pickle.load(open(a[1] + '/praca.pkl', 'rb')) if a[2] in z[0][1][0]); X, Y = (float(a[4]), float(a[5])) if len(a) > 5 else (d['k'][len(d['k']) // 2]); t = time.time(); b = clen(q[0], q[1]); print('čítanie', time.time() - t); t = time.time(); r = spracuj(b, q, d, (a[3], X, Y)); print(time.time() - t, len(r['f']), len(r['s']), len(r['c']), list(r['f'].items())[:5])
