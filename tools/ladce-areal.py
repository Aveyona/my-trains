#!/usr/bin/env python3
"""Cementáreň pri stanici Ladce: haly, silá, výmenníková veža, pásové mosty a komíny zo skutočných výšok, údaje pre src/modely/stavby/ladce-areal.js.

Výšky: laserové skenovanie, povrch DMP 1.0 (© ÚGKK SR, CC BY 4.0). Farby striech: Ortofotomozaika SR (© GKÚ Bratislava, NLC, CC BY 4.0). Domy a koľaje: © prispievatelia OpenStreetMap (ODbL).
Postup (výpočty sú spoločné s tools/mondi-areal.py):
  1. python3 tools/kostoly/udaje.py rozbal; python3 tools/kostoly/index.py (stačí časť, ktorá zapíše /tmp/orto/li/DMP1.npz a li.py)
  2. python3 tools/kostoly/okno.py ladce 49.0322 18.2925 900 800     výšky po 1 m do /tmp/kostoly/ladce.npy
  3. python3 tools/ladce-areal.py snimka                             letecká snímka do /tmp/kostoly/ladce-celok.jpg
  4. python3 tools/ladce-areal.py                                    zapíše src/modely/stavby/udaje-ladce-areal.js
     python3 tools/ladce-areal.py mriezka /tmp/obr                   snímka a výšky v osiach areálu s mriežkou po 50 m
     python3 tools/ladce-areal.py nahlad /tmp/obr                    namerané výšky a kvádre
Osi: stred 49.0322, 18.2925, u = pozdĺž slinkovej haly na severovýchod, v = na juhovýchod (od stanice), natočenie -47,4°."""
import importlib.util, json, math, os, sys
import numpy as np, cv2
TU = os.path.dirname(os.path.abspath(__file__)); _s = importlib.util.spec_from_file_location('mondi', TU + '/mondi-areal.py'); M = importlib.util.module_from_spec(_s); _s.loader.exec_module(M)
S, W = M.S, M.W; LA, LO, UHOL = 49.0322, 18.2925, -47.4
M.LA0, M.LO0, M.RX, M.RY = LA, LO, 900, 800; M.CX, M.CY = map(int, M.T.transform(LO, LA)); M.UH = {'Z': UHOL, 'V': UHOL}; M.ROZ = {'Z': (-420, 420, -320, 220)}; M.HRANICA = [(9999, -999), (9999, 999)]

M.OBLASTI = {'Z': [-420, -230, -65, 12, 216, 350]}
# mimo závodu (kreslí ich mapa): stanica, domy na severe, polia
M.MIMO = {'Z': [(-420, 420, -320, -247), (230, 420, -247, -75), (350, 420, -75, 220), (-420, 420, 106, 220), (110, 230, -247, -168)]}
# kreslí ručne ladce-areal.js: guľatý sklad, slinkové silo a jeho most, výmenníková veža, komíny, silo suroviny, vodojem, oblúkové potrubie
M.VYREZY = {'Z': [(-160, -94, -150, -84), (-60, -13, -4, 52), (-23, -7, -24, -6), (126, 152, -110, -74), (216, 233, -121, -104), (110, 132, -8, 10), (100, 128, -132, -109), (154, 168, -172, -157), (32, 49, -126, -94), (12, 25, -246, -231), (90, 104, -260, -237)]}
M.VALCE = {'Z': [(-32, -217.5, 6.4, 'z'), (-19, -219.7, 6.4, 'z'), (-6, -222, 6.4, 'z'), (7, -224.3, 6.4, 'z'), (97, -229.5, 6.8, 'z'), (101, -215, 6.6, 'z'), (103.5, -201, 6.6, 'z'), (219.5, -5, 6.6, 'z'), (220, 8.5, 6.6, 'z'), (220, 21.5, 6.6, 'z'), (-17, -97.5, 9.7, 'z'), (4.5, -97.5, 9.7, 'z'), (25, -105, 4.3, 'z'), (13, 19, 4, 'z')]}
M.VENT = []; M.DOPLN = []; M.NOVE = {'Z': []}
M.POTRUBIE = {'Z': [[(21, 2), (21, 74), (-18, 75)], [(86, 42), (66, 61), (66, 84)], [(108, 38), (108, 59)], [(157, 32), (157, 57)], [(86, 53), (157, 52)]]}
M.DOPRAV = {'Z': [(31, -207, 31, -58, 4.2, 'b9b6aa'), (36, -186, 94, -196, 3.2, 'b9b6aa'), (-84, -121.5, 69, -124, 3.4, 'b9b6aa'), (-100, -134, -87, -143, 4, 'b9b6aa'), (-87, -143, -86, -104, 3.8, 'b9b6aa'), (98.5, -120, 98.5, -92, 2.6, 'b9b6aa'), (72, -90, 128, -93, 3.4, 'b9b6aa'), (90, -87, 90, -58, 4.6, 'b9b6aa'), (153, -87, 153, -58, 4.6, 'b9b6aa'),
                    (216, -102, 219, -10, 4.4, 'c4c1b5'), (3, -52, -16, -14, 4.2, 'c4c8c9'), (-16, -14, -36, 29, 4.2, 'c4c8c9'), (-45, 5, -38, 24, 3.4, 'c4c8c9'), (187, -4, 199, 97, 3.6, 'c9ccca')]}
