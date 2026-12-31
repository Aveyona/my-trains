#!/usr/bin/env python3
"""Tepláreň Košice (TEKO): stavby areálu ako kvádre so skutočnou výškou a farbou strechy, hromada uhlia ako výšková mriežka. Údaje pre src/modely/stavby/teplaren-kosice.js.

Výšky: laserové skenovanie, povrch DMP 1.0 (© ÚGKK SR, CC BY 4.0). Farby striech: Ortofotomozaika SR 2019 (© GKÚ Bratislava, NLC, CC BY 4.0). Obrysy domov: © prispievatelia OpenStreetMap (ODbL).
Postup:
  1. python3 tools/kostoly/udaje.py rozbal; python3 tools/kostoly/index.py (stačí časť, ktorá zapíše /tmp/orto/li/DMP1.npz a li.py)
  2. python3 tools/kostoly/okno.py teko 48.6970 21.2722 450 700   výšky po 1 m do /tmp/kostoly/teko.npy
  3. python3 tools/teplaren-kosice.py snimka                      letecká snímka zo všetkých mapových listov do /tmp/kostoly/teko-celok.jpg
  4. python3 tools/teplaren-kosice.py                             zapíše src/modely/stavby/udaje-teplaren-kosice.js
     python3 tools/teplaren-kosice.py nahlad /tmp/obr.png         obrázok: namerané výšky a kvádre vedľa seba
     python3 tools/teplaren-kosice.py zmeraj                      miery stavieb, ktoré kreslí ručný model
Osi areálu: u na východ, v na juh pozdĺž kotolne, stred 48.6970, 21.2722, otočenie -11,3°. Kváder: [u0, u1, v0, v1, strecha, farba], výška v dm nad nm.
Komíny, silá, pásový most, zásobník na uhlie a potrubia sú v modeli ručne z tých istých meraní."""
import gzip, json, math, os, sys, urllib.request
import numpy as np, cv2
TU = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, TU); import letecke
from oceliarne import kvadre
W = os.environ.get('KOSTOLY', '/tmp/kostoly').rstrip('/') + '/'; LA0, LO0, RX, RY = 48.6970, 21.2722, 450, 700
KX, KZ = 73482.0, 111200.0; UH = math.radians(-11.3); C, S = math.cos(UH), math.sin(UH); U0, U1, V0, V1 = -115, 118, -200, 300
T = letecke.tr(); CX, CY = map(int, T.transform(LO0, LA0)); PAS = [(-200, 50), (50, 300)]
# [u0, u1, v0, v1]: kreslí ručný model alebo tu stavba nie je (komíny, silá, pásový most, zásobník, potrubný most pri vlečke, hromady uhlia, stromy)
VYREZY = [[-17, -4, -128, -114], [-23, -9, -30, -16], [-41, -21, -139, -110], [-46, -24, -88, -66], [28, 46, 66, 275], [-115, 72, 66, 84], [62, 72, 34, 84], [-66, -46, 76, 242], [-115, -75, -115, 300], [-46, 30, 84, 300], [-90, 118, 290, 300], [46, 118, 170, 300], [-115, -48, -200, 300], [-20, -8, -175, 0]]
HALDA = [-46, 32, 84, 304, 6]  # u0, u1, v0, v1, krok mriežky


def snimka():
    x, y = CX, CY; E = {(k, m): v for k, m, v in json.load(open(W + 'tfw.json'))}; Z = json.load(open(W + 'zip.json')); M = np.zeros((8 * RY, 8 * RX, 3), np.uint8)
    for k in Z:
        for l in Z[k]:
            v = E.get((k, l[0][:-4])) if l[0].endswith('.tif') else None
            if not v or v[4] > x + RX or v[4] + 2500 < x - RX or v[5] < y - RY or v[5] - 2000 > y + RY: continue
            im = cv2.imdecode(np.frombuffer(letecke.clen(k, l), np.uint8), 1); s = v[0]; ox = round((v[4] - s / 2 - (x - RX)) / s); oy = round(((y + RY) - (v[5] - v[3] / 2)) / s); h, w = im.shape[:2]
            a, b, c, d = max(0, ox), min(M.shape[1], ox + w), max(0, oy), min(M.shape[0], oy + h); P = im[c - oy:d - oy, a - ox:b - ox]; m = P.any(2); M[c:d, a:b][m] = P[m]
    cv2.imwrite(W + 'teko-celok.jpg', M, [1, 92]); print('snímka pokrýva', M.any(2).mean())


