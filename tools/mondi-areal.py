#!/usr/bin/env python3
"""Papiereň Mondi SCP v Ružomberku: haly, nádrže, varáky, potrubné mosty a sklady dreva zo skutočných výšok, údaje pre src/modely/stavby/mondi-areal.js.

Výšky: laserové skenovanie, povrch DMP 1.0 (© ÚGKK SR, CC BY 4.0). Farby striech: Ortofotomozaika SR 2018 (© GKÚ Bratislava, NLC, CC BY 4.0). Domy a koľaje: © prispievatelia OpenStreetMap (ODbL).
Postup:
  1. python3 tools/kostoly/udaje.py rozbal; python3 tools/kostoly/index.py (stačí časť, ktorá zapíše /tmp/orto/li/DMP1.npz a li.py)
  2. python3 tools/kostoly/okno.py mondi 49.0815 19.332 1500 900     výšky po 1 m do /tmp/kostoly/mondi.npy
  3. python3 tools/mondi-areal.py snimka                             letecká snímka do /tmp/kostoly/mondi-celok.jpg
  4. python3 tools/mondi-areal.py                                    zapíše src/modely/stavby/udaje-mondi-areal.js (asi minúta)
     python3 tools/mondi-areal.py nahlad /tmp/obr                    obrázky: namerané výšky a kvádre
Osi: stred 49.0808, 19.3295. Areál má dve natočenia: Z = západná (stará) časť -16,5°, V = východná časť -3,9°; u na východ, v na juh. Hranicu medzi nimi tvorí HRANICA.
Laser je z čias stavby nového papierenského stroja (2019 až 2020). Dokončená hala má podľa asb.sk 337,5 × 33 až 51 m a výšku 23,85 m, preto sa jej koniec predlžuje v DOPLN."""
import importlib.util, json, math, os, sys
import numpy as np, cv2
from concurrent.futures import ProcessPoolExecutor
TU = os.path.dirname(os.path.abspath(__file__)); _s = importlib.util.spec_from_file_location('svit', TU + '/svit-areal.py'); S = importlib.util.module_from_spec(_s); _s.loader.exec_module(S)
W = S.W; LA0, LO0 = 49.0808, 19.3295; KX, KZ = 72969.0, 111200.0; T = S.T; RX, RY = 1500, 900; CX, CY = map(int, T.transform(19.332, 49.0815))
UH = {'Z': -16.5, 'V': -3.9}; ROZ = {'Z': (-1062, 60, -214, 214), 'V': (-150, 985, -345, 226)}
OBLASTI = {'Z': [-1062, -890, -612, -356, -150, 60], 'V': [-150, 28, 268, 480, 700, 985]}
HRANICA = [(-75, -345), (-75, -262), (15, -262), (28, -80), (33, -40), (34, 45), (12, 50), (20, 120), (20, 226)]  # v osiach V: vľavo je Z
# mimo závodu: v osiach oblasti [u0, u1, v0, v1]
MIMO = {'Z': [(-960, -612, 96, 214), (-1062, -905, 2, 214), (-612, -330, 122, 214), (-330, -150, 186, 214), (-612, -100, -214, -196), (-352, -120, -214, -150)], 'V': [(-150, 985, 224, 226), (700, 985, -345, -262), (944, 985, -345, 226)]}
# kreslí iný model: haldy štiepky (piliny.js) a komín 204 m
VYREZY = {'Z': [], 'V': [(208, 222, 180, 194), (90, 130, -262, -205), (690, 985, 20, 128), (540, 985, 192, 224), (735, 800, 186, 196), (915, 945, -45, -20)]}
# nádrže, varáky a silá: u, v, polomer, druh (z zatvorená so strechou, o otvorená s vodou, h hnedá voda, m modrá, n nerezová, v varák)
VALCE = {'V': [(79.7, 80.3, 15, 'z'), (117.8, 72, 15, 'z'), (248, -161.7, 18, 'o'), (301, -161.7, 22.5, 'o'), (174, -144, 8.8, 'z'), (194, -147, 4, 'z'), (428, -176, 8, 'o'), (445, -176, 8, 'o'), (409.5, -145, 18, 'o'), (441, -153, 9, 'o'), (455, -138.6, 10.5, 'o'),
               (36, -67, 5, 'n'), (36, -56, 4.5, 'n'), (48, -38, 5.5, 'n'), (61, -38, 4.5, 'n'), (89.5, -31.7, 4, 'n'), (98, -31.7, 4, 'n'), (50, -19, 5.5, 'n'), (61.4, -19, 5.5, 'n'), (27, 89.5, 4, 'n'), (30.5, 104.5, 4, 'n'), (310, 57, 3.7, 'n'), (317.5, 57, 3.4, 'n'), (277, 57, 4, 'n'), (285, 56, 4, 'n'), (325.6, 78, 5, 'z'),
               (222, 148.6, 4, 'z'), (36, 148, 3, 'm'), (36, 208, 4.5, 'm'), (98, 215.5, 7.5, 'm'), (121.6, 219, 8.5, 'z'), (111.6, 206.6, 5.5, 'z'), (124, 203, 5, 'z'), (241, 204, 4.2, 'm'), (242, 213, 5.2, 'm'),
               (765, 181, 5.5, 'n'), (856.7, 181, 5.3, 'n'), (867, 181, 4.5, 'n'), (876, 181, 4, 'n'), (884.7, 181, 4, 'n'), (893, 181, 4, 'n'), (902.5, 181, 4.5, 'n'), (706, 138, 3, 'n'), (712.5, 138, 3, 'n'), (754, 221, 5.5, 'n'), (790, 218, 4, 'n'), (799, 218, 4, 'n'), (832, 220, 5.5, 'n'),
               (521, -171, 7, 'z'), (480.5, -172, 3.5, 'z'), (550, -81, 8, 'z'), (130.3, -269, 9, 'o'), (152, -265.7, 9, 'h'), (205, -266, 34.5, 'h'), (277, -276, 19.5, 'o')],
         'Z': [(-126.5, -41.3, 7.5, 'v'), (-126.8, -24.2, 7.5, 'v'), (-126.8, -6.8, 7.5, 'v'), (-138.4, 9, 5.5, 'v'), (-125, 9.7, 5, 'v'), (-105, 8.7, 4.5, 'v'), (-92.3, 8, 4.5, 'v'), (-78.7, 9.4, 5, 'v'), (-66, 9.4, 4.8, 'v'), (-52.6, 9.7, 4.8, 'v'), (-98.7, 18.7, 4, 'm'), (-86, 18.7, 4.5, 'm'),
               (-92.6, -55.5, 6, 'n'), (-76.5, -56, 5, 'n'), (-63, -56, 5, 'n'), (-49.7, -56.8, 6, 'n'), (-30, -57, 6, 'n'), (-7.4, -54, 5, 'n'), (8.4, -54.8, 3.7, 'n'), (-107, -62, 3.5, 'n'), (-10.3, -34.2, 4, 'n'), (-9.7, -23.5, 3.7, 'n'), (16, -7.4, 4, 'n'), (16, 4.5, 4.5, 'n'), (25.8, 3.9, 4.5, 'n'),
               (-179.4, -56, 4.7, 'n'), (-168.7, -56.8, 4.4, 'n'), (-159.4, -54.8, 3.7, 'n'), (-247.4, 3.2, 5.5, 'n'), (-248, 14.8, 4, 'n'), (-111, 72.6, 4.3, 'n'), (-72, 74.8, 6.5, 'z'), (-632, -36.4, 4.7, 'z'), (-595.5, 103, 4, 'n'), (-572.7, 103, 4, 'n'), (-564, 103, 4, 'n')]}
