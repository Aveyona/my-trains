#!/usr/bin/env python3
"""Oceliarne U. S. Steel Košice: stavby areálu ako kvádre so skutočnou výškou, údaje pre src/modely/stavby/oceliarne.js.

Výšky: laserové skenovanie, povrch DMP 1.0 (© ÚGKK SR, CC BY 4.0). Koľaje, ktoré halami prechádzajú: assets/siet (© prispievatelia OpenStreetMap, ODbL).
Postup:
  1. python3 tools/kostoly/udaje.py rozbal; python3 tools/kostoly/index.py (stačí časť, ktorá zapíše /tmp/orto/li/DMP1.npz a li.py)
  2. python3 tools/kostoly/okno.py usko 48.6155 21.193 1900 2100      výšky po 1 m do /tmp/kostoly/usko.npy (asi minúta)
  3. python3 tools/oceliarne.py                                      zapíše src/modely/stavby/udaje-oceliarne.js
     python3 tools/oceliarne.py nahlad /tmp/obr                      obrázok: namerané výšky a kvádre vedľa seba
Kváder: [u0, u1, v0, v1, výška v dm]. u a v sú metre v osiach oblasti, výška je nad zemou oblasti (nm). Potrubia a dopravníky užšie ako 5 m sa vynechávajú, dôležité sú v modeli ručne."""
import heapq, json, math, os, sys
import numpy as np, cv2
TU = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, TU); import letecke
LA0, LO0, R = 48.6155, 21.193, (1900, 2100); KX, KZ = 73594.6, 111200.0
T = letecke.tr(); CX, CY = map(int, T.transform(LO0, LA0))
# Treba numpy, opencv, pyproj, rasterio, mapbox-vector-tile.
# názov: uhol osi u od východu (kladný na juh), okno [u0, u1, v0, v1], výrezy [u0, u1, v0, v1], ktoré kreslí ručný model
OBLASTI = {
    'pece': (-38.4, [-640, -88, 66, 314], [[-604, -530, 172, 280], [-420, -326, 148, 260], [-300, -200, 165, 260], [-384, -350, 90, 126]]),
    'spekanie': (-38.4, [-470, -86, 316, 560], []),
    'teplaren': (-38.4, [-128, 262, -52, 24], []),
    'koks1': (-38.4, [-840, -560, 545, 715], [[-826, -580, 598, 640]]),
    'koks3': (-38.4, [-180, 80, 545, 700], [[-128, 70, 606, 636]]),
    'ocel1': (-5.0, None, []), 'ocel2': (-5.0, None, []),
}
VEZE = [(-1245.6, -158.6, 14), (-794.1, 95.4, 16)]  # vodojemy v osiach závodu, kreslí ich ručný model
OKNA = {'ocel1': (-1300, -1000, -300, 40), 'ocel2': (-900, -580, -230, 90)}  # v osiach závodu (-38,4°)


def bod(u, v, a): c, s = math.cos(a), math.sin(a); return u * c - v * s, u * s + v * c


def rez(A, u0, u1, v0, v1, a):
    U, V = np.meshgrid(np.arange(u0, u1) + .5, np.arange(v0, v1) + .5); x, z = bod(U, V, a); X, Y = T.transform((LO0 + x / KX).ravel(), (LA0 - z / KZ).ravel())
    return cv2.remap(A, (np.array(X).reshape(U.shape) - (CX - R[0]) - .5).astype(np.float32), ((CY + R[1]) - np.array(Y).reshape(U.shape) - .5).astype(np.float32), cv2.INTER_NEAREST, borderValue=float('nan'))


def najvacsi(M):
    """najväčší obdĺžnik zo samých jednotiek"""
    h = np.zeros(M.shape[1] + 1, int); best = (0, 0, 0, 0, 0)
    for r in range(M.shape[0]):
        h[:-1] = (h[:-1] + 1) * M[r]; st = []
        for c, k in enumerate(h.tolist()):
            s = c
            while st and st[-1][1] > k:
                s, q = st.pop(); S = q * (c - s)
                if S > best[0]: best = (S, s, c, r - q + 1, r + 1)
            if k and (not st or st[-1][1] < k): st.append((s, k))
    return best


