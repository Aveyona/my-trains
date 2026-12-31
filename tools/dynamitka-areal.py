#!/usr/bin/env python3
"""Bratislava predmestie: bývalá Dynamitka a tepláreň pri Novom Meste. Haly ako kvádre so skutočnou výškou a farbou strechy, údaje pre src/modely/stavby/dynamitka-areal.js. Počíta to isté čo tools/strojarne-areal.py, tu je len poloha, hranice a smery hál.

Výšky: laserové skenovanie, povrch DMP 1.0 (© ÚGKK SR, CC BY 4.0). Farby striech: Ortofotomozaika SR (© GKÚ Bratislava, NLC, CC BY 4.0). Obrysy domov a koľaje: © prispievatelia OpenStreetMap (ODbL).
Postup:
  1. python3 tools/kostoly/udaje.py rozbal; python3 tools/kostoly/index.py (stačí časť, ktorá zapíše /tmp/orto/li/DMP1.npz a li.py)
  2. python3 tools/kostoly/okno.py dynam 48.1795 17.1515 1100 1100   výšky po 1 m do /tmp/kostoly/dynam.npy
  3. python3 tools/dynamitka-areal.py snimka                         letecká snímka do /tmp/kostoly/dynam-celok.jpg
  4. python3 tools/dynamitka-areal.py [nahlad priečinok]             zapíše src/modely/stavby/udaje-dynamitka-areal.js
Komíny, nádrže a potrubia kreslí src/priemysel.js z assets/priemysel.json."""
import importlib.util, json, os, sys
TU = os.path.dirname(os.path.abspath(__file__)); sp = importlib.util.spec_from_file_location('strojarne_areal', TU + '/strojarne-areal.py'); M = importlib.util.module_from_spec(sp); sys.modules['strojarne_areal'] = M; sp.loader.exec_module(M)
S = M.S; M.LA0, M.LO0, M.R0, M.KX = 48.1795, 17.1515, 1100, 74226.0
S.LA0, S.LO0, S.RX, S.RY, S.KX = M.LA0, M.LO0, M.R0, M.R0, M.KX; S.CX, S.CY = map(int, S.T.transform(M.LO0, M.LA0))
M.MENO, M.SUBOR, M.NIC, M.OKOLIE = 'dynamitka', 'dynam', 135, (17.133, 17.170, 48.191, 48.168); M.ROZ = [-1090, 1090, -1090, 1090]
M.UH = [-36.0, 28.0, -9.0]
# hranice v metroch od severozápadného rohu výšok (2200 x 2200): závod, tepláreň
ZAVOD = [(140, 285), (260, 200), (1650, 200), (1735, 310), (1760, 560), (1460, 850), (1245, 1010), (1060, 1090), (950, 1170), (465, 1255), (210, 1035), (60, 815)]
TEPLAREN = [(1120, 1475), (1100, 1380), (1050, 1315), (1090, 1290), (1230, 1245), (1280, 1245), (1350, 1285), (1415, 1435), (1425, 1460), (1390, 1545), (1200, 1652), (1127, 1615)]


def kruhy():
    """komíny a nádrže, ktoré kreslí priemysel.js: hala na ich mieste nesmie vzniknúť"""
    d = json.load(open(TU + '/../assets/priemysel.json')); o = []
    for k, r0 in (('k', 2.5), ('n', 1.0)):
        for q in d[k]:
            lo, la = q[0] / 1e6, q[1] / 1e6
            if abs(lo - M.LO0) < .015 and abs(la - M.LA0) < .011: X, Y = S.T.transform(lo, la); o.append((X - S.CX + M.R0, S.CY + M.R0 - Y, q[3] / 10 * r0 + 1))
    return o


if __name__ == '__main__':
    if sys.argv[1:2] == ['snimka']: M.snimka()
    else: M.HRANICE = [ZAVOD, TEPLAREN]; M.KRUHY = kruhy(); M.main()
