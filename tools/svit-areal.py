#!/usr/bin/env python3
"""Továrenský areál vo Svite (Chemosvit): haly ako kvádre so skutočnou výškou a farbou strechy, údaje pre src/modely/stavby/svit-areal.js.

Výšky: laserové skenovanie, povrch DMP 1.0 (© ÚGKK SR, CC BY 4.0). Farby striech: Ortofotomozaika SR 2019 (© GKÚ Bratislava, NLC, CC BY 4.0). Obrysy domov a koľaje: © prispievatelia OpenStreetMap (ODbL).
Postup:
  1. python3 tools/kostoly/udaje.py rozbal; python3 tools/kostoly/index.py (stačí časť, ktorá zapíše /tmp/orto/li/DMP1.npz a li.py)
  2. python3 tools/kostoly/okno.py svit 49.0567 20.187 1050 650      výšky po 1 m do /tmp/kostoly/svit.npy
  3. python3 tools/svit-areal.py snimka                             letecká snímka zo štyroch mapových listov do /tmp/kostoly/svit-celok.jpg
  4. python3 tools/svit-areal.py                                    zapíše src/modely/stavby/udaje-svit-areal.js (asi minúta)
     python3 tools/svit-areal.py nahlad /tmp/obr                    obrázok: namerané výšky a kvádre pod sebou
Osi areálu: u na východ pozdĺž hlavnej cesty, v na juh, stred 49.0567, 20.187, otočenie -7,7°. Kváder: [u0, u1, v0, v1, strecha, spodok, farba, druh, [brány]], výšky v dm nad nm oblasti.
Silá, chladiaca veža, výšková budova, komíny a potrubné mosty sú v modeli ručne z tých istých meraní."""
import gzip, heapq, json, math, os, sys, urllib.request
import numpy as np, cv2
from concurrent.futures import ProcessPoolExecutor
TU = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, TU); import letecke
W = os.environ.get('KOSTOLY', '/tmp/kostoly').rstrip('/') + '/'; LA0, LO0, RX, RY = 49.0567, 20.187, 1050, 650
KZ = 111200.0; KX = 72969.0; UH = math.radians(-7.7); C, S = math.cos(UH), math.sin(UH); U0, U1, V0, V1 = -670, 735, -232, 205
T = letecke.tr(); CX, CY = map(int, T.transform(LO0, LA0))
OBLASTI = [-665, -381, -255, -138, 0, 165, 284, 402, 518, 625, 730]
# ručný model kreslí: [u0, u1, v0, v1]
VYREZY = [[-602, -592, -203, -169], [-588, -570, -203, -185], [-381, -349, -36, -23], [124, 135, -51, -11], [11, 37, -56, -30], [642, 681, 46, 84], [-408, -378, -191, -174]]
# haly so sedlovou alebo oblúkovou strechou: [u0, u1, v0, v1, os hrebeňa]
SEDLA = [[24, 42, -141, -92, 'v'], [56, 75, -141, -92, 'v'], [-303, -259, -103, -69, 'v'], [-295, -273, 4, 48, 'v']]

# potrubné mosty [u, v]; výšku dá laser
POTRUBIE = [[[-524, -122], [-508, -122], [-508, -56.5]], [[-524, -56.5], [-250, -57.5], [9.5, -57.5], [9.5, -71], [397, -71], [412, -71], [414, -78]], [[-430, -190], [-430, -127], [-458, -127], [-524, -122]], [[276, -201], [276, -71]], [[263, -202], [292, -202]],
            [[397, -71], [397, 98], [440, 109], [523, 109]], [[397, 28], [500, 29], [501, 80], [545, 80]], [[523, -181], [523, 145], [555, 167], [655, 167]], [[-137, -55], [-137, 54]], [[118, -71], [130, -53]], [[139, -120], [139, -72]]]


