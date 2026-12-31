#!/usr/bin/env python3
"""Závod na západe Trnavy (strojárne a skláreň vlákien): haly ako kvádre so skutočnou výškou a farbou strechy, údaje pre src/modely/stavby/trnava-areal.js.

Výšky: laserové skenovanie, povrch DMP 1.0 (© ÚGKK SR, CC BY 4.0). Farby striech: Ortofotomozaika SR 2017 (© GKÚ Bratislava, NLC, CC BY 4.0). Obrysy domov a koľaje: © prispievatelia OpenStreetMap (ODbL, cez OpenFreeMap).
Postup:
  1. python3 tools/kostoly/udaje.py rozbal; python3 tools/kostoly/index.py (stačí časť, ktorá zapíše /tmp/orto/li/DMP1.npz a li.py)
  2. python3 tools/kostoly/okno.py trnava 48.3560 17.5670 1000 1100     výšky po 1 m do /tmp/kostoly/trnava.npy
  3. python3 tools/trnava-areal.py snimka                               letecká snímka do /tmp/kostoly/trnava-celok.jpg
  4. python3 tools/trnava-areal.py                                      zapíše src/modely/stavby/udaje-trnava-areal.js
     python3 tools/trnava-areal.py nahlad /tmp/obr                      obrázok každej časti: snímka, namerané výšky a kvádre pod sebou
Meranie robí tools/hricov-areal.py, tu je len iné miesto a časti (tools/trnava-casti.json)."""
import importlib.util, json, math, multiprocessing, os, sys
from concurrent.futures import ProcessPoolExecutor
import cv2, numpy as np
TU = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, TU)
q_ = importlib.util.spec_from_file_location('hricov', TU + '/hricov-areal.py'); Hr = importlib.util.module_from_spec(q_); q_.loader.exec_module(Hr)
W = Hr.W; Hr.LA0, Hr.LO0, Hr.RX, Hr.RY, Hr.KX = 48.3560, 17.5670, 1000, 1100, 111320 * math.cos(math.radians(48.356)); Hr.CX, Hr.CY = map(int, Hr.T.transform(Hr.LO0, Hr.LA0))
CASTI = json.load(open(TU + '/trnava-casti.json')); DLAZDICE = ('-17_10', '-18_10', '-17_9')


def domy():
    F = W + 'trnava-domy.json'
    if os.path.exists(F): return json.load(open(F))
    import mapbox_vector_tile as mvt, gzip, urllib.request
    N = 2 ** 14; g = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'mapa/1'}), timeout=60).read(); U = json.loads(g('https://tiles.openfreemap.org/planet'))['tiles'][0]; o = []
    X = lambda lo: int((lo + 180) / 360 * N); Y = lambda la: int((1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2 * N)
    for x in range(X(17.553), X(17.581) + 1):
        for y in range(Y(48.366), Y(48.346) + 1):
            d = g(U.replace('{z}', '14').replace('{x}', str(x)).replace('{y}', str(y))); d = mvt.decode(gzip.decompress(d) if d[:2] == b'\x1f\x8b' else d).get('building')
            for f in d['features'] if d else []:
                Q = f['geometry']['coordinates']; Q = [Q] if f['geometry']['type'] == 'Polygon' else Q; e = d['extent']
                for P in Q: o.append([[(x + p[0] / e) / N * 360 - 180, math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (y + 1 - p[1] / e) / N))))] for p in P[0]])
    json.dump(o, open(F, 'w')); return o


def kolaje():
    o = []
    for q in DLAZDICE:
        for e in json.load(open(TU + '/../assets/siet/' + q + '.json')).get('e', []):
            p = e['p']; x, y = p[0], p[1]; P = [(x, y)]
            for i in range(2, len(p), 2): x += p[i]; y += p[i + 1]; P.append((x, y))
            o.append([Hr.Sv.uv(a / 1e7, b / 1e7) for a, b in P])
    return o


Hr.kolaje = kolaje


def jedna(q):
    """koľaj, ktorá vchádza do haly: pás haly nad ňou (v od – do, pole pas) je len strecha na stĺpoch, zvyšok haly je plný; komín a stromy (pole von), ktoré meranie zoberie ako kváder, sa vynechajú"""
    D = Hr.cast(*q, *Hr.PRAC); a, b = q[1].get('pas', (0, 0))
    for o in D:
        o['k'] = [k for k in o['k'] if k[4] - k[5] < 480 and not any(k[0] < u < k[1] and k[2] < v < k[3] for u, v in q[1].get('von', []))]; n = []
        for k in o['k']:
            if not (k[2] < b and k[3] > a and any(k[0] < d and k[1] > c for c, d in q[1].get('pas_u', []))): n.append(k[:7]); continue
            n.append([k[0], k[1], max(k[2], a), min(k[3], b), *k[4:7], 1])
            if k[3] > b + 2: n.append([k[0], k[1], b, k[3], *k[4:7]])
            if k[2] < a - 2: n.append([k[0], k[1], k[2], a, *k[4:7]])
        o['k'] = n
    return D


def main():
    A = np.load(W + 'trnava.npy').astype(np.float32); J = cv2.imread(W + 'trnava-celok.jpg'); D = domy(); jen = sys.argv[3:] if sys.argv[1:2] == ['nahlad'] else []
    C = {m: c for m, c in CASTI.items() if not jen or m in jen}; Hr.PRAC = (A, J, D)
    with ProcessPoolExecutor(min(4, len(C)), mp_context=multiprocessing.get_context('fork')) as p: V = {m: {**{k: C[m][k] for k in ('la', 'lo', 'uhol', 'v')}, 'd': d} for m, d in zip(C, p.map(jedna, C.items()))}
    if sys.argv[1:2] == ['nahlad']: return
    F = TU + '/../src/modely/stavby/udaje-trnava-areal.js'; open(F, 'w').write('// Vytvára tools/trnava-areal.py: závod na západe Trnavy, v každej časti: k = kvádre [u0, u1, v0, v1, strecha, zem (dm nad nm), farba strechy, 1 = pod strechou ide koľaj], n = nadstavby, o = okrúhle nádrže [u, v, polomer, okraj, hladina, farba], g = zem v rohoch, s = domy na skrytie. Laserové meranie (© ÚGKK SR, CC BY 4.0), letecká snímka (© GKÚ Bratislava, NLC, CC BY 4.0), obrysy © prispievatelia OpenStreetMap (ODbL). Neupravovať ručne.\nexport const H = ' + json.dumps(V, separators=(',', ':'), ensure_ascii=False) + ';\n'); print(os.path.getsize(F), 'B')


def snimka():
    s = open(TU + '/hricov-areal.py').read().split('def snimka():')[1].split('\n\n\n')[0].replace('hricov-celok', 'trnava-celok'); exec('def f():' + s, Hr.__dict__); Hr.f()


if __name__ == '__main__': snimka() if sys.argv[1:2] == ['snimka'] else main()
