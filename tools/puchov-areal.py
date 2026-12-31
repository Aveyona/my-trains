#!/usr/bin/env python3
"""Závod na pneumatiky v Púchove: haly, miešareň, komín, potrubné mosty a sklady zo skutočných výšok, údaje pre src/modely/stavby/puchov-areal.js.

Výšky: laserové skenovanie, povrch DMP 1.0 (© ÚGKK SR, CC BY 4.0). Farby striech: Ortofotomozaika SR 2017 (© GKÚ Bratislava, NLC, CC BY 4.0). Domy a koľaje: © prispievatelia OpenStreetMap (ODbL).
Postup:
  1. python3 tools/kostoly/udaje.py rozbal; python3 tools/kostoly/index.py (stačí časť, ktorá zapíše /tmp/orto/li/DMP1.npz a li.py)
  2. python3 tools/kostoly/okno.py puchov 49.1025 18.3165 1000 1000  výšky po 1 m do /tmp/kostoly/puchov.npy (asi minúta)
  3. python3 tools/puchov-areal.py snimka                            letecká snímka do /tmp/kostoly/puchov-celok.jpg (asi 4 minúty)
  4. python3 tools/puchov-areal.py                                   zapíše src/modely/stavby/udaje-puchov-areal.js
     python3 tools/puchov-areal.py nahlad /tmp/obr                   obrázok: namerané výšky a kvádre
Osi: stred 49.1025, 18.3165, otočenie -9°, u na východ, v na juh. Výpočet je z tools/mondi-areal.py, tu sú len miesta v Púchove. Šikmé haly sú mnohouholníky (MNOHO)."""
import importlib.util, json, math, os, sys
import numpy as np, cv2
from concurrent.futures import ProcessPoolExecutor
TU = os.path.dirname(os.path.abspath(__file__)); _s = importlib.util.spec_from_file_location('mondi', TU + '/mondi-areal.py'); M = importlib.util.module_from_spec(_s); _s.loader.exec_module(M); S = M.S; W = M.W
M.LA0, M.LO0, M.RX, M.RY = 49.1025, 18.3165, 1000, 1000; M.CX, M.CY = map(int, S.T.transform(M.LO0, M.LA0)); S.LA0, S.LO0 = M.LA0, M.LO0
M.UH = {'V': -9.0}; M.ROZ = {'V': (-290, 480, -500, 525)}; OB = [-290, -148, 0, 134, 262, 480]; M.OBLASTI = {'V': OB}
M.maska_z = lambda o: np.zeros((M.ROZ[o][3] - M.ROZ[o][2], M.ROZ[o][1] - M.ROZ[o][0]), bool)
# mimo závodu alebo tam, kde stačia domy z mapy: [u0, u1, v0, v1]
M.MIMO = {'V': [(165, 480, -500, -362), (330, 480, -362, -297), (425, 480, -297, -150), (408, 480, -150, 525), (380, 480, 20, 525), (282, 480, 165, 525), (-290, -90, 275, 525), (-290, -262, -500, -80), (-290, 0, 385, 525), (175, 480, 420, 525), (228, 480, 290, 525), (-290, -255, 195, 275), (-290, -165, -500, -440)]}
M.VYREZY = {'V': [(-36, -6, -74, -48)]}  # komín a jeho oceľová podpera, kreslí ich model
M.VALCE = {'V': [(100, -47, 7, 'z')]}; M.VENT = [(45, 58, -60, -24, 3, 'v')]
M.NOVE = {'V': [(190, 242, 20, 95, '8a9091')]}; M.DOPLN = []; M.SKLADY = {'V': []}; M.KOPY = {}; M.DOPRAV = {'V': []}
M.POTRUBIE = {'V': [[(-97, -298), (-97, -70), (-97, -1)], [(-97, -1), (112, -1)], [(-110, -299), (-110, -345), (-94, -364), (-45, -364), (-33, -326), (-12, -318), (45, -318), (45, -299)], [(-88, 0), (-88, 48)], [(31, 0), (31, 46)], [(40, -62), (40, -2)], [(132, -285), (132, -78)], [(345, -159), (408, -159), (410, -148)], [(345, -86), (412, -86)]]}
# spodok miešarne, medzi jej strojovňami a potrubím laser nedáva súvislú strechu: u0, u1, v0, v1, výška nad zemou
VYPLN = [(151, 262, -67, -6, 26), (262, 343, -67, -4, 25), (140, 231, 24, 92, 27)]
BIELA = (1.0, .94, 1.07); ZEM = 260.3  # snímka z roku 2017 je dozelena; závod stojí na rovine
# šikmé haly: body, výška sa odmeria
MNOHO = [[(-87, 277), (97, 277), (97, 284), (136, 284), (136, 133.5), (278, 133.5), (278, 218.5), (264, 218.5), (176.5, 417.5), (184, 420), (136, 505), (6, 505), (-20, 450), (-49, 401), (-87, 350)],
         [(264, 218.5), (275, 219), (253, 266), (186, 420), (176.5, 417.5)], [(164, 456), (170, 446), (174, 447), (142, 516), (136, 505)],
         [(-265, 140), (-228, 140), (-228, 180), (-252, 180), (-265, 153)], [(-252, 180), (-151, 180), (-151, 230), (-212, 230), (-222, 220), (-247, 190)], [(-212, 230), (-152, 230), (-152, 272), (-170, 272)],
         [(-237, -248), (-146, -248), (-146, -160), (-250, -160), (-250, -200)], [(347.5, 129), (372, 142), (422, 34), (446, -14), (438, -20), (412, 3), (401, 22)]]


