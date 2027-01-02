#!/usr/bin/env python3
"""Automobilka v Devínskej Novej Vsi: haly ako kvádre so skutočnou výškou a farbou strechy, údaje pre src/modely/stavby/devinska-areal.js.

Výšky: laserové skenovanie, povrch DMP 1.0 (© ÚGKK SR, CC BY 4.0). Farby striech: Ortofotomozaika SR (© GKÚ Bratislava, NLC, CC BY 4.0). Obrysy domov a koľaje: © prispievatelia OpenStreetMap (ODbL, cez OpenFreeMap).
Postup:
  1. python3 tools/kostoly/udaje.py rozbal; python3 tools/kostoly/index.py (stačí časť, ktorá zapíše /tmp/orto/li/DMP1.npz a li.py)
  2. python3 tools/kostoly/okno.py vw 48.2330 16.9830 1250 1350      výšky po 1 m do /tmp/kostoly/vw.npy (asi 80 s)
  3. python3 tools/devinska-areal.py snimka                          letecká snímka zo všetkých mapových listov do /tmp/kostoly/vw-celok.jpg
  4. python3 tools/devinska-areal.py                                 zapíše src/modely/stavby/udaje-devinska-areal.js
     python3 tools/devinska-areal.py nahlad /tmp/obr                 obrázok každej časti: snímka, namerané výšky a kvádre pod sebou
Osi: u kolmo na hlavné haly (skoro na východ), v pozdĺž nich na juh, otočenie -26,65°. Delenie striech na kvádre je z tools/hricov-areal.py a tools/svit-areal.py."""
import gzip, importlib.util, json, math, os, sys, urllib.request
import cv2, numpy as np
TU = os.path.dirname(os.path.abspath(__file__)); q_ = importlib.util.spec_from_file_location('hricov', TU + '/hricov-areal.py'); H = importlib.util.module_from_spec(q_); q_.loader.exec_module(H)
import odstavene
LA0, LO0, W = 48.2330, 16.9830, H.W
H.LA0, H.LO0, H.RX, H.RY, H.KX, H.KZ = LA0, LO0, 1250, 1350, 111320 * math.cos(math.radians(LA0)), 111200.0; H.CX, H.CY = map(int, H.T.transform(LO0, LA0))
CASTI = json.load(open(TU + '/devinska-casti.json'))


def domy_lonlat():
    F = W + 'vw-domy.json'
    if os.path.exists(F): return json.load(open(F))
    import mapbox_vector_tile as mvt
    N = 2 ** 14; g = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'mapa/1'}), timeout=60).read(); U = json.loads(g('https://tiles.openfreemap.org/planet'))['tiles'][0]; o = []
    X = lambda lo: int((lo + 180) / 360 * N); Y = lambda la: int((1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2 * N)
    for x in range(X(16.966), X(17.0) + 1):
        for y in range(Y(48.2451), Y(48.2209) + 1):
            d = g(U.replace('{z}', '14').replace('{x}', str(x)).replace('{y}', str(y))); d = mvt.decode(gzip.decompress(d) if d[:2] == b'\x1f\x8b' else d).get('building')
            for f in d['features'] if d else []:
                Q = f['geometry']['coordinates']; Q = [Q] if f['geometry']['type'] == 'Polygon' else Q; e = d['extent']
                for P in Q: o.append([[(x + p[0] / e) / N * 360 - 180, math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (y + 1 - p[1] / e) / N))))] for p in P[0]])
    json.dump(o, open(F, 'w')); return o


def kolaje():
    global KO
    if KO is None: KO = [e['P'] for e in odstavene.nacitaj()[1].values() if abs(e['P'][0][0] - LO0) < .02 and abs(e['P'][0][1] - LA0) < .014]
    return [[H.Sv.uv(*p) for p in P] for P in KO]


KO = None; H.kolaje = kolaje


def uhni(D):
    """hala popri vlečke: stenu odsuň od koľaje. Pod strechou ostanú len koľaje krytej nakládky (v < -830) a prechod pod lakovňou (strecha vyššie ako 20 m nad zemou)"""
    for o in D:
        for k in o['k']:
            if len(k) < 8 or k[2] < -825 or k[4] - k[5] > 200: continue
            X = [p[0] + (r[0] - p[0]) * t for P in H.kolaje() for p, r in zip(P, P[1:]) for t in np.linspace(0, 1, 12) if k[2] < p[1] + (r[1] - p[1]) * t < k[3] and k[0] < p[0] + (r[0] - p[0]) * t < k[1]]
            if not X: continue
            if max(X) - k[0] < k[1] - min(X): k[0] = math.ceil((max(X) + 2.6) * 10) / 10
            else: k[1] = math.floor((min(X) - 2.6) * 10) / 10
            del k[7:]
        o['k'] = [k for k in o['k'] if k[1] - k[0] > 2.5]
    return D


def main():
    A = np.load(W + 'vw.npy').astype(np.float32); J = cv2.imread(W + 'vw-celok.jpg'); D = domy_lonlat(); V = {m: {**{k: c[k] for k in ('la', 'lo', 'uhol', 'v')}, 'd': uhni(H.cast(m, c, A, J, D))} for m, c in CASTI.items() if len(sys.argv) < 4 or m in sys.argv[3:]}
    if sys.argv[1:2] == ['nahlad']: return
    F = TU + '/../src/modely/stavby/udaje-devinska-areal.js'; open(F, 'w').write('// Vytvára tools/devinska-areal.py: automobilka v Devínskej Novej Vsi, tvar ako v udaje-hricov-areal.js. Laserové meranie (© ÚGKK SR, CC BY 4.0), letecká snímka (© GKÚ Bratislava, NLC, CC BY 4.0), obrysy © prispievatelia OpenStreetMap (ODbL). Neupravovať ručne.\nexport const H = ' + json.dumps(V, separators=(',', ':'), ensure_ascii=False) + ';\n'); print(os.path.getsize(F), 'B')


if __name__ == '__main__':
    if sys.argv[1:2] == ['snimka']: 
        s = cv2.imwrite; cv2.imwrite = lambda f, *a: s(f.replace('hricov-celok', 'vw-celok'), *a); H.snimka()
    else: main()
