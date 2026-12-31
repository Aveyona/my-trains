#!/usr/bin/env python3
"""Merania areálu PREFA Kysak pre src/modely/stavby/kysak-areal.js: obrázok letecká snímka + laserové výšky v osiach areálu s mriežkou po 10 m a výšky zadaných obdĺžnikov.
Výšky: DMP 1.0 (© ÚGKK SR, CC BY 4.0), snímka: Ortofotomozaika SR 2019 (© GKÚ Bratislava, NLC, CC BY 4.0), koľaje: © prispievatelia OpenStreetMap (ODbL).
Postup: python3 tools/kostoly/udaje.py rozbal; python3 tools/kostoly/index.py (stačí časť, ktorá zapíše /tmp/orto/li); python3 tools/kostoly/okno.py kysak 48.8518 21.2256 260 330
        python3 tools/kysak-areal.py obrazok.png [u0,u1,v0,v1 …]     u na východ, v na juh od 48.8520, 21.2258, otočenie 15,75°"""
import json, math, os, sys
import numpy as np, cv2
TU = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, TU); import letecke
W = os.environ.get('KOSTOLY', '/tmp/kostoly').rstrip('/') + '/'; LA0, LO0, KZ, KX, RX, RY = 48.8520, 21.2258, 111200., 73247., 260, 330
A = math.radians(15.75); C, S = math.cos(A), math.sin(A); U0, U1, V0, V1 = -90, 90, -200, 150; T = letecke.tr(); CX, CY = map(int, T.transform(21.2256, 48.8518))


def rez(src, k):
    u, v = np.meshgrid(np.arange(U0, U1, 1 / k) + .5 / k, np.arange(V0, V1, 1 / k) + .5 / k); x, z = u * C - v * S, u * S + v * C
    X, Y = T.transform((LO0 + x / KX).ravel(), (LA0 - z / KZ).ravel()); m = src.shape[1] / (2 * RX)
    return cv2.remap(src, ((np.array(X).reshape(u.shape) - CX + RX) * m - .5).astype(np.float32), ((CY + RY - np.array(Y).reshape(u.shape)) * m - .5).astype(np.float32), cv2.INTER_LINEAR if src.ndim == 3 else cv2.INTER_NEAREST)


Z = rez(np.load(W + 'kysak.npy').astype(np.float32), 1); J = rez(cv2.imread(W + 'kysak.jpg'), 5)
H = cv2.resize(cv2.applyColorMap((np.clip((np.nan_to_num(Z, nan=243) - 243) / 25, 0, 1) * 255).astype(np.uint8), cv2.COLORMAP_TURBO), None, fx=5, fy=5, interpolation=cv2.INTER_NEAREST)
for I in (J, H):
    for e in json.load(open(TU + '/../assets/siet/16_3.json'))['e']:
        p = e['p']; x, y = p[0], p[1]; P = [(x, y)]
        for i in range(2, len(p), 2): x += p[i]; y += p[i + 1]; P.append((x, y))
        P = [((a / 1e7 - LO0) * KX, (LA0 - b / 1e7) * KZ) for a, b in P]; cv2.polylines(I, [np.array([[(a * C + b * S - U0) * 5, (-a * S + b * C - V0) * 5] for a, b in P]).round().astype(np.int32)], False, (0, 0, 255), 1)
    for u in range(U0, U1, 10): cv2.line(I, ((u - U0) * 5, 0), ((u - U0) * 5, I.shape[0]), (0, 255, 255) if u % 50 == 0 else (255, 255, 0), 1); cv2.putText(I, str(u), ((u - U0) * 5 + 2, 12), 0, .4, (255, 255, 255), 1)
    for v in range(V0, V1, 10): cv2.line(I, (0, (v - V0) * 5), (I.shape[1], (v - V0) * 5), (0, 255, 255) if v % 50 == 0 else (255, 255, 0), 1); cv2.putText(I, str(v), (2, (v - V0) * 5 + 12), 0, .4, (255, 255, 255), 1)
cv2.imwrite(sys.argv[1], np.hstack([J, H]))
for a in sys.argv[2:]: q = list(map(int, a.split(','))); K = Z[q[2] - V0:q[3] - V0, q[0] - U0:q[1] - U0]; print(a, 'medián, 95 %, najviac', [round(float(np.nanpercentile(K, p)), 1) for p in (50, 95, 99.5)])