# ventilátorové chladiace veže: u0, u1, v0, v1, počet, 'u' alebo 'v' = os radu
VENT = [(362, 413, 102, 112.5, 6, 'u'), (241, 252, 55, 75, 2, 'v'), (227.5, 270, -325, -312.5, 4, 'u')]
POTRUBIE = {'V': [[(-37, -160), (142, -215), (302, -212), (374, -212), (374, -186), (690, -186), (744, -171)], [(-35, -159), (-13.3, -69.7), (6, 13.6), (27, 127.5)], [(141, -212), (141, -95)], [(66, -92), (178, -92)], [(322, -212), (322, -320), (374, -318)], [(687, -186), (687, -93), (669, -93), (669, 141)], [(380, 224), (380, 141), (600, 141)], [(74, 107), (242, 107)], [(27, 128), (84, 128)], [(269, 7), (269, 52)], [(33, -185), (142, -240)]],
            'Z': [[(-624, -194), (-622, -82), (-611, -74), (-611, 120)], [(-611, -74), (-252, -73), (-246, -75.5), (0, -72)], [(-141, -74), (-141, -3)], [(-253, -73), (-253, -27)], [(-888, -90), (-888, -24), (-612, -22)], [(-930, -130), (-905, -92), (-888, -90)], [(-1060, -40), (-888, -37)], [(-26, 80), (-26, 205)], [(-310, 60), (-310, 115)]]}