def kvadre(q): return S.kvadre(q)


def domy():
    import gzip, urllib.request, mapbox_vector_tile as mvt
    N = 2 ** 14; g = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'mapa/1'}), timeout=60).read(); U = json.loads(g('https://tiles.openfreemap.org/planet'))['tiles'][0]; O = []
    X = lambda lo: int((lo + 180) / 360 * N); Y = lambda la: int((1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2 * N)
    for x in range(X(18.310), X(18.3245) + 1):
        for y in range(Y(49.1085), Y(49.096) + 1):
            d = g(U.replace('{z}', '14').replace('{x}', str(x)).replace('{y}', str(y))); d = mvt.decode(gzip.decompress(d) if d[:2] == b'\x1f\x8b' else d).get('building')
            for f in d['features'] if d else []:
                Q = f['geometry']['coordinates']; Q = [Q] if f['geometry']['type'] == 'Polygon' else Q; e = d['extent']
                for P in Q: O.append([((x + p[0] / e) / N * 360 - 180, math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (y + 1 - p[1] / e) / N))))) for p in P[0]])
    return O


def main():
    for a, b in (('mondi.npy', 'puchov.npy'), ('mondi-celok.jpg', 'puchov-celok.jpg')):
        if not os.path.exists(W + b): sys.exit('chýba ' + W + b)
    np_load, imread = np.load, cv2.imread; np.load = lambda p, *a, **k: np_load(p.replace('mondi.npy', 'puchov.npy'), *a, **k); cv2.imread = lambda p, *a: np.clip(imread(p.replace('mondi-celok', 'puchov-celok'), *a) * BIELA, 0, 255).astype(np.uint8)
    morf = cv2.morphologyEx; cv2.morphologyEx = lambda x, o, k: np.minimum(morf(x, o, k), ZEM) if len(k) == 61 else morf(x, o, k)  # pod najväčšími halami niet v okolí zeme
    BU, KO = domy(), M.kolaje(); print('domov z mapy', len(BU), 'koľají', len(KO)); R = M.oblast('V', BU, KO); np.load, cv2.imread, cv2.morphologyEx = np_load, imread, morf
    U0, U1, V0, V1 = M.ROZ['V']; posun = lambda P: ((np.array(P) - (U0, V0))).round().astype(np.int32); hex_ = M.hex_
    def farba(R, a, b, c, d):
        for q in M.NOVE['V']:
            if q[0] < (a + b) / 2 < q[1] and q[2] < (c + d) / 2 < q[3]: return q[4]
        P = R['J'][int(c - V0):int(d - V0), int(a - U0):int(b - U0)].reshape(-1, 3); return hex_(np.median(P, 0)[::-1]) if len(P) else '9ba1a0'
    M.farba = farba; mn = []; maska = np.zeros(R['Z'].shape, np.uint8)
    for P in MNOHO: m = np.zeros_like(maska); cv2.fillPoly(m, [posun(P)], 1); maska |= m; m = m > 0; mn.append((P, float(np.median(R['Z'][m])), float(np.median(R['zem'][m])), hex_(np.median(R['J'][m], 0)[::-1])))
    R['vol'] &= maska == 0
    with ProcessPoolExecutor() as p: K = list(p.map(kvadre, [(i, R['HL'][:, a - U0:b - U0], R['vol'][:, a - U0:b - U0], a, 45, 1.2) for i, (a, b) in enumerate(zip(OB, OB[1:]))]))
    V = M.vysledok(R, K); us = [(p, q) for P in R['ko'] for p, q in zip(P, P[1:]) if U0 - 60 < p[0] < U1 + 60 and V0 - 60 < p[1] < V1 + 60]; KA, DK = np.array([a for a, _ in us]), np.array([(b[0] - a[0], b[1] - a[1]) for a, b in us]); LK = np.maximum((DK ** 2).sum(1), 1e-9)
    def odk(u, v): p = np.array((u, v)); t = np.clip(((p - KA) * DK).sum(1) / LK, 0, 1); return float(np.hypot(*(KA + DK * t[:, None] - p).T).min())
    for q in V:
        q['m'] = []; q['b'] = []
        for r in q['k']:
            a, b, c, d = r[:4]; w, l = sorted((b - a, d - c)); h = (r[4] - r[5]) / 10; kol = r[7] or any(odk(a + (b - a) * i / 8, c + (d - c) * j / 4) < 2 for i in range(1, 8) for j in range(1, 4)); vm = R['M'][int(c - V0):int(d - V0), int(a - U0):int(b - U0)].mean()
            r[7] = 0
            if kol and w * l < 1500: r[7] = 1 if h < 9 else 2
            elif kol: print('koľaj v hale', r[:4], h)
            elif w < 9 and l > 2.5 * w and h > 7.5 and vm < .4: r[7] = 2
    for a, b, c, d, h in VYPLN: q = next(q for q in V if q['u'][0] <= (a + b) / 2 < q['u'][1]); g = float(R['zem'][int((c + d) / 2 - V0), int((a + b) / 2 - U0)]); q['k'].append([a, b, c, d, round((g + h - q['nm']) * 10), round((g - q['nm']) * 10), farba(R, a, b, c, d), 0])
    for P, h, g, f in mn:
        u = sum(p[0] for p in P) / len(P); q = next(q for q in V if q['u'][0] <= u < q['u'][1]); q['m'].append([round((h - q['nm']) * 10), round((g - q['nm']) * 10), f, P]); print('mnohouholník', P[0], 'výška', round(h - g, 1), 'ku koľaji', round(min(odk(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t) for a, b in zip(P, P[1:] + P[:1]) for t in (0, .25, .5, .75)), 1))
        poly = np.array(P, np.float32)  # domy z mapy pod mnohouholníkom sa skryjú
        for B in R['bu']:
            m = np.zeros_like(maska); cv2.fillPoly(m, [posun(B)], 1); A = int(m.sum())
            if A < 6 or (m & maska).sum() < .35 * A: continue
            d = cv2.distanceTransform(m, cv2.DIST_L2, 3); y, x = np.unravel_index(d.argmax(), d.shape); x, y = int(x + U0), int(y + V0); z = next((o for o in V if o['u'][0] <= x < o['u'][1]), V[0]); [x, y] in z['s'] or z['s'].append([x, y])
    z = R['Z'][int(-74 - V0):int(-48 - V0), int(-36 - U0):int(-6 - U0)]; y, x = np.unravel_index(z.argmax(), z.shape); print('komín', x - 36, y - 74, 'vrchol', z.max(), 'zem', R['zem'][int(-61 - V0), int(-21 - U0)])
    print('kvádrov', [len(q['k']) for q in V], 'nadstavieb', [len(q['n']) for q in V], 'skrytých', [len(q['s']) for q in V], 'nm', [q['nm'] for q in V], 'nad koľajou', [r[:4] + [(r[4] - r[5]) / 10, r[7]] for q in V for r in q['k'] if r[7]])
    if sys.argv[1:2] == ['nahlad']:
        f = lambda h: tuple(int(x) for x in cv2.applyColorMap(np.array([[min(255, max(0, h / 45 * 255))]], np.uint8), cv2.COLORMAP_TURBO)[0, 0]); I = cv2.applyColorMap((np.clip(R['H'] / 45, 0, 1) * 255).astype(np.uint8), cv2.COLORMAP_TURBO); B = np.zeros_like(I); os.makedirs(sys.argv[2], exist_ok=True)
        for q in V:
            for m in q['m']: cv2.fillPoly(B, [posun(m[3])], f((m[0] - m[1]) / 10))
            for k_ in q['k']: A, C = (int(k_[0] - U0), int(k_[2] - V0)), (int(k_[1] - U0) - 1, int(k_[3] - V0) - 1); cv2.rectangle(B, A, C, f((k_[4] - k_[5]) / 10), -1); cv2.rectangle(B, A, C, [(255, 255, 255), (0, 255, 255), (255, 0, 255)][k_[7]], 1)
            for k_ in q['n']: cv2.rectangle(B, (int(k_[0] - U0), int(k_[2] - V0)), (int(k_[1] - U0) - 1, int(k_[3] - V0) - 1), (90, 90, 90), 1)
            for p in q['p']: cv2.line(B, (int(p[0] - U0), int(p[1] - V0)), (int(p[2] - U0), int(p[3] - V0)), (255, 0, 255), 2)
        for P in R['ko']: cv2.polylines(B, [posun(P)], False, (0, 0, 255), 1)
        cv2.imwrite(sys.argv[2] + '/puchov.png', np.hstack([I, B]))
        return
    F = TU + '/../src/modely/stavby/udaje-puchov-areal.js'
    open(F, 'w').write('// Vytvára tools/puchov-areal.py z laserového merania (© ÚGKK SR, CC BY 4.0), leteckej snímky (© GKÚ Bratislava, NLC, CC BY 4.0) a z © prispievatelia OpenStreetMap (ODbL). Neupravovať ručne. Výšky sú v dm nad nm.\n// k = kvádre [u0, u1, v0, v1, strecha, zem, farba, 1 = strecha nad koľajou, 2 = most nad cestou alebo koľajou, [polia strechy]], m = šikmé haly [strecha, zem, farba, body], n = nadstavby, c = nádrže, p = potrubné mosty, f = chladiace veže, s = domy na skrytie\nexport const O = ' + json.dumps([{x: y for x, y in q.items() if x in 'u nm k m n c p f s'.split()} for q in V], separators=(',', ':'), default=float) + ';\n'); print(os.path.getsize(F), 'B')


def snimka(): M.nastav('V'); S.snimka(); os.replace(W + 'svit-celok.jpg', W + 'puchov-celok.jpg')


if __name__ == '__main__': snimka() if sys.argv[1:2] == ['snimka'] else main()
