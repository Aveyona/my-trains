#!/usr/bin/env python3
"""Stromy v kúpeľoch Korytnica: python3 tools/stromy-korytnica.py areal.geojson → data/korytnica-stromy.json, dá sa spustiť znova.
Pred ním: tools/kostoly/index.py, udaje.py rozbal a okno.py kor 48.8892 19.2840 540 300 (laserový povrch DMP 1.0, © ÚGKK SR, CC BY 4.0). Zem je z Mapterhorn, ako v hre.
Strom = vrchol koruny v laserovom povrchu, výška = vrchol mínus zem. Kúpele sú v hre v podobe asi 1960–1974, meranie je asi o 45 rokov mladšie, preto:
ODHAD: strom nižší než 17 m vtedy ešte nerástol (nálet po zatvorení kúpeľov), vyšší mal vtedy asi tri štvrtiny dnešnej výšky. Ihličnan od listnáča rozlišuje špicatosť koruny.
Výstup: v = plochy, kde hra nesadí nič sama [[lon, lat] × 1e7], s = stromy [lon × 1e7, lat × 1e7, ihličnan 1/0, výška v dm]. Les na svahoch nad kúpeľmi sadí hra sama."""
import json, math, os, subprocess, sys
import cv2, numpy as np
T = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, T); import letecke as Q
W = os.environ.get('KOSTOLY', '/tmp/kostoly').rstrip('/') + '/'; LA, LO, RX, RY = 48.8892, 19.2840, 540, 300; t = Q.tr(); cx, cy = map(int, t.transform(LO, LA))
MIN, KED = 17, .75                                        # najnižší dnešný strom a pomer vtedajšej výšky
def zem():                                                # výška zeme v mriežke 1 m ako laserový povrch
    z = 14; n = 2 ** z; tl = lambda lo, la: ((lo + 180) / 360 * n, (1 - np.arcsinh(np.tan(np.radians(la))) / math.pi) / 2 * n)
    c, r = np.meshgrid(np.arange(2 * RX) + .5, np.arange(2 * RY) + .5); lo, la = t.transform(cx - RX + c, cy + RY - r, direction='INVERSE'); x, y = tl(lo, la)
    X = range(int(x.min()), int(x.max()) + 1); Y = range(int(y.min()), int(y.max()) + 1); R = []
    for b in Y:
        q = []
        for a in X:
            i = cv2.imdecode(np.frombuffer(subprocess.run(['curl', '-sf', '-m', '40', '--retry', '3', 'https://tiles.mapterhorn.com/%d/%d/%d.webp' % (z, a, b)], capture_output=True, check=True).stdout, np.uint8), 1).astype('f4'); q.append(i[..., 2] * 256 + i[..., 1] + i[..., 0] / 256 - 32768)
        R.append(np.hstack(q))
    M = np.vstack(R); S = q[0].shape[0]; return cv2.remap(M, ((x - X[0]) * S - .5).astype('f4'), ((y - Y[0]) * S - .5).astype('f4'), cv2.INTER_CUBIC), lo, la
G, lo, la = zem(); H = np.load(W + 'kor.npy').astype('f4') - G; h, w = H.shape
B = np.zeros((h, w), np.uint8); bod = lambda p: (lambda q: (q[0] - cx + RX, cy + RY - q[1]))(t.transform(*p))
D = json.load(open(sys.argv[1]))['features']
for f in D:
    if f['geometry']['type'] == 'Polygon': cv2.fillPoly(B, [np.int32(np.round([bod(p) for p in f['geometry']['coordinates'][0]]))], 1)
od = cv2.distanceTransform(1 - B, cv2.DIST_L2, 5)
VOLNE = [(48.88948, 19.28644, 15), (48.88996, 19.28530, 14), (48.89041, 19.28571, 13)]            # trávnik pred priečelím Spoločenského domu (podľa starých fotografií), jazierko, pamätník SNP: šírka, dĺžka, polomer m
VO = np.zeros((h, w), np.uint8)
for a, b, r in VOLNE: cv2.circle(VO, tuple(int(round(v)) for v in bod((b, a))), r, 1, -1)
KRUH = lambda r: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1, 2 * r + 1))
nizke = cv2.morphologyEx((H < 14).astype(np.uint8), cv2.MORPH_OPEN, KRUH(4))                       # údolie: tráva, cesty a budovy, nie medzery v lese
U = cv2.morphologyEx(((od < 75) & (cv2.dilate(nizke, KRUH(14)) > 0) | (od < 16)).astype(np.uint8), cv2.MORPH_CLOSE, KRUH(14)); U = cv2.morphologyEx(U, cv2.MORPH_OPEN, KRUH(10))
C, _ = cv2.findContours(U, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE); C = [cv2.approxPolyDP(c, 5, True)[:, 0] for c in C if cv2.contourArea(c) > 1500]
U = np.zeros_like(U); cv2.fillPoly(U, [c.astype(np.int32) for c in C], 1)
Hs = cv2.GaussianBlur(H, (0, 0), 1.1); V = (Hs == cv2.dilate(Hs, KRUH(3))) & (H > MIN) & (U > 0) & (VO == 0) & (od > 3.5); S = []
for r, c in sorted(zip(*np.nonzero(V)), key=lambda q: -H[q]):
    v = float(H[max(0, r - 1):r + 2, max(0, c - 1):c + 2].max())
    if any((r - a) ** 2 + (c - b) ** 2 < (3 + v * .1) ** 2 for a, b, *_ in S): continue
    k = H[max(0, r - 3):r + 4, max(0, c - 3):c + 4]; S.append((r, c, v, int(v - np.median(k) > 2.6)))
e7 = lambda r, c: [round(float(lo[r, c]) * 1e7), round(float(la[r, c]) * 1e7)]
o = {'v': [[e7(min(h - 1, y), min(w - 1, x)) for x, y in c] for c in C], 's': [e7(r, c) + [i, round(v * KED * 10)] for r, c, v, i in S]}
json.dump(o, open(os.path.join(T, '..', 'data', 'korytnica-stromy.json'), 'w'), separators=(',', ':')); print(len(o['v']), 'plôch,', len(S), 'stromov, ihličnanov', sum(q[3] for q in S), 'výšky vtedy', min(q[2] for q in S) * KED, max(q[2] for q in S) * KED)
if len(sys.argv) > 2:                                     # kontrolný obrázok
    I = cv2.cvtColor(np.clip(H * 6, 0, 255).astype(np.uint8), cv2.COLOR_GRAY2BGR); I = cv2.resize(I, None, fx=1.5, fy=1.5); cv2.polylines(I, [np.int32(c * 1.5) for c in C], True, (0, 220, 255), 2)
    for r, c, v, i in S: cv2.circle(I, (int(c * 1.5), int(r * 1.5)), 3, (90, 255, 90) if i else (60, 140, 255), -1)
    I[cv2.resize(B, None, fx=1.5, fy=1.5, interpolation=0) > 0] = (60, 60, 230); cv2.imwrite(sys.argv[2], I)