# dopravníky a spalinovody: u, v, u, v, šírka, farba; výšku koncov dá laser
DOPRAV = {'V': [(4, -172, 26, -60, 3, '4f7fae'), (26, -60, 57, 104, 3, '4f7fae'), (57, 104, 131, 168, 3, '6d8ea6'), (-62, -185, -31, -52, 3.4, 'c9b98a'), (-54, -224, -21, -197, 2.6, '8fa39a'), (-60, -180, 14, -207, 2.6, '8fa39a'), (0, -176, 19, -217, 2.6, '8fa39a'), (160, 186, 206, 187, 5, 'b9bfc1'), (222, 181, 276, 151, 4, 'b9bfc1'), (276, 151, 308, 150, 4, 'b9bfc1'), (608, 91, 608, 142, 11, 'b9bfc0'), (193, 84, 207, 97, 3, '8fa39a'), (207, 97, 207, 122, 3, '8fa39a'), (-78, -219, -146, -197, 4, '8fa39a')],
          'Z': [(-415, -150, -415, -103, 3.4, '8fa39a'), (-415, -103, -411, -76, 3, '8fa39a')]}
# sklady dreva: u0, u1, v0, v1, natočenie radov v osiach oblasti
SKLADY = {'Z': [(-886, -775, -193, -133, 0), (-780, -626, -193, -131, 0), (-895, -770, -128, -101, 0), (-758, -628, -128, -101, 0), (-885, -765, -91, -71, 0), (-756, -640, -91, -70, 0), (-609, -520, -193, -131, 0), (-515, -448, -193, -160, 0), (-515, -448, -146, -109, 0), (-370, -55, -148, -110, 0)],
          'V': [(-150, -78, -165, -124, -12), (50, 128, -182, -144, 8), (574, 656, -91, -71, 0), (672, 742, -96, -72, 3), (735, 802, -78, -40, 29), (678, 730, -70, -56, 0), (676, 825, -52, -12, 7), (668, 905, -24, 14, 3), (838, 958, -43, 5, 20), (768, 945, -252, -168, 17), (955, 984, -118, 0, 84)]}
KOPY = {'V': [(-70, 72, -272, -208)]}
# nové stavby po leteckej snímke: farba strechy zo snímky neplatí
NOVE = {'V': [(555, 985, 30, 226, 'c3c7c7'), (740, 842, -168, -118, '8b9792'), (15, 72, -150, -130, '9aa3a1'), (340, 480, -190, -118, 'b4b7b2'), (478, 520, -180, -140, 'a9b0af'), (222, 275, -330, -290, '9aa3a1')], 'Z': []}
# dokončené časti, ktoré laser zachytil rozostavané: u0, u1, v0, v1, výška nad zemou, farba, 1 = strecha nad koľajou
DOPLN = [(917, 936.5, 139, 176, 23.85, 'c3c7c7', 0), (561.5, 660, 34, 50.5, 9.5, 'aab0b0', 1), (561.5, 660, 92, 114, 9.5, 'aab0b0', 0)]


def kvadre(q): return S.kvadre(q)


def nastav(o):
    S.CX, S.CY, S.RX, S.RY, S.LA0, S.LO0 = CX, CY, RX, RY, LA0, LO0; u = math.radians(UH[o]); S.C, S.S = math.cos(u), math.sin(u); S.U0, S.U1, S.V0, S.V1 = ROZ[o]


def uv(o, lo, la): u = math.radians(UH[o]); x, z = (lo - LO0) * KX, (LA0 - la) * KZ; return x * math.cos(u) + z * math.sin(u), -x * math.sin(u) + z * math.cos(u)


def domy():
    import gzip, urllib.request, mapbox_vector_tile as mvt
    N = 2 ** 14; g = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'mapa/1'}), timeout=60).read(); U = json.loads(g('https://tiles.openfreemap.org/planet'))['tiles'][0]; O = []
    X = lambda lo: int((lo + 180) / 360 * N); Y = lambda la: int((1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2 * N)
    for x in range(X(19.313), X(19.345) + 1):
        for y in range(Y(49.0855), Y(49.076) + 1):
            d = g(U.replace('{z}', '14').replace('{x}', str(x)).replace('{y}', str(y))); d = mvt.decode(gzip.decompress(d) if d[:2] == b'\x1f\x8b' else d).get('building')
            for f in d['features'] if d else []:
                Q = f['geometry']['coordinates']; Q = [Q] if f['geometry']['type'] == 'Polygon' else Q; e = d['extent']
                for P in Q: O.append([((x + p[0] / e) / N * 360 - 180, math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (y + 1 - p[1] / e) / N))))) for p in P[0]])
    return O


def kolaje():
    import glob; O = []
    for F in glob.glob(TU + '/../assets/siet/*.json'):
        if 'index' in F: continue
        for e in json.load(open(F)).get('e', []):
            p = e['p']; x, y = p[0], p[1]
            if abs(x / 1e7 - LO0) > .04 or abs(y / 1e7 - LA0) > .02: continue
            P = [(x / 1e7, y / 1e7)]
            for i in range(2, len(p), 2): x += p[i]; y += p[i + 1]; P.append((x / 1e7, y / 1e7))
            O.append(P)
    return O


