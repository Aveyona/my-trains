#!/usr/bin/env python3
"""My Trains: skutočné stromy pri trati z mapy výšky porastov (High Resolution Canopy Height Maps v2, © Meta a World Resources Institute, CC BY 4.0).

Použitie:  python3 tools/koruny.py beh stvorce.json.gz <vystup>      štvorce pripraví tools/orto.py priprava; číta sa len pás pri trati, dá sa prerušiť a spustiť znova
           python3 tools/koruny.py spoj <vystup> stromy.json           {"f": {}, "s": [[lon, lat, 0, výška m]...]} pre tools/okraj.py
Treba numpy, opencv a rasterio.
"""
import concurrent.futures, glob, gzip, json, math, os, sys, threading, time
os.environ.update(GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR', GDAL_HTTP_MERGE_CONSECUTIVE_RANGES='YES', GDAL_HTTP_MAX_RETRY='4', GDAL_HTTP_RETRY_DELAY='2')
import cv2, numpy as np, rasterio
from rasterio.windows import Window
U = '/vsicurl/https://dataforgood-fb-data.s3.amazonaws.com/forests/v2/global/dinov3_global_chm_v2_ml3/chm/%s.tif'; R = 6378137.0; O = math.pi * R; A = 750.0; N = 32768; PX = 2 * O / 2 ** 10 / N; T = threading.local()
def qk(x, y, z=10): return ''.join(str(((x >> i) & 1) | (((y >> i) & 1) << 1)) for i in range(z - 1, -1, -1))
def subor(x, y):
    M = T.__dict__.setdefault('m', {}); k = (x, y)
    if k not in M:
        if len(M) > 6: M.pop(next(iter(M))).close()
        M[k] = rasterio.open(U % qk(x, y))
    return M[k]
def vyrez(c0, r0, w, h): # výrez v bodoch celosvetovej mriežky, aj cez hranice súborov
    o = np.zeros((h, w), np.uint8)
    for x in range(c0 // N, (c0 + w - 1) // N + 1):
        for y in range(r0 // N, (r0 + h - 1) // N + 1):
            a, b, c, d = max(c0, x * N), max(r0, y * N), min(c0 + w, (x + 1) * N), min(r0 + h, (y + 1) * N); o[b - r0:d - r0, a - c0:c - c0] = subor(x, y).read(1, window=Window(a - x * N, b - y * N, c - a, d - b))
    return o
def jeden(q):
    x, y, K, _ = q; c0, r0 = int((x * A + O) / PX), int((O - (y + 1) * A) / PX); n = int(A / PX) + 1; m = 8; H = vyrez(c0 - m, r0 - m, n + 2 * m, n + 2 * m).astype(np.float32); la = 2 * math.atan(math.exp((y + .5) * A / R)) - math.pi / 2; mp = PX * math.cos(la)
    ok = np.full(H.shape, 255, np.uint8)
    for a, b in K: ok[min(H.shape[0] - 1, max(0, int((A - b) / PX) + m)), min(H.shape[1] - 1, max(0, int(a / PX) + m))] = 0
    d = cv2.distanceTransform(ok, cv2.DIST_L2, 5) * mp; s = cv2.GaussianBlur(H, (0, 0), .8) + np.random.default_rng(x * 7919 + y).random(H.shape, np.float32) * .9; w = int(5.2 / mp) | 1
    t = (s >= cv2.dilate(s, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (w, w))) - 1e-6) & (H >= 3) & (d < 78); t[:m] = t[-m:] = False; t[:, :m] = t[:, -m:] = False; o = []
    for r, c in zip(*np.nonzero(t)): o.append([round(math.degrees(float((c0 - m + c + .5) * PX - O) / R), 6), round(math.degrees(2 * math.atan(math.exp(float(O - (r0 - m + r + .5) * PX) / R)) - math.pi / 2), 6), 0, int(H[r, c])])
    return o
def beh(vstup, out):
    os.makedirs(out, exist_ok=True); L = [q for q in json.load(gzip.open(vstup, 'rt')) if not os.path.exists('%s/%d_%d.json' % (out, q[0], q[1]))]; t0 = time.time(); h = [0, 0, 0]
    def u(q):
        for i in range(3):
            try: v = jeden(q); break
            except Exception as e: v = str(e)[:140]; T.__dict__.pop('m', 0); time.sleep(2)
        if isinstance(v, str): h[1] += 1; h[1] < 4 and print(q[:2], v, flush=True); return
        json.dump(v, open('%s/%d_%d.json' % (out, q[0], q[1]), 'w'), separators=(',', ':')); h[0] += 1; h[2] += len(v)
        if h[0] % 200 == 0: print(h, '/', len(L), round(time.time() - t0), 's', flush=True)
    with concurrent.futures.ThreadPoolExecutor(6) as p: list(p.map(u, L))
    print('KONIEC', h, round(time.time() - t0), 's', flush=True)
def spoj(out, ciel): S = [s for f in sorted(glob.glob(out + '/*.json')) for s in json.load(open(f))]; json.dump({'f': {}, 's': S}, open(ciel, 'w'), separators=(',', ':')); print('stromov', len(S))
if __name__ == '__main__': (beh if sys.argv[1] == 'beh' else spoj)(*sys.argv[2:4])
