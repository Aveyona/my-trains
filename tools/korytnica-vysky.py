#!/usr/bin/env python3
"""Výšky budov v kúpeľoch Korytnica z DMP 1.0 (© ÚGKK SR, CC BY 4.0): python3 tools/korytnica-vysky.py dlazdice areal.geojson, potom v /tmp/orto/li
PYTHONPATH=. python3 <tools>/vysky.py beh DMP1 10 a nakoniec python3 tools/korytnica-vysky.py zmeraj areal.geojson [reliéf.png].
Vypíše: číslo, plocha, terén m n. m., odkvap a hrebeň nad terénom, tvar strechy (2 sedlo, 3 valba, 4 sedlo naprieč, 1 plochá), rozmery a natočenie. Index DMP1 pripraví tools/kostoly/index.py."""
import json, math, sys, numpy as np
from pyproj import CRS, Transformer
from pyproj.aoi import AreaOfInterest
LI = '/tmp/orto/li/'; X0, Y0, NX = -591662, -1132310, -(-426914 // 128)
t = Transformer.from_crs(CRS.from_epsg(4326), CRS.from_epsg(8353), always_xy=True, area_of_interest=AreaOfInterest(16.8, 47.7, 22.6, 49.6))
F = [f for f in json.load(open(sys.argv[2]))['features'] if f['properties']['druh'] == 'budova']
B = [(f['properties']['c'], np.stack(t.transform(*np.array(f['geometry']['coordinates'][0]).T), 1)) for f in F]
lo = np.floor(np.min([p.min(0) for _, p in B], 0) - 60).astype(int); hi = np.ceil(np.max([p.max(0) for _, p in B], 0) + 60).astype(int)
C0, C1, R0, R1 = (lo[0] - X0) // 128, (hi[0] - X0) // 128, (Y0 - hi[1]) // 128, (Y0 - lo[1]) // 128
if sys.argv[1] == 'dlazdice':
    S = [int(r * NX + c) for r in range(R0, R1 + 1) for c in range(C0, C1 + 1)]; np.save(LI + 'DMP1_idx.npy', np.array(S)); print(len(S), 'dlaždíc'); sys.exit()
import cv2
S = np.load(LI + 'DMP1_idx.npy'); D = np.memmap(LI + 'DMP1.dat', np.uint16, 'r', shape=(len(S), 128, 128))
A = np.block([[D[(r - R0) * (C1 - C0 + 1) + c - C0].astype(np.float32) / 20 for c in range(C0, C1 + 1)] for r in range(R0, R1 + 1)]); A[A < 50] = np.nan
o = np.array([X0 + C0 * 128, Y0 - R0 * 128]); k3 = np.ones((3, 3), np.uint8)
for c, P in sorted(B):
    p = (P - o) * (1, -1); m = np.zeros(A.shape, np.uint8); cv2.fillPoly(m, [np.round((p - .5) * 16).astype(np.int32)], 1, shift=4)
    ter = float(np.nanpercentile(A[(cv2.dilate(m, k3, iterations=9) > cv2.dilate(m, k3, iterations=3))], 15)); H = A - ter
    vy = (np.nan_to_num(H) > 1.8).astype(np.float32); V = m - .6 * (cv2.dilate(m, np.ones((5, 5), np.uint8)) - m); _, dx, dy = max((float((np.roll(vy, (-y, -x), (0, 1)) * V).sum()) - (abs(x) + abs(y)) * .03 * m.sum(), x, y) for y in range(-3, 4) for x in range(-3, 4)); H = np.roll(H, (-dy, -dx), (0, 1))
    (cx, cy), (a, b), g = cv2.minAreaRect(p.astype(np.float32)); g = math.radians(g)
    if a < b: a, b = b, a; g += math.pi / 2
    r, q = np.nonzero(m); x, y = q + .5 - cx, r + .5 - cy; u, v = x * math.cos(g) + y * math.sin(g), -x * math.sin(g) + y * math.cos(g); h = H[r, q]; d = (cv2.distanceTransform(m, cv2.DIST_L2, 3)[r, q] > 1.2) & ~np.isnan(h); h, u, v = h[d], u[d], v[d]
    if len(h) < 8: print(c, 'malá', round(m.sum())); continue
    T = [];
    for i, w in enumerate((b / 2 - np.abs(v), a / 2 - np.abs(u), np.minimum(b / 2 - np.abs(v), a / 2 - np.abs(u)))): s = np.polyfit(w, h, 1); T.append((float(np.sqrt(np.mean((h - np.polyval(s, w)) ** 2))), (2, 4, 3)[i], round(float(s[1]), 1), round(float(s[1] + s[0] * (b if i != 1 else a) / 2), 1)))
    e = min(T); z = float(h.std())
    print(c, f'{m.sum()} m2, terén {ter:.1f}, {a:.1f}x{b:.1f} m, uhol {math.degrees(g):.0f}, posun {dx},{dy}, kvantily', np.percentile(h, (5, 25, 50, 75, 95)).round(1).tolist(), 'plochá' if z < .5 or e[0] > .85 * z else f'tvar {e[1]} odkvap {e[2]} hrebeň {e[3]} chyba {e[0]:.2f}')
if len(sys.argv) > 3:
    G = np.nan_to_num(A, nan=float(np.nanmedian(A))); gy, gx = np.gradient(G); n = np.sqrt(gx * gx + gy * gy + 1); I = np.clip((gx + gy + 1.2) / n / 1.9, 0, 1) * 255; I = cv2.resize(I.astype(np.uint8), None, fx=4, fy=4, interpolation=cv2.INTER_CUBIC); I = cv2.cvtColor(I, cv2.COLOR_GRAY2BGR)
    for c, P in B: q = ((P - o) * (1, -1) * 4).astype(np.int32); cv2.polylines(I, [q], True, (0, 0, 255), 1); cv2.putText(I, str(c), tuple(int(z) for z in q.mean(0)), 0, .6, (255, 80, 0), 2)
    w = ((lo - o) * (1, -1) * 4), ((hi - o) * (1, -1) * 4); cv2.imwrite(sys.argv[3], I[int(w[1][1]):int(w[0][1]), int(w[0][0]):int(w[1][0])])