def snimka():
    x, y = CX, CY; E = {(k, m): v for k, m, v in json.load(open(W + 'tfw.json'))}; Z = json.load(open(W + 'zip.json')); M = np.zeros((8 * RY, 8 * RX, 3), np.uint8)
    for k in Z:
        for l in Z[k]:
            v = E.get((k, l[0][:-4])) if l[0].endswith('.tif') else None
            if not v or v[4] > x + RX or v[4] + 2500 < x - RX or v[5] < y - RY or v[5] - 2000 > y + RY: continue
            im = cv2.imdecode(np.frombuffer(letecke.clen(k, l), np.uint8), 1); s = v[0]; ox = round((v[4] - s / 2 - (x - RX)) / s); oy = round(((y + RY) - (v[5] - v[3] / 2)) / s); h, w = im.shape[:2]
            a, b, c, d = max(0, ox), min(M.shape[1], ox + w), max(0, oy), min(M.shape[0], oy + h); P = im[c - oy:d - oy, a - ox:b - ox]; m = P.any(2); M[c:d, a:b][m] = P[m]
    cv2.imwrite(W + 'svit-celok.jpg', M, [1, 92]); print('snímka pokrýva', M.any(2).mean())


def rez(src, k):
    u, v = np.meshgrid(np.arange(U0, U1, 1 / k) + .5 / k, np.arange(V0, V1, 1 / k) + .5 / k); x, z = u * C - v * S, u * S + v * C
    X, Y = T.transform((LO0 + x / KX).ravel(), (LA0 - z / KZ).ravel()); m = src.shape[1] / (2 * RX)
    return cv2.remap(src, ((np.array(X).reshape(u.shape) - CX + RX) * m - .5).astype(np.float32), ((CY + RY - np.array(Y).reshape(u.shape)) * m - .5).astype(np.float32), cv2.INTER_LINEAR if src.ndim == 3 else cv2.INTER_NEAREST)


def uv(lo, la): x, z = (lo - LO0) * KX, (LA0 - la) * KZ; return x * C + z * S, -x * S + z * C


def budovy():
    import mapbox_vector_tile as mvt
    N = 2 ** 14; g = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'mapa/1'}), timeout=60).read(); U = json.loads(g('https://tiles.openfreemap.org/planet'))['tiles'][0]; o = []
    for x in range(9109, 9111 + 1):
        for y in range(5621, 5623 + 1):
            d = g(U.replace('{z}', '14').replace('{x}', str(x)).replace('{y}', str(y))); d = mvt.decode(gzip.decompress(d) if d[:2] == b'\x1f\x8b' else d).get('building')
            for f in d['features'] if d else []:
                Q = f['geometry']['coordinates']; Q = [Q] if f['geometry']['type'] == 'Polygon' else Q; e = d['extent']
                for P in Q: o.append([uv((x + p[0] / e) / N * 360 - 180, math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (y + 1 - p[1] / e) / N))))) for p in P[0]])
    return o


def kolaje():
    o = []
    for q in ('6_0', '7_0'):
        import glob
        for F in glob.glob(TU + '/../assets/siet/*' + q + '.json'):
            for e in json.load(open(F)).get('e', []):
                p = e['p']; x, y = p[0], p[1]; P = [(x, y)]
                for i in range(2, len(p), 2): x += p[i]; y += p[i + 1]; P.append((x, y))
                if abs(P[0][0] / 1e7 - LO0) < .03 and abs(P[0][1] / 1e7 - LA0) < .02: o.append([uv(a / 1e7, b / 1e7) for a, b in P])
    return o


def najvacsi(M):
    h = np.zeros(M.shape[1] + 1, int); best = (0, 0, 0, 0, 0)
    for r in range(M.shape[0]):
        h[:-1] = (h[:-1] + 1) * M[r]; st = []
        if not h.any(): continue
        for c, k in enumerate(h.tolist()):
            s = c
            while st and st[-1][1] > k:
                s, q = st.pop(); A = q * (c - s)
                if A > best[0]: best = (A, s, c, r - q + 1, r + 1)
            if k and (not st or st[-1][1] < k): st.append((s, k))
    return best