def kvadre(Z, u0, v0, naj, K=2, tol=1.6):
    Z = cv2.medianBlur(np.nan_to_num(Z).astype(np.float32), 5); Z = cv2.morphologyEx(Z, cv2.MORPH_OPEN, np.ones((5, 5)))[::K, ::K]; vol = Z > 4; O = []
    U = np.arange(4.5, float(Z.max()) + 1, 1.0); maska = lambda L: vol & (np.abs(Z - L) < tol); H = []
    for L in U: b = najvacsi(maska(L).astype(int)); heapq.heappush(H, (-b[0], L, b))
    ver = 0; kedy = {L: 0 for L in U}
    while H:
        s, L, b = heapq.heappop(H)
        if -s * K * K < naj: break
        if kedy[L] != ver: b = najvacsi(maska(L).astype(int)); kedy[L] = ver; heapq.heappush(H, (-b[0], L, b)); continue
        _, a, c, d, e = b; h = float(np.median(Z[d:e, a:c])); O.append([u0 + a * K, u0 + c * K, v0 + d * K, v0 + e * K, round(h * 10)]); vol[d:e, a:c] = False; ver += 1; heapq.heappush(H, (s, L, b))
    return O


def kolaje():
    S = TU + '/../assets/siet/'; o = []
    for q in ('16_6', '16_7'):
        for e in json.load(open(S + q + '.json'))['e']:
            p = e['p']; x, y = p[0], p[1]; P = [(x, y)]
            for i in range(2, len(p), 2): x += p[i]; y += p[i + 1]; P.append((x, y))
            o.append([((x / 1e7 - LO0) * KX, (LA0 - y / 1e7) * KZ) for x, y in P])
    return o


def budovy():
    """obrysy domov z mapy (tiles.openfreemap.org, © prispievatelia OpenStreetMap)"""
    import gzip, urllib.request, mapbox_vector_tile as mvt
    N = 2 ** 14; g = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'mapa/1'}), timeout=60).read(); U = json.loads(g('https://tiles.openfreemap.org/planet'))['tiles'][0]; o = []
    for x in range(9155, 9158):
        for y in range(5651, 5655):
            d = g(U.replace('{z}', '14').replace('{x}', str(x)).replace('{y}', str(y))); d = mvt.decode(gzip.decompress(d) if d[:2] == b'\x1f\x8b' else d).get('building')
            for f in d['features'] if d else []:
                C = f['geometry']['coordinates']
                for r in C if f['geometry']['type'] == 'MultiPolygon' else [C]: o.append([(((x + p / d['extent']) / N * 360 - 180 - LO0) * KX, (LA0 - math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (y + 1 - q / d['extent']) / N))))) * KZ) for p, q in r[0]])
    return o


def brany(k, KO, a):
    """kde koľaj pretína steny kvádra: [stena 0..3 = u0, u1, v0, v1, poloha pozdĺž steny]"""
    u0, u1, v0, v1 = k[:4]; o = []; c, s = math.cos(-a), math.sin(-a)
    for P in KO:
        Q = [(x * c - z * s, x * s + z * c) for x, z in P]
        for (p, q), (r, t) in zip(Q, Q[1:]):
            for i, (os_, w) in enumerate(((0, u0), (0, u1), (1, v0), (1, v1))):
                A, B = ((p, q), (r, t)) if os_ == 0 else ((q, p), (t, r))
                if (A[0] - w) * (B[0] - w) < 0:
                    m = A[1] + (B[1] - A[1]) * (w - A[0]) / (B[0] - A[0]); lo, hi = (v0, v1) if os_ == 0 else (u0, u1)
                    if lo + 1 < m < hi - 1: o.append([i, round(m, 1)])
    o.sort(); return [q for i, q in enumerate(o) if not i or q[0] != o[i - 1][0] or q[1] - o[i - 1][1] > 0.8]


