#!/usr/bin/env python3
"""Kde hra kreslí les na priemyselných, obchodných a železničných plochách (lesNaSivom v src/polia.js) a či tam les naozaj je.
Použitie:  python3 tools/les-sivy.py zoznam.json výstup.json [priečinok na náhľady] [najviac kusov]   zoznam vyrobí tools/les-sivy-zoznam.mjs
Potom zapíš poradové čísla dobrých plôch do súboru a spusti: python3 tools/les-sivy.py zoznam.json výstup.json zapis dobre.json   vyrobí src/les-sivy.js, hra kreslí les len tam.
Bez priečinka len vypíše plochy. S priečinkom ku každej prečíta leteckú snímku (tools/kostoly/udaje.py rozbal), odhadne podiel korún a uloží náhľad s červeným obrysom na kontrolu okom.
Výstup: [[plocha m², šírka, dĺžka, druh, najbližší podnik na kúpu a vzdialenosť m, podiel korún], …] od najväčšej. Snímky do gitu nepatria. Treba numpy, opencv, rasterio, pyproj."""
import collections, glob, json, math, os, sys, numpy as np, cv2
KOR = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); N = 1024; Z = 2 ** 11; Q7 = np.ones((7, 7), np.uint8)
X = lambda lo: (lo + 180) / 360 * Z * N; Y = lambda la: (1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2 * Z * N
LO = lambda x: x / N / Z * 360 - 180; LA = lambda y: math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * y / N / Z))))
def dl(x, y, C={}):
    if (x, y) not in C: f = KOR + '/assets/polia/11/%d_%d.png' % (x, y); i = cv2.imread(f) if os.path.exists(f) else None; C[x, y] = np.zeros((N, N), np.uint8) if i is None else ((i[..., 2] <= 127) & (i[..., 1] > 127)).astype(np.uint8)
    return C[x, y]