M.SKLADY = {'Z': [(-399, -384, -56, 78, 0), (-376, -366, -30, 30, 0), (-342, -329, -30, 12, 0), (-318, -300, -20, -4, 0), (-233, -224, 24, 50, 0)]}
M.KOPY = {'Z': [(-138, -90, -20, 22)]}


def domy():
    """obrysy domov z OpenFreeMap okolo závodu"""
    import gzip, urllib.request, mapbox_vector_tile as mvt
    N = 2 ** 14; g = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'mapa/1'}), timeout=60).read(); U = json.loads(g('https://tiles.openfreemap.org/planet'))['tiles'][0]; O = []
    X = lambda lo: int((lo + 180) / 360 * N); Y = lambda la: int((1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2 * N)
    for x in range(X(LO - .008), X(LO + .008) + 1):
        for y in range(Y(LA + .006), Y(LA - .006) + 1):
            d = g(U.replace('{z}', '14').replace('{x}', str(x)).replace('{y}', str(y))); d = mvt.decode(gzip.decompress(d) if d[:2] == b'\x1f\x8b' else d).get('building')
            for f in d['features'] if d else []:
                Q = f['geometry']['coordinates']; Q = [Q] if f['geometry']['type'] == 'Polygon' else Q; e = d['extent']
                for P in Q: O.append([((x + p[0] / e) / N * 360 - 180, math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (y + 1 - p[1] / e) / N))))) for p in P[0]])
    return O


def alveg(n=30):
    """pásový most z lomu Butkov po kus svahu, ktorý je na laserovom meraní: [u, v, strecha, zem] v osiach areálu, metre n. m."""
    A = np.nan_to_num(np.load(W + 'ladce.npy').astype(np.float32), nan=248); inv = M.S.letecke.tr(); O = []
    B = [(1168.5, 782.8), (1404, 982.5), (1460, 1026), (1527, 1083), (1705, 1213)]  # body na výškovom obrázku 1800 × 1600 m
    L = [math.dist(a, b) for a, b in zip(B, B[1:])]; D = sum(L)
    for i in range(n + 1):
        d = D * i / n; k = 0
        while k < len(L) - 1 and d > L[k]: d -= L[k]; k += 1
        t = d / L[k]; x, y = (B[k][j] + (B[k + 1][j] - B[k][j]) * t for j in (0, 1)); g = float(np.percentile(A[int(y) - 14:int(y) + 15, int(x) - 14:int(x) + 15], 8))
        O.append([x, y, g + 10.5 if k == 0 else max(g + 3.2, 262.5 + (k - 1 + t) * 11.5) if k < 3 else g + 3.2, g])
    def lonlat(x, y):  # obrátený prevod: numerická derivácia prevodu do S-JTSK
        lo, la = LO, LA; f = lambda p, q: (lambda a: (a[0] - M.CX + 900, M.CY + 800 - a[1]))(inv.transform(p, q))
        for _ in range(5):
            X, Y = f(lo, la); e = 1e-5; Xa, Ya = f(lo + e, la); Xb, Yb = f(lo, la + e); J = np.array([[(Xa - X) / e, (Xb - X) / e], [(Ya - Y) / e, (Yb - Y) / e]]); q = np.linalg.solve(J, [x - X, y - Y]); lo += q[0]; la += q[1]
        return lo, la
    return [[round(float(q), 1) for q in (*M.uv('Z', *lonlat(x, y)), h, g)] for x, y, h, g in O]


def raster(k=1): M.nastav('Z'); A = np.load(W + 'ladce.npy').astype(np.float32); return S.rez(cv2.medianBlur(np.nan_to_num(A, nan=248), 3), 1), S.rez(cv2.imread(W + 'ladce-celok.jpg'), k)