def maska_z(o):
    """patrí bod do starej časti Z?"""
    U0, U1, V0, V1 = ROZ[o]; u, v = np.meshgrid(np.arange(U0, U1) + .5, np.arange(V0, V1) + .5)
    if o == 'Z': a = math.radians(UH['Z'] - UH['V']); u, v = u * math.cos(a) - v * math.sin(a), u * math.sin(a) + v * math.cos(a)
    H = np.array(HRANICA, float); return u < np.interp(v, H[:, 1], H[:, 0])


def oblast(o, BU, KO):
    nastav(o); U0, U1, V0, V1 = ROZ[o]; A = np.load(W + 'mondi.npy').astype(np.float32); Z = S.rez(cv2.medianBlur(np.nan_to_num(A, nan=480), 3), 1); J = S.rez(cv2.imread(W + 'mondi-celok.jpg'), 1); N, M_ = Z.shape
    posun = lambda P: (np.array(P) - (U0, V0)).round().astype(np.int32); moja = maska_z(o) if o == 'Z' else ~maska_z(o); M = np.zeros(Z.shape, np.uint8); bu = [[uv(o, *p) for p in P] for P in BU]; ko = [[uv(o, *p) for p in P] for P in KO]
    for P in bu: cv2.fillPoly(M, [posun(P)], 1)
    # zem: najnižšie okolie, vyhladené; pod halami sa doplní z okrajov
    e = cv2.erode(Z, np.ones((7, 7))); hrube = cv2.morphologyEx(cv2.GaussianBlur(e, (0, 0), 2), cv2.MORPH_OPEN, np.ones((61, 61))); ok = ((e - hrube < 1.6) & (cv2.dilate(M, np.ones((9, 9))) == 0)).astype(np.float32); zem = None
    for s in (8, 20, 60): q = cv2.GaussianBlur(e * ok, (0, 0), s); w = cv2.GaussianBlur(ok, (0, 0), s); zem = np.where(w > .08, q / np.maximum(w, 1e-6), 0) if zem is None else np.where(zem == 0, np.where(w > .02, q / np.maximum(w, 1e-6), hrube if s == 60 else 0), zem)
    zem = cv2.GaussianBlur(zem.astype(np.float32), (0, 0), 6); H = Z - zem; ex = 2 * J[..., 1].astype(int) - J[..., 0] - J[..., 2]; zelen = cv2.blur((ex > 14).astype(np.float32), (5, 5)) > .6
    # plocha striech: domy z mapy aj nové stavby, ktoré sú ploché (stromy a hromady dreva nie sú)
    hl = cv2.absdiff(Z, cv2.medianBlur(Z, 5)); plo = cv2.blur((hl < .35).astype(np.float32), (7, 7)) > .72; vol = (H > 3.3) & moja & ((cv2.dilate(M, np.ones((5, 5))) > 0) | (plo & ~zelen & (H > 4.5)))
    X = lambda q: (slice(max(0, int(q[2] - V0)), max(0, int(q[3] - V0))), slice(max(0, int(q[0] - U0)), max(0, int(q[1] - U0))))
    for q in MIMO[o] + VYREZY[o]: vol[X(q)] = False
    for a, b, c, d, _ in SKLADY[o]: m = np.zeros(Z.shape, np.uint8); m[X((a, b, c, d))] = 1; vol &= ~((m > 0) & (cv2.dilate(M, np.ones((3, 3))) == 0))
    for q in KOPY.get(o, []): vol[X(q)] &= cv2.dilate(M, np.ones((3, 3)))[X(q)] > 0
    for P in ko: m = np.zeros(Z.shape, np.uint8); cv2.polylines(m, [posun(P)], False, 1, 5); vol &= ~((m > 0) & (H < 3.6))
    # nádrže: doladiť stred a polomer podľa hrany vo výškach
    KR = []; yy, xx = np.mgrid[0:N, 0:M_]; xx = xx + U0 + .5; yy = yy + V0 + .5
    for a, b, r, t in VALCE[o]:
        naj = None; R0 = int(r + 9); sl = X((a - R0, a + R0, b - R0, b + R0)); h, x_, y_ = H[sl], xx[sl], yy[sl]
        for du in np.arange(-3, 3.1, .5):
            for dv in np.arange(-3, 3.1, .5):
                D = np.hypot(x_ - a - du, y_ - b - dv); vn = h[(D > r - 2.2) & (D < r - .4)]; vo = h[(D > r + .8) & (D < r + 2.6)]; s = np.percentile(vn, 40) - np.percentile(vo, 40) - .15 * vn.std() - .12 * math.hypot(du, dv)
                if naj is None or s > naj[0]: naj = (s, a + du, b + dv)
        s, a, b = naj; D = np.hypot(x_ - a, y_ - b); ok_ = np.percentile(h[(D > r - 2) & (D < r)], 60 if t in 'oh' else 50); vnu = float(np.median(h[D < r * .6])); hh = float(ok_ if t in 'oh' else max(ok_, vnu)); g = float(np.median(zem[sl][D < r])); KR.append([round(float(a), 1), round(float(b), 1), r, hh + g, g, t]); vol[np.hypot(xx - a, yy - b) < r + 1.4] = False
    for P in POTRUBIE[o]: m = np.zeros(Z.shape, np.uint8); cv2.polylines(m, [posun(P)], False, 1, 7); vol &= ~((m > 0) & (cv2.dilate(M, np.ones((3, 3))) == 0))
    for a, b, c, d, w, _ in DOPRAV[o]: m = np.zeros(Z.shape, np.uint8); cv2.line(m, tuple(map(int, posun((a, b)))), tuple(map(int, posun((c, d)))), 1, int(w + 5)); vol &= ~((m > 0) & (cv2.dilate(M, np.ones((3, 3))) == 0))
    vol = cv2.morphologyEx(vol.astype(np.uint8), cv2.MORPH_OPEN, np.ones((4, 4))) > 0
    ZZ = Z.copy(); ZZ[~vol] = zem[~vol]; HL = cv2.morphologyEx(cv2.morphologyEx(ZZ, cv2.MORPH_CLOSE, np.ones((5, 5))), cv2.MORPH_OPEN, np.ones((9, 9))); HL = np.where(vol & (HL - zem > 3), HL, ZZ); NAD = vol & (ZZ - HL > .8)
    return dict(o=o, Z=Z, J=J, H=H, zem=zem, vol=vol, HL=HL, ZZ=ZZ, NAD=NAD, KR=KR, bu=bu, ko=ko, M=M, moja=moja)


