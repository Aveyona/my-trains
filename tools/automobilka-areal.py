#!/usr/bin/env python3
"""Automobilka pri Trnave: haly ako kvádre so skutočnou výškou a farbou strechy, údaje pre src/modely/stavby/automobilka-areal.js.

Výšky: laserové skenovanie, povrch DMP 1.0 (© ÚGKK SR, CC BY 4.0). Farby striech: Ortofotomozaika SR 2017 (© GKÚ Bratislava, NLC, CC BY 4.0). Obrysy domov a koľaje: © prispievatelia OpenStreetMap (ODbL, cez OpenFreeMap).
Postup:
  1. python3 tools/kostoly/udaje.py rozbal; python3 tools/kostoly/index.py (stačí časť, ktorá zapíše /tmp/orto/li/DMP1.npz a li.py)
  2. python3 tools/kostoly/okno.py automobilka 48.3620 17.6300 1000 1050      výšky po 1 m do /tmp/kostoly/automobilka.npy
  3. python3 tools/automobilka-areal.py snimka                               letecká snímka do /tmp/kostoly/hricov-celok.jpg (premenuje sa na automobilka-celok.jpg)
  4. python3 tools/automobilka-areal.py                                      zapíše src/modely/stavby/udaje-automobilka-areal.js
     python3 tools/automobilka-areal.py nahlad /tmp/obr                      obrázok: snímka, namerané výšky a kvádre pod sebou
Meranie je spoločné s tools/hricov-areal.py, mení sa len miesto, delenie na časti a zoznam mapových štvorcov."""
import gzip, importlib.util, json, math, os, sys, urllib.request
import cv2, numpy as np
TU = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, TU)
q_ = importlib.util.spec_from_file_location('hricov', TU + '/hricov-areal.py'); H = importlib.util.module_from_spec(q_); q_.loader.exec_module(H)
W = H.W; H.LA0, H.LO0, H.RX, H.RY = LA0, LO0, RX, RY = 48.3620, 17.6300, 1000, 1050; H.KX = KX = 111320 * math.cos(math.radians(LA0)); H.CX, H.CY = map(int, H.T.transform(LO0, LA0))
CASTI = json.load(open(TU + '/automobilka-casti.json'))


def domy():
    F = W + 'automobilka-domy.json'
    if os.path.exists(F): return json.load(open(F))
    import mapbox_vector_tile as mvt
    N = 2 ** 14; g = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'mapa/1'}), timeout=60).read(); U = json.loads(g('https://tiles.openfreemap.org/planet'))['tiles'][0]; o = []
    X = lambda lo: int((lo + 180) / 360 * N); Y = lambda la: int((1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2 * N)
    for x in range(X(17.617), X(17.644) + 1):
        for y in range(Y(48.371), Y(48.353) + 1):
            d = g(U.replace('{z}', '14').replace('{x}', str(x)).replace('{y}', str(y))); d = mvt.decode(gzip.decompress(d) if d[:2] == b'\x1f\x8b' else d).get('building')
            for f in d['features'] if d else []:
                Q = f['geometry']['coordinates']; Q = [Q] if f['geometry']['type'] == 'Polygon' else Q; e = d['extent']
                for P in Q: o.append([[(x + p[0] / e) / N * 360 - 180, math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (y + 1 - p[1] / e) / N))))] for p in P[0]])
    json.dump(o, open(F, 'w')); return o


def kolaje():
    o = []; z = json.load(open(TU + '/../assets/siet/index.json'))['c']
    for c in z:
        d = json.load(open(TU + f'/../assets/siet/{c[0]}.json'))
        if d['g'] <= 4011 < d['g'] + len(d['e']):
            for e in d['e'][3919 - d['g']:4012 - d['g']]:
                p = e['p']; x, y = p[0], p[1]; P = [(x, y)]
                for i in range(2, len(p), 2): x += p[i]; y += p[i + 1]; P.append((x, y))
                o.append([H.Sv.uv(a / 1e7, b / 1e7) for a, b in P])
    return o


H.kolaje = kolaje


def svetliky(c, A, J, C):
    """biele svetlíky v rovine strechy z leteckej snímky: [u0, u1, v0, v1, výška v dm nad nm] do poľa w"""
    H.nastav(c); Sv = H.Sv; I = Sv.rez(J, 2).min(2); Z = Sv.rez(np.nan_to_num(A, nan=150), 1); n, _, s, _ = cv2.connectedComponentsWithStats((I > 215).astype(np.uint8), connectivity=4)
    for x, y, w, h, a in s[1:]:
        u0, u1, v0, v1 = x / 2 + c['u'][0], (x + w) / 2 + c['u'][0], y / 2 + c['v'][0], (y + h) / 2 + c['v'][0]
        if not (3 <= u1 - u0 <= 12 and 3 <= v1 - v0 <= 14 and a > .75 * w * h): continue
        o = next((o for o in C if o['u'][0] <= u0 and u1 <= o['u'][1]), None); k = o and next((k for k in o['k'] if k[0] < u0 and u1 < k[1] and k[2] < v0 and v1 < k[3] and k[4] - k[5] > 80), None)
        if k: o.setdefault('w', []).append([round(u0), round(u1), round(v0), round(v1), k[4]])
    print('svetlíkov', [len(o.get('w', [])) for o in C]); return C


def main():
    A = np.load(W + 'automobilka.npy').astype(np.float32); J = cv2.imread(W + 'automobilka-celok.jpg'); D = domy(); V = {m: {**{k: c[k] for k in ('la', 'lo', 'uhol', 'v')}, 'd': svetliky(c, A, J, H.cast(m, c, A, J, D))} for m, c in CASTI.items()}
    if sys.argv[1:2] == ['nahlad']: return
    F = TU + '/../src/modely/stavby/udaje-automobilka-areal.js'; open(F, 'w').write('// Vytvára tools/automobilka-areal.py (automobilka pri Trnave), tvar ako v udaje-hricov-areal.js: k = kvádre [u0, u1, v0, v1, strecha, zem (dm nad nm), farba strechy, 1 = pod strechou ide koľaj], n = nadstavby, w = svetlíky v streche, g = zem v rohoch, s = domy na skrytie. Laserové meranie (© ÚGKK SR, CC BY 4.0), letecká snímka (© GKÚ Bratislava, NLC, CC BY 4.0), obrysy © prispievatelia OpenStreetMap (ODbL). Neupravovať ručne.\nexport const A = ' + json.dumps(V, separators=(',', ':')) + ';\n'); print(os.path.getsize(F), 'B')


if __name__ == '__main__':
    if sys.argv[1:2] == ['snimka']: H.snimka(); os.replace(W + 'hricov-celok.jpg', W + 'automobilka-celok.jpg')
    else: main()