def mriezka(kam):
    Z, J = raster(4); U0, U1, V0, V1 = M.ROZ['Z']; os.makedirs(kam, exist_ok=True); H = Z - 249; C = cv2.resize(cv2.applyColorMap((np.clip(H / 70, 0, 1) * 255).astype(np.uint8), cv2.COLORMAP_TURBO), None, fx=4, fy=4, interpolation=cv2.INTER_NEAREST); k = 4
    KO = [[M.uv('Z', *p) for p in P] for P in M.kolaje()]
    for I in (J, C):
        for P in KO: cv2.polylines(I, [((np.array(P) - (U0, V0)) * k).round().astype(np.int32)], False, (255, 0, 255), 1)
        for u in range(U0 // 20 * 20, U1, 20): cv2.line(I, ((u - U0) * k, 0), ((u - U0) * k, I.shape[0]), (255, 255, 255) if u % 100 == 0 else (150, 150, 150), 1); [cv2.putText(I, str(u), ((u - U0) * k + 2, y), 0, .4, (0, 255, 255), 1) for y in range(12, I.shape[0], 320)]
        for v in range(V0 // 20 * 20, V1, 20): cv2.line(I, (0, (v - V0) * k), (I.shape[1], (v - V0) * k), (255, 255, 255) if v % 100 == 0 else (150, 150, 150), 1); [cv2.putText(I, str(v), (x, (v - V0) * k - 2), 0, .4, (0, 255, 0), 1) for x in range(2, I.shape[1], 400)]
    for v in range(V0 + 5, V1, 10):
        for u in range(U0 + 5, U1, 10): cv2.putText(C, str(int(H[v - V0 - 4:v - V0 + 5, u - U0 - 4:u - U0 + 5].max())), ((u - U0) * k - 8, (v - V0) * k + 4), 0, .36, (255, 255, 255), 1)
    cv2.imwrite(kam + '/snimka.jpg', J); cv2.imwrite(kam + '/vysky.png', C)


def snimka():
    M.nastav('Z'); S.snimka(); os.replace(W + 'svit-celok.jpg', W + 'ladce-celok.jpg')


def main():
    nac, cit = np.load, cv2.imread; M.np.load = lambda f, *a, **k: nac(str(f).replace('mondi', 'ladce'), *a, **k); M.cv2.imread = lambda f, *a: cit(f.replace('mondi', 'ladce'), *a)
    BU, KO = domy(), M.kolaje(); R = M.oblast('Z', BU, KO); U0, V0 = M.ROZ['Z'][0], M.ROZ['Z'][2]; OB = M.OBLASTI['Z']; M.S.V0 = V0
    V = M.vysledok(R, [M.S.kvadre((i, R['HL'][:, a - U0:b - U0], R['vol'][:, a - U0:b - U0], a, 24, .9)) for i, (a, b) in enumerate(zip(OB, OB[1:]))])
    print('kvádrov', [len(q['k']) for q in V], 'nadstavieb', [len(q['n']) for q in V], 'domov skrytých', [len(q['s']) for q in V], 'nm', [q['nm'] for q in V]); print([(round(c[0], 1), round(c[1], 1), round((c[3] - c[4]) / 10, 1)) for q in V for c in q['c']])
    for q in V: print([(d[:4], round(d[4] / 10 + q['nm'] - 249), round(d[5] / 10 + q['nm'] - 249)) for d in q['d']])
    if sys.argv[1:2] == ['nahlad']:
        os.makedirs(sys.argv[2], exist_ok=True); pal = lambda h: tuple(int(x) for x in cv2.applyColorMap(np.array([[min(255, max(0, h / 45 * 255))]], np.uint8), cv2.COLORMAP_TURBO)[0, 0]); I = cv2.applyColorMap((np.clip(R['H'] / 45, 0, 1) * 255).astype(np.uint8), cv2.COLORMAP_TURBO); B = np.zeros_like(I); p = lambda u, v: (int(u - U0), int(v - V0))
        for q in V:
            for k in q['k']: cv2.rectangle(B, p(k[0], k[2]), p(k[1] - 1, k[3] - 1), pal((k[4] - k[5]) / 10), -1); cv2.rectangle(B, p(k[0], k[2]), p(k[1] - 1, k[3] - 1), (0, 255, 255) if k[7] else (255, 255, 255), 1)
            for c in q['c']: cv2.circle(B, p(c[0], c[1]), int(c[2]), pal((c[3] - c[4]) / 10), -1)
            for w in q['w']: cv2.circle(B, p(w[0], w[1]), 3, (60, 120, 180), -1)
            for d in q['p'] + q['d']: cv2.line(B, p(d[0], d[1]), p(d[2], d[3]), (255, 0, 255), 2)
        for P in R['ko']: cv2.polylines(B, [(np.array(P) - (U0, V0)).round().astype(np.int32)], False, (0, 255, 0), 1)
        cv2.imwrite(sys.argv[2] + '/ladce.png', cv2.resize(np.vstack([I, B]), None, fx=2, fy=2, interpolation=cv2.INTER_NEAREST)); return
    F = TU + '/../src/modely/stavby/udaje-ladce-areal.js'
    open(F, 'w').write('// Vytvára tools/ladce-areal.py z laserového merania (© ÚGKK SR, CC BY 4.0), leteckej snímky (© GKÚ Bratislava, NLC, CC BY 4.0) a z © prispievatelia OpenStreetMap (ODbL). Neupravovať ručne. Význam polí je rovnaký ako v udaje-mondi-areal.js, výšky sú v dm nad nm.\nexport const O = ' + json.dumps(V, separators=(',', ':'), default=float) + ';\nexport const ALVEG = ' + json.dumps(alveg(), separators=(',', ':')) + ';\n'); print(os.path.getsize(F), 'B')


if __name__ == '__main__':
    a = sys.argv[1:2]
    if a == ['mriezka']: mriezka(sys.argv[2])
    elif a == ['snimka']: snimka()
    else: main()