def hex_(c): return '%02x%02x%02x' % tuple(int(min(255, max(0, q))) for q in c)


def farba(R, a, b, c, d):
    U0, _, V0, _ = ROZ[R['o']]; m = ((a + b) / 2, (c + d) / 2)
    for q in NOVE[R['o']]:
        if q[0] < m[0] < q[1] and q[2] < m[1] < q[3]: return q[4]
    P = R['J'][int(c - V0):int(d - V0), int(a - U0):int(b - U0)].reshape(-1, 3)
    if not len(P): return '9ba1a0'
    r, g, b_ = np.median(P, 0)[::-1] * (1.13, .97, 1.02); return '8d918f' if g > r + 9 and g > b_ + 4 else hex_((r, g, b_))


def vysledok(R, K_):
    o = R['o']; U0, U1, V0, V1 = ROZ[o]; Z, zem, H, ko = R['Z'], R['zem'], R['H'], R['ko']; OB = OBLASTI[o]; von = []
    usek = [(np.array(p), np.array(q)) for P in ko for p, q in zip(P, P[1:]) if U0 - 60 < p[0] < U1 + 60 and V0 - 60 < p[1] < V1 + 60]; KA = np.array([a for a, _ in usek]); KB = np.array([b for _, b in usek]); DK = KB - KA; LK = np.maximum((DK ** 2).sum(1), 1e-9)
    def odk(u, v): p = np.array((u, v)); t = np.clip(((p - KA) * DK).sum(1) / LK, 0, 1); return float(np.hypot(*(KA + DK * t[:, None] - p).T).min())
    pod_ = lambda a, b, c, d: any(odk(a + (b - a) * i / 8, c + (d - c) * j / 4) < 2 for i in range(1, 8) for j in range(1, 4))
    gz = lambda u, v: float(zem[min(max(int(v - V0), 0), zem.shape[0] - 1), min(max(int(u - U0), 0), zem.shape[1] - 1)])
    for i, (a, b) in enumerate(zip(OB, OB[1:])): von.append({'o': 0 if o == 'Z' else 1, 'u': [a, b], 'nm': 0, 'k': [], 'n': [], 'c': [], 'p': [], 'd': [], 'w': [], 'h': [], 'f': [], 's': []})
    kde = lambda u: next((q for q in von if q['u'][0] <= u < q['u'][1]), von[-1] if u >= OB[-1] else von[0])
    for q in von: a, b = q['u']; z = zem[:, max(0, a - U0):b - U0][R['moja'][:, max(0, a - U0):b - U0]]; q['nm'] = round(float(np.percentile(z, 8)), 1)
    dm = lambda q, h: round((h - q['nm']) * 10)
    for i, KK in K_:
        q = von[i]
        for a, b, c, d, h in KK:
            if min(b - a, d - c) < 4: continue
            g = gz((a + b) / 2, (c + d) / 2); h = min(h, g + 14) if o == 'V' and a > 234 and b < 314 and c > 28 and d < 82 else h  # para z chladiacich veží
            p = 1 if h - g < 14 and pod_(a, b, c, d) else 0; r = [a, b, c, d, dm(q, h), dm(q, g), farba(R, a, b, c, d), p]
            if (b - a) * (d - c) > 2600 and b - a > 55 and r[6] not in [x[4] for x in NOVE[o]]:  # veľké strechy majú polia rôznych farieb
                nu, nv = max(2, round((b - a) / 24)), max(1, round((d - c) / 34)); r.append([nu, nv] + [farba(R, a + (b - a) * x / nu, a + (b - a) * (x + 1) / nu, c + (d - c) * y / nv, c + (d - c) * (y + 1) / nv) for y in range(nv) for x in range(nu)])
            q['k'].append(r)
        q['n'] = [[*s[:4], dm(q, s[4]), dm(q, s[5])] for s in S.svetliky(R['NAD'], R['ZZ'], *q['u']) if not (s[4] - s[5] > 12 and s[0] > 550 and o == 'V')]  # nad novou halou stáli pri meraní žeriavy
    if o == 'V':
        for a, b, c, d, h, f, p in DOPLN: q = kde((a + b) / 2); g = gz((a + b) / 2, (c + d) / 2); q['k'].append([a, b, c, d, dm(q, g + h), dm(q, g), f, p])
        for a, b, c, d, n, os_ in VENT: q = kde((a + b) / 2); g = gz((a + b) / 2, (c + d) / 2); h = float(np.percentile(Z[int(c - V0) + 1:int(d - V0) - 1, int(a - U0) + 1:int(b - U0) - 1], 80)); h = min(h, g + 11); q['f'].append([a, b, c, d, dm(q, h), dm(q, g), n, 1 if os_ == 'u' else 0]); q['k'] = [k for k in q['k'] if not (k[0] >= a - 3 and k[1] <= b + 3 and k[2] >= c - 3 and k[3] <= d + 3)]
    for a, b, r, h, g, t in R['KR']: q = kde(a); q['c'].append([a, b, r, dm(q, h), dm(q, g), t])
    for P in POTRUBIE[o]:
        for p, k in zip(P, P[1:]):
            L = math.dist(p, k); rez = sorted({0.0, 1.0} | {(x - p[0]) / (k[0] - p[0]) for x in OB if min(p[0], k[0]) < x < max(p[0], k[0])})
            for t0, t1 in zip(rez, rez[1:]):
                a, b = ([p[i] + (k[i] - p[i]) * t for i in (0, 1)] for t in (t0, t1)); q = kde((a[0] + b[0]) / 2); l = math.dist(a, b)
                if l < 1: continue
                hh = []
                for t in np.linspace(.02, .98, max(3, int(l // 2))):
                    x, y = int(a[0] + (b[0] - a[0]) * t - U0), int(a[1] + (b[1] - a[1]) * t - V0); x, y = min(max(x, 3), Z.shape[1] - 4), min(max(y, 3), Z.shape[0] - 4); hh.append(float(H[y - 2:y + 3, x - 2:x + 3].max()))
                hm = float(np.median(hh)); hm = min(max(hm, 5), 16); g = gz((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); n = max(1, round(l / 13)); st = []
                for i in range(n + 1):
                    for po in (0, 1.5, -1.5, 3, -3, 4.5, -4.5):  # stojka nesmie stáť na koľaji
                        s = min(l - .4, max(.4, l * i / n + po)); x, y = a[0] + (b[0] - a[0]) * s / l, a[1] + (b[1] - a[1]) * s / l
                        if odk(x, y) > 4.2: st.append(round(s, 1)); break
                q['p'].append([round(a[0], 1), round(a[1], 1), round(b[0], 1), round(b[1], 1), dm(q, g + hm), dm(q, g), sorted(set(st))])
    for a, b, c, d, w, f in DOPRAV[o]:
        q = kde((a + c) / 2); x = lambda u, v, r=4: float(np.percentile(Z[max(0, int(v - V0 - r)):int(v - V0 + r), max(0, int(u - U0 - r)):int(u - U0 + r)], 88)); l = math.dist((a, b), (c, d)); e = min(.12, 5 / l); hv = [x(a + (c - a) * t, b + (d - b) * t, 3) for t in np.linspace(.1, .9, 9)]; k, m = np.polyfit(np.linspace(.1, .9, 9), hv, 1); st = []
        for i in range(1, max(2, round(l / 22))):
            s = l * i / max(2, round(l / 22)); u, v = a + (c - a) * s / l, b + (d - b) * s / l
            if odk(u, v) > 4: st.append([round(s, 1), dm(q, gz(u, v))])
        q['d'].append([a, b, c, d, dm(q, m), dm(q, m + k), w, f, st])
    # nadväzujúce dopravníky sa stretnú v jednej výške
    L = [(q, k) for q in von for k in q['d']]
    for q, k in L:
        for r, n in L:
            if k is not n and math.dist(k[2:4], n[:2]) < 1: h = ((k[5] / 10 + q['nm']) + (n[4] / 10 + r['nm'])) / 2; k[5] = dm(q, h); n[4] = dm(r, h)
    # drevo: rady po 5,6 m, kusy po 7 m, výška z laseru
    for a, b, c, d, uh in SKLADY[o]:
        uh = math.radians(uh); ms, mv = (a + b) / 2, (c + d) / 2; C, S_ = math.cos(uh), math.sin(uh); hu, hv = (b - a) / 2 / (C if abs(C) > .5 else 1) if abs(C) > .5 else (d - c) / 2, (d - c) / 2 if abs(C) > .5 else (b - a) / 2; hv = hv if abs(math.degrees(uh)) < 5 or abs(C) < .5 else (d - c) / 2
        for y in np.arange(-hv + 2.8, hv - 2, 5.6):
            for x in np.arange(-hu + 3.5, hu - 3, 7.0):
                u, v = ms + x * C - y * S_, mv + x * S_ + y * C; iu, iv = int(u - U0), int(v - V0)
                if not (3 < iu < Z.shape[1] - 4 and 3 < iv < Z.shape[0] - 4) or not R['moja'][iv, iu]: continue
                h = float(np.median(H[iv - 2:iv + 3, iu - 2:iu + 3]))
                if h < 1.3 or h > 8.5 or R['vol'][iv, iu] or odk(u, v) < 5.5: continue
                q = kde(u); q['w'].append([round(u, 1), round(v, 1), round(math.degrees(uh)), round(h * 10), dm(q, gz(u, v))])
    for a, b, c, d in KOPY.get(o, []):
        n, m = int((b - a) // 6), int((d - c) // 6); q = kde((a + b) / 2); B = cv2.blur(H, (5, 5)); L = [[0 if (i in (0, n) or j in (0, m)) else round(float(B[min(max(int(c + 6 * j - V0), 0), Z.shape[0] - 1), min(max(int(a + 6 * i - U0), 0), Z.shape[1] - 1)]) * 10) for i in range(n + 1)] for j in range(m + 1)]; q['h'].append([a, c, n, m, dm(q, gz((a + b) / 2, (c + d) / 2)), [0 if z < 8 or z > 75 else z for r in L for z in r]])
    # koľaj nesmie ísť cez pevnú halu: kraj haly sa skráti, inak dostane prejazd (2 = tunel vysoký 6,4 m)
    def upravKolaj(q, k, hl=0):
        a, b, c, d = k[:4]; z = np.array([(x, y) for p, r in usek for x, y in [p + (r - p) * t for t in np.linspace(0, 1, max(2, int(math.dist(p, r) / 2)))] if a - 1.8 < x < b + 1.8 and c - 1.8 < y < d + 1.8])
        if not len(z) or k[7] and k[4] - k[5] >= 56: return [k]
        if hl > 3: print('KOĽAJ V HALE', o, k[:8]); return []
        (u0, v0), (u1, v1) = z.min(0), z.max(0); n = None
        if v1 < c + 5: n = [a, b, math.ceil(v1 + 2.3), d]
        elif v0 > d - 5: n = [a, b, c, math.floor(v0 - 2.3)]
        elif u1 < a + 5: n = [math.ceil(u1 + 2.3), b, c, d]
        elif u0 > b - 5: n = [a, math.floor(u0 - 2.3), c, d]
        if n and d - c < 6: return [k[:7] + [1] + k[8:]] if k[4] - k[5] >= 56 else []
        if n: return upravKolaj(q, n + k[4:], hl + 1) if min(n[1] - n[0], n[3] - n[2]) >= 3 else []
        if v1 - v0 < 9 and k[4] - k[5] > 80: m, w = math.floor(v0 - 2.6), math.ceil(v1 + 2.6); return [t for t in ([a, b, c, m] + k[4:8], [a, b, m, w] + k[4:7] + [2], [a, b, w, d] + k[4:8]) if t[3] - t[2] > 1]
        print('KOĽAJ V HALE', o, k[:8], (u0, u1, v0, v1)); return [k]
    for q in von: q['k'] = [t for k in q['k'] for t in upravKolaj(q, k)]
    # nadstavba stojí na streche haly pod ňou; čo pod sebou halu nemá, je para alebo žeriav
    for q in von:
        N = []
        for n in q['n']:
            po = [(max(0, min(n[1], k[1]) - max(n[0], k[0])) * max(0, min(n[3], k[3]) - max(n[2], k[2])), k[4]) for k in q['k'] if k[7] != 1]; pl, h = max(po, default=(0, 0)); m = max((y for x, y in po if x > .6 * (n[1] - n[0]) * (n[3] - n[2])), default=None)
            if m is not None and 6 < n[4] - m < 110: N.append(n[:5] + [m])
        q['n'] = N
    # domy z mapy v závode sa nekreslia, nahrádza ich tento model
    kr = np.ones(Z.shape, bool)
    for a, b, c, d in MIMO[o]: kr[max(0, c - V0):max(0, d - V0), max(0, a - U0):max(0, b - U0)] = False
    for P in R['bu']:
        Q = (np.array(P) - (U0, V0)).round().astype(np.int32); m = np.zeros(Z.shape, np.uint8)
        if Q[:, 0].max() < 0 or Q[:, 1].max() < 0 or Q[:, 0].min() > Z.shape[1] or Q[:, 1].min() > Z.shape[0]: continue
        cv2.fillPoly(m, [Q], 1)
        if m.sum() < 2 or (m.astype(bool) & kr & R['moja']).sum() < .5 * m.sum(): continue
        D = cv2.distanceTransform(m, cv2.DIST_L2, 3); y, x = np.unravel_index(D.argmax(), D.shape); kde(int(x + U0))['s'].append([int(x + U0), int(y + V0)])
    return von


def main():
    BU, KO = domy(), kolaje(); O = []
    for o in ('Z', 'V'):
        R = oblast(o, BU, KO); U0, _, V0, _ = ROZ[o]; PR = [(i, R['HL'][:, a - U0:b - U0], R['vol'][:, a - U0:b - U0], a, 24, .9) for i, (a, b) in enumerate(zip(OBLASTI[o], OBLASTI[o][1:]))]
        with ProcessPoolExecutor() as p: K = list(p.map(kvadre, PR))
        V = vysledok(R, K); O += V; print(o, 'kvádrov', [len(q['k']) for q in V], 'nadstavieb', sum(len(q['n']) for q in V), 'dreva', sum(len(q['w']) for q in V), 'domov skrytých', sum(len(q['s']) for q in V), 'nm', [q['nm'] for q in V]); print([(c[0], c[1], round((c[3] - c[4]) / 10, 1), c[5]) for q in V for c in q['c']])
        if sys.argv[1:2] == ['nahlad']:
            I = cv2.applyColorMap((np.clip(R['H'] / 45, 0, 1) * 255).astype(np.uint8), cv2.COLORMAP_TURBO); B = np.zeros_like(I); os.makedirs(sys.argv[2], exist_ok=True); f = lambda h: tuple(int(x) for x in cv2.applyColorMap(np.array([[min(255, max(0, h / 45 * 255))]], np.uint8), cv2.COLORMAP_TURBO)[0, 0])
            for q in V:
                for k in q['k']: cv2.rectangle(B, (int(k[0] - U0), int(k[2] - V0)), (int(k[1] - U0) - 1, int(k[3] - V0) - 1), f((k[4] - k[5]) / 10), -1); cv2.rectangle(B, (int(k[0] - U0), int(k[2] - V0)), (int(k[1] - U0) - 1, int(k[3] - V0) - 1), (0, 255, 255) if k[7] else (255, 255, 255), 1)
                for c in q['c']: cv2.circle(B, (int(c[0] - U0), int(c[1] - V0)), int(c[2]), f((c[3] - c[4]) / 10), -1)
                for w in q['w']: cv2.circle(B, (int(w[0] - U0), int(w[1] - V0)), 3, (60, 120, 180), -1)
                for p in q['p'] + q['d']: cv2.line(B, (int(p[0] - U0), int(p[1] - V0)), (int(p[2] - U0), int(p[3] - V0)), (255, 0, 255), 2)
            cv2.imwrite(sys.argv[2] + '/mondi-%s.png' % o, cv2.resize(np.vstack([I, B]), None, fx=1.6, fy=1.6, interpolation=cv2.INTER_NEAREST))
    F = TU + '/../src/modely/stavby/udaje-mondi-areal.js'
    open(F, 'w').write('// Vytvára tools/mondi-areal.py z laserového merania (© ÚGKK SR, CC BY 4.0), leteckej snímky (© GKÚ Bratislava, NLC, CC BY 4.0) a z © prispievatelia OpenStreetMap (ODbL). Neupravovať ručne. Výšky sú v dm nad nm.\n// o = natočenie (0 západ, 1 východ), k = kvádre [u0, u1, v0, v1, strecha, zem, farba, 1 = strecha nad koľajou, 2 = hala s prejazdom, [polia strechy]], n = nadstavby, c = nádrže, p = potrubné mosty, d = dopravníky, w = drevo, h = kopy, f = chladiace veže, s = domy na skrytie\nexport const O = ' + json.dumps(O, separators=(',', ':'), default=float) + ';\n'); print(os.path.getsize(F), 'B')


def snimka():
    nastav('V'); S.LA0, S.LO0 = 49.0815, 19.332; S.snimka(); os.replace(W + 'svit-celok.jpg', W + 'mondi-celok.jpg')


if __name__ == '__main__': snimka() if sys.argv[1:2] == ['snimka'] else main()
