#!/usr/bin/env python3
"""Stará stanica Kostoľany nad Hornádom: tvar skládky dolomitu z laserového merania (src/modely/stavby/udaje-kostolany-areal.js) a otočené výrezy na meranie hál.

Výšky: laserové skenovanie, povrch DMP 1.0 (© ÚGKK SR, CC BY 4.0). Letecká snímka: Ortofotomozaika SR 2019 (© GKÚ Bratislava, NLC, CC BY 4.0).
Postup: 1. python3 tools/kostoly/udaje.py rozbal; python3 tools/kostoly/index.py
        2. python3 tools/kostoly/okno.py kostolany 48.7932 21.2445 420 520      výšky po 1 m do /tmp/kostoly/kostolany.npy
        3. python3 tools/kostolany-areal.py            zapíše skládku
           python3 tools/kostolany-areal.py rez u0 u1 v0 v1   vypíše výšky po 5 m, z nich sú rozmery hál v kostolany-areal.js
Osi areálu: u na východ, v na juh, stred 48.7934, 21.2443, otočenie -30,5° (pozdĺž koľají)."""
import json, math, os, sys
import numpy as np
TU = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, TU); import letecke
W = os.environ.get('KOSTOLY', '/tmp/kostoly').rstrip('/') + '/'; LA0, LO0, LAS, LOS, RX, RY = 48.7934, 21.2443, 48.7932, 21.2445, 420, 520
KZ = 111200.0; KX = 111320 * math.cos(math.radians(LA0)); C, S = math.cos(math.radians(-30.5)), math.sin(math.radians(-30.5)); T = letecke.tr(); CX, CY = map(int, T.transform(LOS, LAS)); Z = np.load(W + 'kostolany.npy')


def vyska(u, v):
    x, z = u * C - v * S, u * S + v * C; X, Y = T.transform(LO0 + x / KX, LA0 - z / KZ); r, c = int(CY + RY - Y), int(X - CX + RX); return float(np.nanmedian(Z[r - 1:r + 2, c - 1:c + 2]))


if sys.argv[1:2] == ['rez']:
    a, b, c, d = map(int, sys.argv[2:6])
    for v in range(c, d + 1, 5): print(v, ' '.join('%5.1f' % vyska(u, v) for u in range(a, b + 1, 5)))
else:
    U, V, K = (-54, -22), (122, 236), 2; H = []
    for v in range(V[0], V[1] + 1, K):
        r = []
        for u in range(U[0], U[1] + 1, K):
            h = vyska(u, v) - 226; kraj = u in U or v in V or u < -48 or u > -34 and v < 134  # stromy na svahu a hala
            r.append(-10 if kraj or h < .45 else round(min(h, 3.6) * 10))  # stromy na svahu za skládkou sa zrežú
        H.append(r)
    F = TU + '/../src/modely/stavby/udaje-kostolany-areal.js'
    open(F, 'w').write('// Vytvára tools/kostolany-areal.py: výšky skládky dolomitu v dm nad 226 m n. m. z laserového merania (© ÚGKK SR, CC BY 4.0). Neupravovať ručne.\nexport const SKLADKA = ' + json.dumps({'u': U[0], 'v': V[0], 'k': K, 'h': H}, separators=(',', ':')) + ';\n'); print(os.path.getsize(F), 'B')
    for r in H[::4]: print(r)