def rez(s, i):
    u, v = np.meshgrid(np.arange(U0, U1) + .5, np.arange(V0, V1) + .5); x, z = u * C - v * S, u * S + v * C; X, Y = T.transform((LO0 + x / KX).ravel(), (LA0 - z / KZ).ravel()); m = s.shape[1] / (2 * RX)
    return cv2.remap(s, ((np.array(X).reshape(u.shape) - CX + RX) * m - .5).astype(np.float32), ((CY + RY - np.array(Y).reshape(u.shape)) * m - .5).astype(np.float32), i)


def uv(lo, la): x, z = (lo - LO0) * KX, (LA0 - la) * KZ; return x * C + z * S, -x * S + z * C


def budovy():
    """obrysy domov z mapy (tiles.openfreemap.org, © prispievatelia OpenStreetMap)"""
    import mapbox_vector_tile as mvt
    N = 2 ** 14; g = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'mapa/1'}), timeout=60).read(); U = json.loads(g('https://tiles.openfreemap.org/planet'))['tiles'][0]; o = []; X = int((LO0 + 180) / 360 * N); Y = int((1 - math.asinh(math.tan(math.radians(LA0))) / math.pi) / 2 * N)
    for x in (X - 1, X, X + 1):
        for y in (Y - 1, Y, Y + 1):
            d = g(U.replace('{z}', '14').replace('{x}', str(x)).replace('{y}', str(y))); d = mvt.decode(gzip.decompress(d) if d[:2] == b'\x1f\x8b' else d).get('building')
            for f in d['features'] if d else []:
                Q = f['geometry']['coordinates']; Q = [Q] if f['geometry']['type'] == 'Polygon' else Q; e = d['extent']
                for P in Q: o.append([uv((x + p[0] / e) / N * 360 - 180, math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (y + 1 - p[1] / e) / N))))) for p in P[0]])
    return o