def main():
    A = np.load(os.environ.get('KOSTOLY', '/tmp/kostoly').rstrip('/') + '/usko.npy').astype(np.float32); KO = kolaje(); BUD = budovy(); von = {}; nahl = sys.argv[2] if sys.argv[1:2] == ['nahlad'] else None
    for n, (st, okno, vyrez) in OBLASTI.items():
        a = math.radians(st)
        if not okno:
            b = math.radians(-38.4); w = OKNA[n]; P = [bod(*bod(u, v, b), -a) for u in w[:2] for v in w[2:]]; okno = [f(p[i] for p in P) for i in (0, 1) for f in (min, max)]; okno = [int(round(q)) for q in okno]
        Z = rez(A, *okno, a); zem = float(np.nanpercentile(Z, 12)); Z -= zem
        if n in OKNA:  # len vnútro pôvodného okna
            U, V = np.meshgrid(np.arange(okno[0], okno[1]) + .5, np.arange(okno[2], okno[3]) + .5); x, z = bod(U, V, a); u, v = bod(x, z, -math.radians(-38.4)); w = OKNA[n]; Z[(u < w[0]) | (u > w[1]) | (v < w[2]) | (v > w[3])] = 0
        U, V = np.meshgrid(np.arange(okno[0], okno[1]) + .5, np.arange(okno[2], okno[3]) + .5); u, v = bod(*bod(U, V, a), math.radians(38.4))
        for x, z, r in VEZE: Z[np.hypot(u - x, v - z) < r] = 0
        for q in vyrez: Z[q[2] - okno[2]:q[3] - okno[2], q[0] - okno[0]:q[1] - okno[0]] = 0
        k = [q for q in kvadre(Z, okno[0], okno[2], 60) if min(q[1] - q[0], q[3] - q[2]) >= 6 and (q[4] >= 120 or (q[1] - q[0]) * (q[3] - q[2]) > 500 and q[4] > 80)]  # nižšie domy a potrubné mosty kreslí krajina
        c0 = [round((min(q[i] for q in k) + max(q[i + 1] for q in k)) / 2) for i in (0, 2)]; b = [q + ([g] if (g := brany(q, KO, a)) else []) for q in k]
        # domy z mapy, ktoré stoja na mieste kvádrov alebo ručných modelov, sa nekreslia
        sk = []; zak = np.zeros(Z.shape, np.uint8)
        for q in [r[:4] for r in k] + vyrez: zak[max(0, q[2] - okno[2]):max(0, q[3] - okno[2]), max(0, q[0] - okno[0]):max(0, q[1] - okno[0])] = 1
        for P in BUD:
            Q = np.array([bod(x, z, -a) for x, z in P]) - (okno[0], okno[2])
            if Q[:, 0].max() < 0 or Q[:, 1].max() < 0 or Q[:, 0].min() > Z.shape[1] or Q[:, 1].min() > Z.shape[0]: continue
            m = np.zeros(Z.shape, np.uint8); cv2.fillPoly(m, [Q.round().astype(np.int32)], 1); S = int(m.sum())
            if S < 6 or (m & zak).sum() < 0.35 * S: continue
            d = cv2.distanceTransform(m, cv2.DIST_L2, 3); y, x = np.unravel_index(d.argmax(), d.shape); sk.append([int(x + okno[0] - c0[0]), int(y + okno[2] - c0[1])])
        x, z = bod(*c0, a); von[n] = {'p': [round((LO0 + x / KX) * 1e7), round((LA0 - z / KZ) * 1e7)], 'a': st, 'nm': round(zem, 1), 'c': c0, 'k': [[q[0] - c0[0], q[1] - c0[0], q[2] - c0[1], q[3] - c0[1], q[4]] + ([[[i, round(m - c0[1 if i < 2 else 0], 1)] for i, m in q[5]]] if len(q) > 5 else []) for q in b], 's': sk}; k = b
        print(n, 'zem', round(zem, 1), 'kvádrov', len(k), 's bránou', sum(len(q) > 5 for q in k), 'najvyšší', max(q[4] for q in k) / 10)
        if nahl:
            M = np.zeros_like(Z)
            for q in k: M[q[2] - okno[2]:q[3] - okno[2], q[0] - okno[0]:q[1] - okno[0]] = q[4] / 10
            f = lambda X: cv2.applyColorMap((np.clip(np.nan_to_num(X) / 80, 0, 1) * 255).astype(np.uint8), cv2.COLORMAP_TURBO); I = [cv2.resize(f(X), None, fx=2, fy=2, interpolation=cv2.INTER_NEAREST) for X in (Z, M)]
            for q in k: cv2.rectangle(I[1], ((q[0] - okno[0]) * 2, (q[2] - okno[2]) * 2), ((q[1] - okno[0]) * 2, (q[3] - okno[2]) * 2), (255, 255, 255), 1)
            os.makedirs(nahl, exist_ok=True); cv2.imwrite(f'{nahl}/{n}.png', (np.vstack if Z.shape[1] > Z.shape[0] else np.hstack)(I))
    if not nahl:
        F = TU + '/../src/modely/stavby/udaje-oceliarne.js'; open(F, 'w').write('// Vytvára tools/oceliarne.py: kvádre [u0, u1, v0, v1, výška v dm, brány koľají [stena, poloha]] z laserového merania (© ÚGKK SR, CC BY 4.0), koľaje a domy na skrytie s © prispievatelia OpenStreetMap (ODbL). Neupravovať ručne.\nexport const O = ' + json.dumps(von, separators=(',', ':')) + ';\n'); print(os.path.getsize(F), 'B')


if __name__ == '__main__': main()