def kvadre(q):
    n, Z, vol, u0, naj, tol = q; vol = vol.copy(); O = []; lo, hi = (int(Z[vol].min()), int(Z[vol].max()) + 1) if vol.any() else (0, 0); H = []; ver = 0; kedy = {}
    f = lambda L: najvacsi((vol & (np.abs(Z - L) < tol)).astype(int))
    for L in np.arange(lo, hi, .5): b = f(L); heapq.heappush(H, (-b[0], L, b)); kedy[L] = 0
    while H:
        s, L, b = heapq.heappop(H)
        if -s < naj: break
        if kedy[L] != ver: b = f(L); kedy[L] = ver; heapq.heappush(H, (-b[0], L, b)); continue
        _, a, c, d, e = b; h = float(np.median(Z[d:e, a:c])); O.append([u0 + a, u0 + c, V0 + d, V0 + e, h]); vol[d:e, a:c] = False; ver += 1; heapq.heappush(H, (s, L, b))
    return n, O


def svetliky(N, Z, a, b):
    n, L, s, _ = cv2.connectedComponentsWithStats(N[:, a - U0:b - U0].astype(np.uint8), connectivity=4); o = []
    for i in range(1, n):
        x, y, w, h, A = s[i]
        if A < 9 or A < .6 * w * h or min(w, h) < 2: continue
        q = Z[y:y + h, x + a - U0:x + a - U0 + w][L[y:y + h, x:x + w] == i]; o.append([int(a + x), int(a + x + w), int(V0 + y), int(V0 + y + h), float(np.median(q)), float(q.min()) - 1.5])
    return o


