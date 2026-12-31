#!/usr/bin/env python3
"""Huta na meď Kovohuty Krompachy: merania pre src/modely/stavby/krompachy-areal.js.

Výšky: laserové skenovanie, povrch DMP 1.0 (© ÚGKK SR, CC BY 4.0). Koľaje: © prispievatelia OpenStreetMap (ODbL), z assets/siet.
Postup:
  1. python3 tools/kostoly/udaje.py rozbal; python3 tools/kostoly/index.py (stačí časť, ktorá zapíše /tmp/orto/li/DMP1.npz a li.py)
  2. python3 tools/kostoly/okno.py krompachy 48.9222 20.8775 800 450     výšky po 1 m do /tmp/kostoly/krompachy.npy
  3. python3 tools/krompachy-areal.py                 potrubné mosty: zapíše src/modely/stavby/udaje-krompachy.js
     python3 tools/krompachy-areal.py rez u v dĺžka šírka uhol       prierez strechy v m nad 360 m n. m. (takto sú zmerané haly v modeli)
Osi areálu: u na východ pozdĺž veľkej haly, v na juh, stred 48.9222, 20.8775, otočenie 8,6°."""
import json, math, os, sys
import numpy as np, cv2
TU = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, TU); import letecke
W = os.environ.get('KOSTOLY', '/tmp/kostoly').rstrip('/') + '/'; LA0, LO0, RX, RY = 48.9222, 20.8775, 800, 450
KZ, KX, UH = 111200.0, 73150.0, math.radians(8.6); C, S = math.cos(UH), math.sin(UH); U0, V0 = -200, -270; T = letecke.tr(); CX, CY = map(int, T.transform(LO0, LA0))
# osi potrubných mostov [u, v]
POTRUBIE = [[[250, -123], [330, -124.5], [350, -124], [372, -106], [395, -101], [420, -104]], [[378.5, -101], [378.5, -72]], [[245, -127], [240, -153], [239.5, -176]], [[160.5, -154], [161, -121]], [[42, -79.5], [84, -80], [95, -65.5], [180, -65.5]],
            [[272, -81.5], [286, -81], [300, -66], [355, -66]], [[293.5, -31], [293.5, -1]], [[307, -31], [307, -1]], [[28, -160], [21, -140], [21, -90]]]


def plocha():
    A = cv2.medianBlur(np.nan_to_num(np.load(W + 'krompachy.npy').astype(np.float32), nan=370), 3); u, v = np.meshgrid(np.arange(U0, 480, .5) + .25, np.arange(V0, 110, .5) + .25); x, z = u * C - v * S, u * S + v * C
    X, Y = T.transform((LO0 + x / KX).ravel(), (LA0 - z / KZ).ravel()); f = lambda q: q.astype(np.float32); return cv2.remap(A, f(np.array(X).reshape(u.shape) - CX + RX - .5), f(CY + RY - np.array(Y).reshape(u.shape) - .5), cv2.INTER_NEAREST)


def kolaje():
    o = []
    for e in json.load(open(TU + '/../assets/siet/13_2.json'))['e']:
        p = e['p']; x, y = p[0], p[1]; P = [(x, y)]
        for i in range(2, len(p), 2): x += p[i]; y += p[i + 1]; P.append((x, y))
        P = [((a / 1e7 - LO0) * KX, (LA0 - b / 1e7) * KZ) for a, b in P]; P = [(a * C + b * S, -a * S + b * C) for a, b in P]
        for a, b in zip(P, P[1:]):
            if min(a[0], b[0]) < 480 and max(a[0], b[0]) > U0: o.append((a, b))
    return o


def odKolaje(K, x, z):
    m = 1e9
    for (a, b), (c, d) in K: t = max(0, min(1, ((x - a) * (c - a) + (z - b) * (d - b)) / ((c - a) ** 2 + (d - b) ** 2 or 1))); m = min(m, math.hypot(a + (c - a) * t - x, b + (d - b) * t - z))
    return m


Z = plocha(); vyska = lambda x, z, r=2: Z[int((z - V0 - r) * 2):int((z - V0 + r) * 2) + 1, int((x - U0 - r) * 2):int((x - U0 + r) * 2) + 1]
if sys.argv[1:2] == ['rez']:
    u, v, L, B, a = map(float, sys.argv[2:7]); a = math.radians(a); c, s = math.cos(a), math.sin(a); f = lambda p, q: cv2.remap(Z, ((u + p * c - q * s - U0) * 2).astype(np.float32), ((v + p * s + q * c - V0) * 2).astype(np.float32), 0)
    for n, (h, d) in {'priečne': (B, L), 'pozdĺžne': (L, B)}.items(): t, w = np.meshgrid(np.linspace(-d * .4, d * .4, 40), np.arange(-h / 2 - 5, h / 2 + 5.5)); print(n, [(round(float(k), 1), round(float(m) - 360, 1)) for k, m in zip(w[:, 0], np.median(f(t, w) if n == 'priečne' else f(w, t), 1))])
else:
    K = kolaje(); O = []
    for P in POTRUBIE:
        for a, b in zip(P, P[1:]):
            n = max(2, int(math.dist(a, b) // 2)); h = float(np.median([vyska(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t).max() for t in np.linspace(.05, .95, n)])); m = max(1, round(math.dist(a, b) / 12)); s = []
            for i in range(m + 1):
                x, z = a[0] + (b[0] - a[0]) * i / m, a[1] + (b[1] - a[1]) * i / m
                g = round(float(np.percentile(vyska(x, z, 9), 3)) - 360, 1)
                if odKolaje(K, x, z) > 4 and g < 11: s.append([round(x, 1), round(z, 1), g])  # vyššia zem = strecha haly, most leží na nej
            O.append([*a, *b, round(h - 360, 1), s]); print(O[-1])
    F = TU + '/../src/modely/stavby/udaje-krompachy.js'; open(F, 'w').write('// Vytvára tools/krompachy-areal.py: potrubné mosty [u0, v0, u1, v1, výška nad 360 m n. m., stojky [u, v, zem]] z laserového merania (© ÚGKK SR, CC BY 4.0). Neupravovať ručne.\nexport const P = ' + json.dumps(O, separators=(',', ':')) + ';\n')