def zapis(V, ano):
    """schválené plochy do src/les-sivy.js: obrysy v štvrtinách bodu mapy polí (priblíženie 11), prvý bod a potom rozdiely"""
    O = []
    for n in ano:
        gx, gy, s = V[n][7]; s = cv2.copyMakeBorder(s, 2, 2, 2, 2, cv2.BORDER_CONSTANT); s = cv2.dilate(s, np.ones((3, 3), np.uint8)); C, _ = cv2.findContours(s, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
        for c in C:
            c = cv2.approxPolyDP(c, 1, True)[:, 0]
            if len(c) > 2: a = c + (round(gx * 4) - 2, round(gy * 4) - 2); O.append([int(v) for v in np.concatenate([a[:1], np.diff(a, axis=0)]).ravel()])
    open(KOR + '/src/les-sivy.js', 'w').write('// Lesy v priemyselných zónach potvrdené leteckou snímkou. Vyrába tools/les-sivy.py, neupravovať ručne.\n// Obrysy: x, y v štvrtinách bodu mapy polí (priblíženie 11, 1024 bodov), prvý bod a potom rozdiely.\nexport const LESY = ' + json.dumps(O, separators=(',', ':')) + ';\n'); print('zapísané plochy', len(O))
def main(z, von, obr=None, naj=60):
    J = json.load(open(z)); H = {k: collections.defaultdict(list) for k in 'PLA'}; pr = lambda R: [np.array([(X(a), Y(b)) for a, b in r]) for r in R]
    def daj(k, c, R):
        x0, y0 = R[0].min(0) // N; x1, y1 = R[0].max(0) // N
        for i in range(int(x0), int(x1) + 1):
            for j in range(int(y0), int(y1) + 1): H[k][i, j].append((c, R))
    for k in 'PL':
        for c, R in J[k]: daj(k, c, pr(R))
    for f in glob.glob(KOR + '/assets/arealy/*.json'):
        d = json.load(open(f)); u, w = d['o']
        for c, *R in d['p']:
            O = []
            for r in R:
                q = np.array(r).reshape(-1, 2).cumsum(0) + (u, w); u, w = q[-1]; O.append(np.array([(X(a / 2e5), Y(b / 2e5)) for a, b in q]))
            daj('A', c, O)
    B = [(q['n'], q['lo'], q['la']) for q in json.load(open(KOR + '/data/priemysel.json'))['p']]; V = []; M4 = 4
    for (i, j), P in sorted(H['P'].items()):
        t = np.block([[dl(i + a, j + b) for a in (-1, 0, 1)] for b in (-1, 0, 1)])[N - 40:2 * N + 40, N - 40:2 * N + 40]; t = cv2.morphologyEx(t, cv2.MORPH_OPEN, Q7)[40:-40, 40:-40]
        if not t.any(): continue
        t = cv2.resize(t, None, fx=M4, fy=M4, interpolation=cv2.INTER_NEAREST)
        def mal(L):
            m = np.zeros((N * M4, N * M4), np.uint8)
            for _, R in L: a = [((r - (i * N, j * N)) * M4).round().astype(np.int32) for r in R]; q0 = np.concatenate(a); x0, y0 = np.maximum(q0.min(0), 0); x1, y1 = np.minimum(q0.max(0) + 1, N * M4); s = np.zeros((max(1, y1 - y0), max(1, x1 - x0)), np.uint8); cv2.fillPoly(s, [r - (x0, y0) for r in a], 1); m[y0:y1, x0:x1] |= s[:max(0, y1 - y0), :max(0, x1 - x0)]
            return m
        t = t & mal(P) & (1 - mal(H['L'].get((i, j), []))) & (1 - mal(H['A'].get((i, j), []))); t = cv2.morphologyEx(t, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)); n, l, st, ce = cv2.connectedComponentsWithStats(t)
        for k in range(1, n):
            la = LA(j * N + ce[k][1] / M4); m = 40075016.7 * math.cos(math.radians(la)) / Z / N / M4; pl = st[k][4] * m * m
            if pl < 400: continue
            y, x = np.nonzero(l[st[k][1]:st[k][1] + st[k][3], st[k][0]:st[k][0] + st[k][2]] == k); o = len(x) // 2; bx, by = x[o] + st[k][0], y[o] + st[k][1]; bo = (i * N + bx / M4, j * N + by / M4)
            dr = next((c for c, R in P if cv2.pointPolygonTest(R[0].astype(np.float32), bo, False) >= 0), '?'); lo = LO(i * N + ce[k][0] / M4); b = min(B, key=lambda q: math.hypot((q[1] - lo) * 73.5, (q[2] - la) * 111.2)); s = (l[st[k][1]:st[k][1] + st[k][3], st[k][0]:st[k][0] + st[k][2]] == k).astype(np.uint8)
            V.append([round(pl), round(la, 5), round(lo, 5), dr, b[0], round(math.hypot((b[1] - lo) * 73500, (b[2] - la) * 111200)), None, (i * N + st[k][0] / M4, j * N + st[k][1] / M4, s)])
    V.sort(key=lambda q: -q[0]); print('plôch', len(V), 'spolu ha', round(sum(q[0] for q in V) / 1e4)); print({k: sum(1 for q in V if q[0] > k) for k in (1000, 5000, 10000, 50000, 100000)})
    if obr == 'zapis': return zapis(V, json.load(open(naj)))
    if obr:
        from concurrent.futures import ThreadPoolExecutor; os.makedirs(obr, exist_ok=True); sys.path.insert(0, KOR + '/tools'); import letecke as T; tr = T.tr(); W = '/tmp/kostoly/'; E = {(k, m): v for k, m, v in json.load(open(W + 'tfw.json'))}; ZI = json.load(open(W + 'zip.json')); MB = 1.
        def jedna(a):
            n, q = a; gx, gy, s = q[7]; h, w = s.shape; r = [tr.transform(LO(gx + u / M4), LA(gy + v / M4)) for u, v in ((0, 0), (w, 0), (0, h), (w, h))]; x0, x1 = min(p[0] for p in r) - 40, max(p[0] for p in r) + 40; y0, y1 = min(p[1] for p in r) - 40, max(p[1] for p in r) + 40; ih, iw = int((y1 - y0) / MB), int((x1 - x0) / MB); O = np.zeros((ih, iw, 3), np.uint8)
            for k in ZI:
                for l in ZI[k]:
                    v = E.get((k, l[0][:-4])) if l[0].endswith('.tif') else None
                    if not v or not (v[4] < x1 and v[4] + 2500 > x0 and v[5] > y0 and v[5] - 2000 < y1): continue
                    c = [k, l, v[4] - v[0] / 2, v[5] - v[3] / 2, v[0]]
                    try: im = T.pas(k, l, c, {'k': [(a, b) for a in np.arange(x0, x1 + 80, 80) for b in np.arange(y0, y1 + 80, 80)], 'b': {}}); im = cv2.imdecode(np.frombuffer(T.clen(k, l), np.uint8), 1) if im is None else im
                    except Exception as e: print(l[0], str(e)[:60]); continue
                    yy, xx = np.mgrid[0:ih, 0:iw]; a = ((x0 + (xx + .5) * MB - c[2]) / c[4]).astype(int); b = ((c[3] - y1 + (yy + .5) * MB) / c[4]).astype(int); m = (a >= 0) & (a < im.shape[1]) & (b >= 0) & (b < im.shape[0]) & ~O.any(2); im = cv2.blur(im, (3, 3)); O[m] = im[b[m], a[m]]
            yy, xx = np.mgrid[0:ih, 0:iw]; lo, la = tr.transform(x0 + (xx + .5) * MB, y1 - (yy + .5) * MB, direction='INVERSE'); u = ((X(lo) - gx) * M4).astype(int); v = (((1 - np.arcsinh(np.tan(np.radians(la))) / np.pi) / 2 * Z * N - gy) * M4).astype(int); ok = (u >= 0) & (u < w) & (v >= 0) & (v < h); m = np.zeros((ih, iw), np.uint8); m[ok] = s[v[ok], u[ok]]
            if not O[m > 0].any(): return
            f = O.astype(np.float32); g = f @ np.array([.1, .6, .3], np.float32); d = np.abs(g - cv2.GaussianBlur(g, (0, 0), 3)); d = cv2.GaussianBlur(d, (0, 0), 4); z = cv2.GaussianBlur(g, (0, 0), 4); G = cv2.GaussianBlur(f, (0, 0), 4); kor = (z < 105) & (d > 3.2) & (G[..., 1] > G[..., 2] * 1.02) # koruny sú tmavé, zelené a nerovné
            q[6] = round(float(kor[m > 0].mean()), 2); C, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE); cv2.drawContours(O, C, -1, (0, 0, 255), 2); cv2.imwrite(obr + '/%03d.jpg' % n, O)
        with ThreadPoolExecutor(6) as p: list(p.map(jedna, list(enumerate(V))[:int(naj)]))
    json.dump([q[:7] for q in V], open(von, 'w'), ensure_ascii=False)
    for n, q in enumerate(V[:int(naj)]): print(n, *q[:7])
if __name__ == '__main__': main(*sys.argv[1:])