def main():
    A = np.load(W + 'svit.npy').astype(np.float32); Z = rez(cv2.medianBlur(np.nan_to_num(A, nan=735), 3), 1); J = rez(cv2.imread(W + 'svit-celok.jpg'), 1); BU, KO = budovy(), kolaje(); N, M_ = Z.shape
    M = np.zeros(Z.shape, np.uint8); posun = lambda P: (np.array(P) - (U0, V0)).round().astype(np.int32)
    for P in BU: cv2.fillPoly(M, [posun(P)], 1)
    # zem: najnižšie miesta mimo domov preložené plochou druhého stupňa (rieka a svah za ňou sa vynechajú)
    B = cv2.dilate(M, np.ones((9, 9))); e = cv2.erode(Z, np.ones((9, 9))); y, x = np.nonzero(B == 0); u, v = x + U0, y + V0; k = (v < 60) & (v > -190); u, v, z = u[k][::17] / 500, v[k][::17] / 200, e[y[k], x[k]][::17]; F = lambda u, v: np.stack([u * 0 + 1, u, v, u * u, u * v, v * v], -1); w = np.ones(len(z), bool)
    for _ in range(8): c, *_r = np.linalg.lstsq(F(u[w], v[w]), z[w], rcond=None); d = z - F(u, v) @ c; w = np.abs(d) < max(.8, 1.5 * np.std(d[w]))
    uu, vv = np.meshgrid(np.arange(U0, U1) + .5, np.arange(V0, V1) + .5); zem = (F(uu / 500, vv / 200) @ c).astype(np.float32); print('zem', [round(float(zem[232, i]), 1) for i in range(0, M_, 200)])
    vol = (cv2.dilate(M, np.ones((5, 5))) > 0) & (Z - zem > 3.3)
    for a, b, c_, d in VYREZY + [q[:4] for q in SEDLA]: vol[c_ - V0:d - V0, a - U0:b - U0] = False
    vol = cv2.morphologyEx(vol.astype(np.uint8), cv2.MORPH_OPEN, np.ones((4, 4))) > 0
    # základ striech bez svetlíkov a šedov: tie sú užšie ako 9 m a kreslia sa navrch ako samostatné pásy
    ZZ = Z.copy(); ZZ[~vol] = zem[~vol]; HL = cv2.morphologyEx(cv2.morphologyEx(ZZ, cv2.MORPH_CLOSE, np.ones((5, 5))), cv2.MORPH_OPEN, np.ones((11, 11))); HL = np.where(vol & (HL - zem > 3), HL, ZZ); NAD = vol & (ZZ - HL > .7); Z1 = HL
    PR = [(i, Z1[:, a - U0:b - U0], vol[:, a - U0:b - U0], a, 26, .9) for i, (a, b) in enumerate(zip(OBLASTI, OBLASTI[1:]))]
    with ProcessPoolExecutor() as p: R = dict(p.map(kvadre, PR))
    von = []; prazdne = np.zeros(Z.shape, np.uint8); m3 = np.zeros_like(Z)
    farba = lambda a, b, c, d: '%02x%02x%02x' % tuple(int(min(255, max(0, q))) for q in (np.median(J[c - V0:d - V0, a - U0:b - U0].reshape(-1, 3), 0)[::-1] * (1.13, .97, 1.02)))
    def brany(a, b, c, d):
        o = []
        for P in KO:
            for p, q in zip(P, P[1:]):
                for t in np.linspace(0, 1, 12):
                    x, y = p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t
                    if a - 2 < x < b + 2 and c - 2 < y < d + 2: o.append((round(x), round(y, 1)))
        return o
    for i, (a, b) in enumerate(zip(OBLASTI, OBLASTI[1:])):
        K = [q for q in R[i] if min(q[1] - q[0], q[3] - q[2]) >= 4]; SV = svetliky(NAD, ZZ, a, b); nm = round(float(np.min(zem[60:260, a - U0:b - U0])), 1); k = []; s = [q for q in SEDLA if a <= q[0] < b]
        for q in K:
            g = float(zem[(q[2] + q[3]) // 2 - V0, (q[0] + q[1]) // 2 - U0]); br = brany(*q[:4]); f = farba(*q[:4]); prazdne[q[2] - V0:q[3] - V0, q[0] - U0:q[1] - U0] = 1; m3[q[2] - V0:q[3] - V0, q[0] - U0:q[1] - U0] = q[4] - g
            if br: print('koľaj pod kvádrom', q, 'výška', round(q[4] - g, 1), 'v', sorted({y for _, y in br})[:1], sorted({y for _, y in br})[-1:])
            k.append([q[0], q[1], q[2], q[3], round((q[4] - nm) * 10), round((g - nm) * 10), f] + ([1] if br else []))
        se = []
        for q in s:
            Q = Z[q[2] - V0:q[3] - V0, q[0] - U0:q[1] - U0]; w = Q.shape[1]; g = float(zem[(q[2] + q[3]) // 2 - V0, (q[0] + q[1]) // 2 - U0]); se.append([*q[:4], round((float(np.median(Q[4:-4, 1:3])) - nm) * 10), round((float(np.median(Q[4:-4, w // 2 - 1:w // 2 + 1])) - nm) * 10), round((g - nm) * 10), farba(*q[:4])]); prazdne[q[2] - V0:q[3] - V0, q[0] - U0:q[1] - U0] = 1
        von.append({'u': [a, b], 'nm': nm, 'k': k, 'e': se, 'n': [[*q[:4], round((q[4] - nm) * 10), round((q[5] - nm) * 10)] for q in SV], 's': []})
    for P in POTRUBIE:
        for p, q in zip(P, P[1:]):
            r = [0.0, 1.0] + [(h - p[0]) / (q[0] - p[0]) for h in OBLASTI if min(p[0], q[0]) < h < max(p[0], q[0])]; r.sort()
            for t0, t1 in zip(r, r[1:]):
                a, b = ([p[i] + (q[i] - p[i]) * t for i in (0, 1)] for t in (t0, t1)); m = (a[0] + b[0]) / 2; o = next(o for o in von if o['u'][0] <= m < o['u'][1]); n = max(2, int(math.dist(a, b) // 2)); h = []
                for t in np.linspace(.03, .97, n):
                    x, y = int(a[0] + (b[0] - a[0]) * t - U0), int(a[1] + (b[1] - a[1]) * t - V0); h.append(float(Z[y - 2:y + 3, x - 2:x + 3].max()))
                g = float(zem[int((a[1] + b[1]) / 2 - V0), int(m - U0)]); hm = float(np.median(h)); hm = g + 9 if hm - g > 16 else max(hm, g + 5); o.setdefault('p', []).append([round(a[0], 1), round(a[1], 1), round(b[0], 1), round(b[1], 1), round((hm - o['nm']) * 10), round((g - o['nm']) * 10)])
    for q in VYREZY: prazdne[q[2] - V0:q[3] - V0, q[0] - U0:q[1] - U0] = 1
    nezakryte = 0
    for P in BU:
        Q = posun(P); m = np.zeros(Z.shape, np.uint8)
        if Q[:, 0].max() < 0 or Q[:, 1].max() < 0 or Q[:, 0].min() > M_ or Q[:, 1].min() > N: continue
        cv2.fillPoly(m, [Q], 1); A_ = int(m.sum())
        if A_ < 6: continue
        if (m & prazdne).sum() < .35 * A_: nezakryte += 1; continue
        d = cv2.distanceTransform(m, cv2.DIST_L2, 3); y, x = np.unravel_index(d.argmax(), d.shape); x, y = int(x + U0), int(y + V0); next((o for o in von if o['u'][0] <= x < o['u'][1]), von[0 if x < 0 else -1])['s'].append([x, y])
    print('potrubie', [q for o in von for q in o.get('p', [])])
    for P in KO:
        if max(p[0] for p in P) > U0 and len(P) > 1 and P[0][1] > -230: print('koľaj', [round(q) for q in P[0]], [round(q) for q in P[len(P) // 2]], [round(q) for q in P[-1]])
    print('kvádrov', [len(o['k']) for o in von], 'nadstavieb', sum(len(o['n']) for o in von), 'domov skrytých', sum(len(o['s']) for o in von), 'ostáva z mapy', nezakryte)
    if sys.argv[1:2] == ['nahlad']:
        f = lambda X: cv2.applyColorMap((np.clip(X / 32, 0, 1) * 255).astype(np.uint8), cv2.COLORMAP_TURBO); I = [f(Z - zem), f(m3)]; os.makedirs(sys.argv[2], exist_ok=True)
        for o in von:
            for q in o['n']: cv2.rectangle(I[1], (q[0] - U0, q[2] - V0), (q[1] - U0, q[3] - V0), (200, 0, 255), 1)
            for q in o['k']: cv2.rectangle(I[1], (q[0] - U0, q[2] - V0), (q[1] - U0, q[3] - V0), (255, 255, 255), 1)
        cv2.imwrite(sys.argv[2] + '/svit.png', np.vstack(I))
    else:
        F_ = TU + '/../src/modely/stavby/udaje-svit-areal.js'; open(F_, 'w').write('// Vytvára tools/svit-areal.py: kvádre [u0, u1, v0, v1, strecha, zem (dm nad nm), farba strechy, 1 = pod strechou ide koľaj] z laserového merania (© ÚGKK SR, CC BY 4.0) a leteckej snímky (© GKÚ Bratislava, NLC, CC BY 4.0), domy na skrytie s © prispievatelia OpenStreetMap (ODbL). n = nadstavby a svetlíky, e = haly so sedlom, p = potrubné mosty. Neupravovať ručne.\nexport const O = ' + json.dumps(von, separators=(',', ':')) + ';\n'); print(os.path.getsize(F_), 'B')


if __name__ == '__main__': snimka() if sys.argv[1:2] == ['snimka'] else main()