def main():
    Z = rez(np.nan_to_num(np.load(W + 'teko.npy'), nan=203).astype(np.float32), 0); J = rez(cv2.GaussianBlur(cv2.imread(W + 'teko-celok.jpg'), (5, 5), 0), 1)
    nm = round(float(np.percentile(Z[:, 60:], 12)), 1); print('zem', nm, [round(float(np.percentile(Z[a:a + 100], 8)), 1) for a in range(0, 500, 100)]); H = Z - nm
    if sys.argv[1:2] == ['zmeraj']:
        for n, q in {'komín S': VYREZY[0], 'komín J': VYREZY[1], 'silo S': VYREZY[2], 'silo J': VYREZY[3], 'zásobník': [-66, -46, 76, 158], 'nízka hala pri koľaji': [-56, -44, 158, 242], 'most uhlia': [30, 46, 90, 270], 'priečny most': [-40, 70, 70, 82], 'most ku kotolni': [62, 72, 34, 74], 'potrubie': [-90, -72, 0, 300]}.items():
            h = H[q[2] - V0:q[3] - V0, q[0] - U0:q[1] - U0]; m = h > max(3, .55 * np.percentile(h, 98)); y, x = np.nonzero(m); print(n, 'výška p50/p95/max', *(round(float(np.percentile(h[m], p)), 1) for p in (50, 95, 100)), 'stred', round(x.mean() + q[0] + .5, 1), round(y.mean() + q[2] + .5, 1), 'rozsah', x.min() + q[0], x.max() + q[0] + 1, y.min() + q[2], y.max() + q[2] + 1, 'plocha', int(m.sum()))
        for v in range(80, 272, 24): h = H[v - V0:v - V0 + 6, 28 - U0:46 - U0]; m = h.max(0) > 4; print('most v', v, round(float(np.median(h.max(1))), 1), np.nonzero(m)[0][[0, -1]] + 28 if m.any() else '')
        return
    zelen = (J[..., 1].astype(int) - J[..., 2] > 6) & (J[..., 1].astype(int) - J[..., 0] > 6); zelen = cv2.morphologyEx(zelen.astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3))) > 0; G = np.where(zelen & (H < 14), 0, H)
    for a, b, c, d in VYREZY: G[c - V0:d - V0, a - U0:b - U0] = 0
    farba = lambda a, b, c, d: '%02x%02x%02x' % tuple(int(min(235, max(40, q * 1.08))) for q in np.median(J[c - V0:d - V0, a - U0:b - U0].reshape(-1, 3), 0)[::-1])
    BU = budovy(); von = []; m3 = np.zeros_like(H); zakr = np.zeros(H.shape, np.uint8)
    for a, c in PAS:
        k = [[*q[:4], q[4], farba(*q[:4])] for q in kvadre(G[a - V0:c - V0].copy(), U0, a, 36, 2, 1.4) if min(q[1] - q[0], q[3] - q[2]) >= 4]; von.append({'v': [a, c], 'k': k, 's': []})
        for q in k: m3[q[2] - V0:q[3] - V0, q[0] - U0:q[1] - U0] = q[4] / 10; zakr[q[2] - V0:q[3] - V0, q[0] - U0:q[1] - U0] = 1
    for a, b, c, d in VYREZY[:4] + [VYREZY[7]] + [VYREZY[4]]: zakr[c - V0:d - V0, a - U0:b - U0] = 1
    ost = 0
    for P in BU:
        Q = (np.array(P) - (U0, V0)).round().astype(np.int32)
        if Q[:, 0].max() < 0 or Q[:, 1].max() < 0 or Q[:, 0].min() > U1 - U0 or Q[:, 1].min() > V1 - V0: continue
        m = np.zeros(H.shape, np.uint8); cv2.fillPoly(m, [Q], 1); A = abs(cv2.contourArea(Q))
        if m.sum() < .6 * A or (m & zakr).sum() < .3 * m.sum(): ost += 1; continue
        y, x = np.unravel_index(cv2.distanceTransform(m, cv2.DIST_L2, 3).argmax(), m.shape); x, y = int(x + U0), int(y + V0); next(o for o in von if o['v'][0] <= y < o['v'][1])['s'].append([x, y])
    a, b, c, d, k = HALDA; h = np.where(zelen, 0, H)[c - V0:min(d, V1) - V0, a - U0:b - U0]; h = np.pad(h, ((0, d - min(d, V1)), (0, 0))); h[:, 74:] = np.minimum(h[:, 74:], 2); h[245 - c:, :-38 - a] = 0; h[288 - c:] = 0;  # stromy a piesok na kraji nie sú uhlie
    h = cv2.GaussianBlur(np.clip(h, 0, 12), (5, 5), 0); g = [[round(max(0, float(h[min(j, h.shape[0] - 1), min(i, h.shape[1] - 1)])) * 10) for i in range(0, b - a + 1, k)] for j in range(0, d - c + 1, k)]
    print('kvádrov', [len(o['k']) for o in von], 'skrytých domov', [len(o['s']) for o in von], 'ostáva z mapy', ost, 'halda najviac', max(map(max, g)) / 10)
    if sys.argv[1:2] == ['nahlad']:
        f = lambda X: cv2.applyColorMap((np.clip(X / 55, 0, 1) * 255).astype(np.uint8), cv2.COLORMAP_TURBO); I = [f(H), f(m3)]
        for o in von:
            for q in o['k']: cv2.rectangle(I[1], (q[0] - U0, q[2] - V0), (q[1] - U0, q[3] - V0), (255, 255, 255), 1)
        cv2.imwrite(sys.argv[2], cv2.resize(np.hstack(I), None, fx=2, fy=2, interpolation=0)); return
    F = TU + '/../src/modely/stavby/udaje-teplaren-kosice.js'; j = lambda x: json.dumps(x, separators=(',', ':'))
    open(F, 'w').write('// Vytvára tools/teplaren-kosice.py: kvádre [u0, u1, v0, v1, strecha v dm nad nm, farba strechy] z laserového merania (© ÚGKK SR, CC BY 4.0) a leteckej snímky (© GKÚ Bratislava, NLC, CC BY 4.0), s = domy z mapy, ktoré model nahrádza (© prispievatelia OpenStreetMap, ODbL). HALDA = uhlie, výšky v dm po kroku k. Neupravovať ručne.\nexport const NM = %s, O = %s;\nexport const HALDA = %s;\n' % (nm, j(von), j({'u': a, 'v': c, 'k': k, 'h': g}))); print(os.path.getsize(F), 'B')


if __name__ == '__main__': snimka() if sys.argv[1:2] == ['snimka'] else main()
